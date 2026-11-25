/**
 * Was vom Gewinn bleibt: Einkommensteuer, Solidaritätszuschlag, Kirchensteuer, Gewerbesteuer (nach Anrechnung),
 * Kranken-, Pflege- und Rentenversicherung, Euro pro Jahr. Vorsorgeaufwendungen mindern das zu versteuernde
 * Einkommen (§ 10 EStG): Basis-KV (ohne den Krankengeld-Anteil von 4 %), PV, RV bis zum Höchstbetrag.
 */
import { J, type Jahr } from './params';
import { est, soli, kirchensteuer, gewerbesteuer, grenzsteuersatz } from './steuer';
import { kvFreiwillig, ksk, rvPflicht, type RvModus } from './sozial';

export type Taetigkeit = 'gewerbe' | 'freiberuf';
export type Kranken = 'gkv' | 'ksk' | 'pkv';
export type Rente = 'keine' | RvModus | 'freiwillig';

export interface AbgabenEingabe {
  gewinn: number;            // Jahresgewinn (EÜR), Euro
  jahr?: Jahr;
  taetigkeit?: Taetigkeit;
  hebesatz?: number;         // Prozent
  splitting?: boolean;       // verheiratet, Partner ohne eigenes Einkommen
  kirche?: 0 | 0.08 | 0.09;
  kranken?: Kranken;
  krankengeld?: boolean;
  zusatz?: number;           // Zusatzbeitrag der Kasse, Anteil (0,029)
  kinder?: number;
  pkvMonat?: number;         // PKV-Beitrag (Basisabsicherung), Monat
  rente?: Rente;
  rvFreiwilligMonat?: number;
}

export interface Abgaben {
  gewinn: number; zve: number; vorsorgeAbzug: number;
  est: number; soli: number; kist: number; gewst: number; gewstAnrechnung: number; gewstNetto: number;
  kv: number; pv: number; rv: number; steuern: number; sozial: number; summe: number; netto: number; nettoMonat: number;
  quote: number; grenzsatz: number;
  hinweise: string[];
}

export function abgaben(e: AbgabenEingabe): Abgaben {
  const jahr = e.jahr ?? 2026; const w = J(jahr);
  const gewinn = Math.max(0, e.gewinn);
  const gm = gewinn / 12;
  const kranken = e.kranken ?? 'gkv';
  const hinweise: string[] = [];
  let kvM = 0, pvM = 0, rvM = 0, kvAbzugM = 0;
  if (kranken === 'gkv') {
    const k = kvFreiwillig(gm, { jahr, krankengeld: e.krankengeld, zusatz: e.zusatz, kinder: e.kinder });
    kvM = k.kv; pvM = k.pv;
    // § 10 Abs. 1 Nr. 3 Satz 4 EStG: mit Krankengeldanspruch 4 % der KV-Beiträge nicht abziehbar.
    kvAbzugM = e.krankengeld ? kvM * (1 - w.kv_krankengeld_nicht_abziehbar) : kvM;
    if (k.mindest) hinweise.push('kvMindest');
    if (k.hoechst) hinweise.push('kvHoechst');
  } else if (kranken === 'ksk') {
    const k = ksk(gewinn, { jahr, zusatz: e.zusatz, kinder: e.kinder });
    kvM = k.kv; pvM = k.pv; rvM = k.rv; kvAbzugM = kvM * (1 - w.kv_krankengeld_nicht_abziehbar);
    if (k.unterMindest) hinweise.push('kskGering');
  } else {
    kvM = Math.max(0, e.pkvMonat ?? 0); kvAbzugM = kvM;
  }
  const rente = kranken === 'ksk' ? 'ksk' : (e.rente ?? 'keine');
  if (rente === 'regel' || rente === 'halb' || rente === 'einkommen') {
    const r = rvPflicht(gm, rente, jahr); rvM = r.beitrag;
    if (r.frei) hinweise.push('rvFrei');
  } else if (rente === 'freiwillig') rvM = Math.max(0, e.rvFreiwilligMonat ?? 0);

  const kv = Math.round(kvM * 12), pv = Math.round(pvM * 12), rv = Math.round(rvM * 12);
  const vorsorgeAbzug = Math.round(kvAbzugM * 12 + pv + Math.min(rv, w.altersvorsorge_hoechst) + w.sonderausgaben_pauschbetrag);
  const zve = Math.max(0, Math.floor(gewinn - vorsorgeAbzug));
  const splitting = !!e.splitting;
  const estTarif = est(zve, jahr, splitting);
  const g = (e.taetigkeit ?? 'gewerbe') === 'gewerbe' ? gewerbesteuer(gewinn, e.hebesatz ?? 400, estTarif, jahr) : { gewst: 0, anrechnung: 0, netto: 0 };
  const estFest = Math.max(0, estTarif - g.anrechnung);
  const so = soli(estFest, jahr, splitting);
  // § 51a Abs. 2 Satz 3 EStG: für die Kirchensteuer wird § 35 nicht angewandt.
  const ki = kirchensteuer(estTarif, e.kirche ?? 0);
  const steuern = Math.round(estFest + so + ki + g.gewst);
  const sozial = kv + pv + rv;
  const summe = steuern + sozial;
  const netto = gewinn - summe;
  return {
    gewinn, zve, vorsorgeAbzug, est: estFest, soli: Math.round(so), kist: Math.round(ki), gewst: g.gewst, gewstAnrechnung: g.anrechnung, gewstNetto: g.netto,
    kv, pv, rv, steuern, sozial, summe, netto, nettoMonat: Math.round(netto / 12), quote: gewinn > 0 ? summe / gewinn : 0,
    grenzsatz: grenzsteuersatz(zve, jahr, splitting), hinweise,
  };
}

/** Einkommensteuer-Vorauszahlung je Quartal (§ 37 EStG): ein Viertel der Jahressteuer, nur ab 400 €/Jahr und 100 €/Termin. */
export function vorauszahlung(jahresSteuer: number, jahr: Jahr = 2026): { quartal: number; festgesetzt: boolean } {
  const v = J(jahr).vorauszahlung; const q = Math.round(jahresSteuer / 4);
  const fest = jahresSteuer >= v.min_jahr && q >= v.min_termin;
  return { quartal: fest ? q : 0, festgesetzt: fest };
}
