/**
 * Sozialbeiträge von Selbstständigen, Euro pro Monat:
 * - freiwillige gesetzliche Kranken- und Pflegeversicherung (§ 240 SGB V, § 55 SGB XI);
 * - Künstlersozialkasse (KSVG: Versicherte zahlen die Hälfte);
 * - Rentenversicherungspflicht bestimmter Selbstständiger (§ 2, § 165 SGB VI).
 */
import { J, type Jahr } from './params';

const r2 = (x: number) => Math.round(x * 100) / 100;
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** Pflegeversicherungssatz des Mitglieds: Kinderlosenzuschlag ab 23 Jahren, Abschlag ab dem 2. Kind unter 25. */
export function pvSatz(kinder: number, jahr: Jahr = 2026, ab23 = true): number {
  const p = J(jahr).pv;
  if (kinder <= 0) return p.satz + (ab23 ? p.kinderlos_zuschlag : 0);
  return p.satz - Math.min(p.abschlag_max_kinder, Math.max(0, kinder - 1)) * p.abschlag_je_kind;
}

export interface KvErgebnis { basis: number; kv: number; pv: number; mindest: boolean; hoechst: boolean; satzKv: number; satzPv: number }
/**
 * Freiwillig gesetzlich versicherte Selbstständige: Beitrag auf den Gewinn (Monat), mindestens auf die
 * Mindestbemessungsgrundlage, höchstens auf die Beitragsbemessungsgrenze. Allgemeiner Satz mit Anspruch auf
 * Krankengeld, ermäßigter Satz ohne; dazu der Zusatzbeitrag der Kasse. Der Selbstständige trägt alles allein.
 */
export function kvFreiwillig(gewinnMonat: number, o: { jahr?: Jahr; krankengeld?: boolean; zusatz?: number; kinder?: number } = {}): KvErgebnis {
  const jahr = o.jahr ?? 2026; const w = J(jahr);
  const basis = clamp(gewinnMonat, w.kv.mindest_monat, w.bbg_kv_monat);
  const satzKv = (o.krankengeld ? w.kv.allgemein : w.kv.ermaessigt) + (o.zusatz ?? w.kv.zusatz_durchschnitt);
  const satzPv = pvSatz(o.kinder ?? 0, jahr);
  return { basis, kv: r2(basis * satzKv), pv: r2(basis * satzPv), mindest: gewinnMonat < w.kv.mindest_monat, hoechst: gewinnMonat > w.bbg_kv_monat, satzKv, satzPv };
}

export interface KskErgebnis { rv: number; kv: number; pv: number; summe: number; unterMindest: boolean; basisRv: number; basisKv: number }
/**
 * Über die Künstlersozialkasse versichert: auf das voraussichtliche Jahresarbeitseinkommen zahlt der Versicherte
 * die Hälfte von RV (18,6 %) und KV (14,6 % + Zusatzbeitrag), in der PV die Hälfte des Grundsatzes und den
 * Kinderlosenzuschlag allein. Mindestbemessung RV 3 900 €/Jahr, KV/PV ein Sechstel der Bezugsgröße.
 * Unter 3 900 € ist das Einkommen geringfügig: keine Versicherungspflicht (außer für Berufsanfänger).
 */
export function ksk(jahresEinkommen: number, o: { jahr?: Jahr; zusatz?: number; kinder?: number } = {}): KskErgebnis {
  const jahr = o.jahr ?? 2026; const w = J(jahr);
  const basisRv = clamp(jahresEinkommen, w.ksk.rv_mindest_jahr, w.bbg_rv_monat * 12) / 12;
  const basisKv = clamp(jahresEinkommen, w.ksk.kv_mindest_jahr, w.bbg_kv_monat * 12) / 12;
  const rv = r2(basisRv * w.rv.satz / 2);
  const kv = r2(basisKv * (w.kv.allgemein + (o.zusatz ?? w.kv.zusatz_durchschnitt)) / 2);
  const kinder = o.kinder ?? 0;
  const pvVers = w.pv.satz / 2 + (kinder <= 0 ? w.pv.kinderlos_zuschlag : -Math.min(w.pv.abschlag_max_kinder, kinder - 1) * w.pv.abschlag_je_kind);
  const pv = r2(basisKv * pvVers);
  return { rv, kv, pv, summe: r2(rv + kv + pv), unterMindest: jahresEinkommen < w.ksk.rv_mindest_jahr, basisRv, basisKv };
}

/** Künstlersozialabgabe des Auftraggebers auf gezahlte Honorare. */
export const kuenstlersozialabgabe = (honorare: number, jahr: Jahr = 2026) => r2(honorare * J(jahr).ksk.abgabe);

export type RvModus = 'regel' | 'halb' | 'einkommen';
export interface RvErgebnis { beitrag: number; basis: number; frei: boolean; modus: RvModus }
/**
 * Pflichtversicherte Selbstständige (Lehrer, Pflegepersonen, Hebammen, Handwerker, Selbstständige mit einem
 * Auftraggeber …): Regelbeitrag = Bezugsgröße × 18,6 %; bis zum Ende des dritten Kalenderjahres nach der Aufnahme der halbe
 * Regelbeitrag; auf Antrag einkommensgerecht vom Gewinn, mindestens von der Geringfügigkeitsgrenze, höchstens von
 * der Beitragsbemessungsgrenze. Ein Gewinn bis zur Geringfügigkeitsgrenze macht versicherungsfrei (§ 5 SGB VI).
 */
export function rvPflicht(gewinnMonat: number, modus: RvModus, jahr: Jahr = 2026): RvErgebnis {
  const w = J(jahr);
  if (gewinnMonat <= w.geringfuegig_monat) return { beitrag: 0, basis: 0, frei: true, modus };
  const basis = modus === 'regel' ? w.bezugsgroesse_monat : modus === 'halb' ? w.bezugsgroesse_monat / 2 : clamp(gewinnMonat, w.geringfuegig_monat, w.bbg_rv_monat);
  return { beitrag: r2(basis * w.rv.satz), basis, frei: false, modus };
}

/** Regelbeitrag, halber Regelbeitrag, Mindest- und Höchstbeitrag eines Jahres (für Tabellen). */
export function rvEckwerte(jahr: Jahr = 2026) {
  const w = J(jahr);
  return { regel: r2(w.bezugsgroesse_monat * w.rv.satz), halb: r2(w.bezugsgroesse_monat / 2 * w.rv.satz), mindest: r2(w.geringfuegig_monat * w.rv.satz), hoechst: r2(w.bbg_rv_monat * w.rv.satz) };
}
