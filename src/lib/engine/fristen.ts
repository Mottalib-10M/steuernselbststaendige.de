/**
 * Fristen und Zuschläge: Abgabefrist der Steuererklärung (§ 149 AO, § 108 Abs. 3 AO), Verspätungszuschlag
 * (§ 152 AO), Termine der Vorauszahlungen (§ 37 EStG), Status-Prüfung (Scheinselbstständigkeit) und EÜR.
 */
import { J, type Jahr } from './params';

/** Abgabefristen für das Veranlagungsjahr, das im Jahr `jahr` erklärt wird (Werte mit Wochenendverschiebung). */
export function abgabefrist(jahr: Jahr = 2026): { veranlagungsjahr: number; ohneBerater: string; mitBerater: string } {
  const f = J(jahr).fristen; return { veranlagungsjahr: f.veranlagungsjahr, ohneBerater: f.ohne_berater, mitBerater: f.mit_berater };
}

/** Angefangene Monate zwischen zwei ISO-Daten (Verspätung). */
export function angefangeneMonate(fristIso: string, abgabeIso: string): number {
  if (abgabeIso <= fristIso) return 0;
  const [fy, fm, fd] = fristIso.split('-').map(Number); const [ay, am, ad] = abgabeIso.split('-').map(Number);
  let m = (ay - fy) * 12 + (am - fm); if (ad > fd) m += 1; return Math.max(1, m);
}

/**
 * Verspätungszuschlag: je angefangenem Monat 0,25 % der festgesetzten Steuer abzüglich Vorauszahlungen, mindestens
 * 25 € je Monat, höchstens 25 000 €. Bei einer Erstattung (Nachzahlung ≤ 0) setzt das Finanzamt ihn meist nicht fest.
 */
export function verspaetungszuschlag(steuer: number, vorauszahlungen: number, monate: number, jahr: Jahr = 2026): number {
  const v = J(jahr).verspaetung;
  if (monate <= 0) return 0;
  const basis = Math.max(0, steuer - vorauszahlungen);
  return Math.min(v.max, Math.max(basis * v.satz_monat, v.min_monat) * monate);
}

/** Fälligkeitstermine der Einkommensteuer-Vorauszahlungen eines Jahres. */
export const vorauszahlungsTermine = (jahr: number) => [`${jahr}-03-10`, `${jahr}-06-10`, `${jahr}-09-10`, `${jahr}-12-10`];

/** Einnahmenüberschussrechnung: Betriebseinnahmen minus Betriebsausgaben minus AfA, plus Privatanteile. */
export function euer(o: { einnahmen: number; ausgaben: number; afa: number; privatanteile: number; ustErstattet?: number; ustGezahlt?: number }): number {
  return Math.round(o.einnahmen + (o.ustErstattet ?? 0) - o.ausgaben - o.afa - (o.ustGezahlt ?? 0) + o.privatanteile);
}

/**
 * Indizien für eine abhängige Beschäftigung (Kriterien der Rechtsprechung zu § 7 SGB IV, wie die Deutsche
 * Rentenversicherung sie im Statusfeststellungsverfahren prüft). Jede Antwort « ja » zählt ein Indiz.
 * Ergebnis: Zahl der Indizien und eine grobe Einordnung; die Entscheidung trifft nur die DRV.
 */
export const STATUS_KRITERIEN = ['weisung', 'eingliederung', 'einAuftraggeber', 'keinRisiko', 'keineMitarbeiter', 'keinAuftritt', 'festeZeiten', 'gleicheArbeit'] as const;
export type StatusKriterium = (typeof STATUS_KRITERIEN)[number];
export function statusIndizien(antworten: Partial<Record<StatusKriterium, boolean>>): { zahl: number; stufe: 'gering' | 'mittel' | 'hoch' } {
  const zahl = STATUS_KRITERIEN.filter((k) => antworten[k]).length;
  return { zahl, stufe: zahl <= 2 ? 'gering' : zahl <= 4 ? 'mittel' : 'hoch' };
}

/**
 * Nachforderung bei festgestellter Scheinselbstständigkeit: Gesamtsozialversicherungsbeitrag (Arbeitgeber- und
 * Arbeitnehmeranteil) auf das Honorar als Entgelt, höchstens bis zu den Beitragsbemessungsgrenzen, für bis zu vier
 * Kalenderjahre (§ 25 SGB IV; bei Vorsatz 30 Jahre). Sätze 2026: RV 18,6 %, KV 14,6 % + Zusatzbeitrag, PV 3,6 %
 * (+ 0,6 % kinderlos, Arbeitnehmer), ALV 2,6 %. Umlagen U1/U2/Insolvenzgeld nicht enthalten.
 */
export function nachforderung(honorarMonat: number, jahre: number, jahr: Jahr = 2026): { jahrBetrag: number; gesamt: number } {
  const w = J(jahr);
  const rvAlv = Math.min(honorarMonat, w.bbg_rv_monat) * (w.rv.satz + w.alv);
  const kvPv = Math.min(honorarMonat, w.bbg_kv_monat) * (w.kv.allgemein + w.kv.zusatz_durchschnitt + w.pv.satz + w.pv.kinderlos_zuschlag);
  const jahrBetrag = Math.round((rvAlv + kvPv) * 12);
  return { jahrBetrag, gesamt: jahrBetrag * Math.max(0, Math.min(4, jahre)) };
}
