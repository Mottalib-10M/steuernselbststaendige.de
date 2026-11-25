/**
 * Einkommensteuer (§ 32a EStG), Solidaritätszuschlag (§§ 3, 4 SolZG), Kirchensteuer, Gewerbesteuer
 * (§ 11 GewStG) und ihre Anrechnung (§ 35 EStG). Reine Funktionen, Euro pro Jahr.
 */
import { J, type Jahr } from './params';

/** Tarifliche Einkommensteuer für ein zu versteuerndes Einkommen (Grundtarif), abgerundet auf volle Euro. */
export function estGrund(zve: number, jahr: Jahr = 2026): number {
  const t = J(jahr).est;
  const x = Math.floor(Math.max(0, zve));
  let s: number;
  if (x <= t.gfb) s = 0;
  else if (x <= t.z1) { const y = (x - t.gfb) / 10000; s = (t.a1 * y + t.b1) * y; }
  else if (x <= t.z2) { const z = (x - t.z1) / 10000; s = (t.a2 * z + t.b2) * z + t.c2; }
  else if (x <= t.z3) s = t.m3 * x - t.c3;
  else s = t.m4 * x - t.c4;
  return Math.floor(s);
}

/** Einkommensteuer nach Grund- oder Splittingtarif (§ 32a Abs. 5 EStG). */
export function est(zve: number, jahr: Jahr = 2026, splitting = false): number {
  return splitting ? 2 * estGrund(Math.floor(Math.max(0, zve)) / 2, jahr) : estGrund(zve, jahr);
}

/** Grenzsteuersatz (Steuer auf den nächsten Euro), für Hinweise wie « jeder weitere Euro kostet … ». */
export function grenzsteuersatz(zve: number, jahr: Jahr = 2026, splitting = false): number {
  return (est(zve + 100, jahr, splitting) - est(zve, jahr, splitting)) / 100;
}

/** Solidaritätszuschlag: 5,5 % der Einkommensteuer, Freigrenze und Milderungszone (11,9 % des Überschusses). */
export function soli(estBetrag: number, jahr: Jahr = 2026, splitting = false): number {
  const s = J(jahr).soli;
  const grenze = splitting ? s.freigrenze_split : s.freigrenze;
  if (estBetrag <= grenze) return 0;
  return Math.round(Math.min(estBetrag * s.satz, (estBetrag - grenze) * s.milderung) * 100) / 100;
}

/** Kirchensteuer: 8 % (Bayern, Baden-Württemberg) oder 9 % der Einkommensteuer; 0 ohne Kirchenmitgliedschaft. */
export const kirchensteuer = (estBetrag: number, satz: 0 | 0.08 | 0.09) => Math.round(estBetrag * satz * 100) / 100;

export interface Gewerbesteuer { gewerbeertrag: number; messbetrag: number; gewst: number; anrechnung: number; netto: number }
/**
 * Gewerbesteuer eines Einzelunternehmers: Gewerbeertrag auf volle 100 € abgerundet, Freibetrag 24 500 €,
 * Messzahl 3,5 %, mal Hebesatz der Gemeinde. Anrechnung auf die Einkommensteuer: 4,0 × Messbetrag,
 * höchstens die tatsächlich gezahlte Gewerbesteuer und höchstens die Einkommensteuer (§ 35 EStG).
 * Hinzurechnungen nach § 8 GewStG (Mieten, Zinsen über 200 000 €) sind nicht modelliert.
 */
export function gewerbesteuer(gewinn: number, hebesatzProzent: number, estBetrag: number, jahr: Jahr = 2026): Gewerbesteuer {
  const g = J(jahr).gewst;
  const hebesatz = Math.max(g.hebesatz_min, hebesatzProzent) / 100;
  const ertrag = Math.max(0, Math.floor(gewinn / 100) * 100 - g.freibetrag);
  const messbetrag = Math.floor(ertrag * g.messzahl);
  const gewst = Math.round(messbetrag * hebesatz);
  const anrechnung = Math.min(g.anrechnung_faktor * messbetrag, gewst, Math.max(0, estBetrag));
  return { gewerbeertrag: ertrag, messbetrag, gewst, anrechnung, netto: gewst - anrechnung };
}
