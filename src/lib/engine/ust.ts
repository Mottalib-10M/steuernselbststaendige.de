/**
 * Umsatzsteuer: Kleinunternehmerregelung (§ 19 UStG), Voranmeldungszeitraum (§ 18 UStG), Ist-Versteuerung (§ 20),
 * Zahllast, Vorsteuer, Reverse Charge (§ 13b), Prüfziffer der deutschen USt-IdNr.
 */
import { J, type Jahr } from './params';

const r2 = (x: number) => Math.round(x * 100) / 100;

export type KuStatus = 'ja' | 'nein_vorjahr' | 'nein_laufend' | 'nein_gruendung';
export interface KuErgebnis { status: KuStatus; spielraum: number; grenze: number }
/**
 * Kleinunternehmer im laufenden Jahr? Vorjahresumsatz höchstens 25 000 € und laufender Umsatz höchstens
 * 100 000 €. Im Gründungsjahr gibt es keinen Vorjahresumsatz: dann zählt allein der laufende Umsatz, Grenze 25 000 €
 * ohne Hochrechnung (BMF 18.03.2025). Schon der Umsatz, mit dem die Grenze überschritten wird, ist steuerpflichtig.
 */
export function kleinunternehmer(vorjahr: number, laufend: number, gruendungsjahr: boolean, jahr: Jahr = 2026): KuErgebnis {
  const k = J(jahr).kleinunternehmer;
  if (gruendungsjahr) return laufend <= k.vorjahr ? { status: 'ja', spielraum: k.vorjahr - laufend, grenze: k.vorjahr } : { status: 'nein_gruendung', spielraum: 0, grenze: k.vorjahr };
  if (vorjahr > k.vorjahr) return { status: 'nein_vorjahr', spielraum: 0, grenze: k.vorjahr };
  if (laufend > k.laufend) return { status: 'nein_laufend', spielraum: 0, grenze: k.laufend };
  return { status: 'ja', spielraum: k.laufend - laufend, grenze: k.laufend };
}

/** Umsatzsteuer, die ein Kleinunternehmer seinen Kunden nicht berechnet (bei 19 % auf einen Nettopreis). */
export const ustErspart = (netto: number, satz = 0.19) => r2(netto * satz);

export type Rhythmus = 'monat' | 'quartal' | 'befreit_moeglich';
export interface VaErgebnis { rhythmus: Rhythmus; grund: 'vorjahr_hoch' | 'vorjahr_mittel' | 'vorjahr_klein' | 'neugruender_monat' | 'neugruender_quartal' }
/**
 * Voranmeldungszeitraum. Vorjahressteuer über 9 000 €: monatlich; bis 2 000 €: Befreiung möglich; dazwischen
 * vierteljährlich. Neugründer: im Gründungsjahr und im Folgejahr monatlich (§ 18 Abs. 2 Satz 4), für 2021 bis 2026
 * statt dessen nach der voraussichtlichen Steuer (§ 18 Abs. 2 Satz 6).
 */
export function voranmeldung(o: { vorjahresSteuer: number; gruendungsjahr?: number; jahr?: Jahr; erwarteteSteuer?: number }): VaErgebnis {
  const jahr = o.jahr ?? 2026; const v = J(jahr).ustva;
  const neu = o.gruendungsjahr != null && (o.gruendungsjahr === jahr || o.gruendungsjahr === jahr - 1);
  if (neu && !v.neugruender_vierteljahr) return { rhythmus: 'monat', grund: 'neugruender_monat' };
  const basis = neu ? (o.erwarteteSteuer ?? o.vorjahresSteuer) : o.vorjahresSteuer;
  if (basis > v.monatlich_ab) return { rhythmus: 'monat', grund: neu ? 'neugruender_quartal' : 'vorjahr_hoch' };
  if (basis <= v.befreiung_bis && !neu) return { rhythmus: 'befreit_moeglich', grund: 'vorjahr_klein' };
  return { rhythmus: 'quartal', grund: neu ? 'neugruender_quartal' : 'vorjahr_mittel' };
}

export interface Zahllast { ust: number; vorsteuer: number; zahllast: number }
/** Zahllast einer Voranmeldung aus Nettoumsätzen (19 % und 7 %) und gezahlter Vorsteuer. */
export function zahllast(netto19: number, netto7: number, vorsteuer: number, jahr: Jahr = 2026): Zahllast {
  const u = J(jahr).ust;
  const ust = r2(netto19 * u.regel + netto7 * u.ermaessigt);
  return { ust, vorsteuer: r2(vorsteuer), zahllast: r2(ust - vorsteuer) };
}

/** In einem Bruttobetrag enthaltene Umsatzsteuer (Vorsteuer aus einer Eingangsrechnung). */
export const steuerAusBrutto = (brutto: number, satz = 0.19) => r2(brutto - brutto / (1 + satz));

/** Sondervorauszahlung bei Dauerfristverlängerung für Monatszahler: 1/11 der Vorauszahlungen des Vorjahres (§ 47 UStDV). */
export const sondervorauszahlung = (vorjahrVorauszahlungen: number) => Math.round(vorjahrVorauszahlungen / 11);

/** Ist-Versteuerung (§ 20 UStG): Vorjahresumsatz bis 800 000 € oder freiberuflich tätig. */
export function istVersteuerung(vorjahresUmsatz: number, freiberuf: boolean, jahr: Jahr = 2026): boolean {
  return freiberuf || vorjahresUmsatz <= J(jahr).ist_grenze;
}
/** Liquiditätsvorteil der Ist-Versteuerung: Umsatzsteuer, die man nicht vorstrecken muss, solange Rechnungen offen sind. */
export const istVorteil = (offeneRechnungenNetto: number, satz = 0.19) => r2(offeneRechnungenNetto * satz);

export interface ReverseCharge { ust: number; vorsteuer: number; zahllast: number; kleinunternehmerZahlt: number }
/**
 * Reverse Charge (§ 13b UStG): der deutsche Leistungsempfänger schuldet die Umsatzsteuer auf die Nettorechnung
 * und zieht sie als Vorsteuer wieder ab (Saldo null). Auch ein Kleinunternehmer schuldet sie, darf sie aber nicht
 * abziehen: für ihn ist sie Kosten.
 */
export function reverseCharge(netto: number, kleinunternehmer: boolean, satz = 0.19): ReverseCharge {
  const ust = r2(netto * satz);
  return kleinunternehmer ? { ust, vorsteuer: 0, zahllast: ust, kleinunternehmerZahlt: ust } : { ust, vorsteuer: ust, zahllast: 0, kleinunternehmerZahlt: 0 };
}

/**
 * Prüfziffer einer deutschen USt-IdNr. (DE + 9 Ziffern), Verfahren ISO 7064 MOD 11,10 wie vom BZSt beschrieben.
 * Bestätigt nur den Aufbau, nicht dass die Nummer vergeben ist (das prüft allein das BZSt).
 */
export function ustIdPruefen(eingabe: string): 'gueltig' | 'format' | 'pruefziffer' {
  const s = eingabe.replace(/[\s.\-]/g, '').toUpperCase();
  if (!/^DE\d{9}$/.test(s)) return 'format';
  const d = s.slice(2).split('').map(Number);
  let p = 10;
  for (let i = 0; i < 8; i++) { let sum = (d[i] + p) % 10; if (sum === 0) sum = 10; p = (2 * sum) % 11; }
  let c = 11 - p; if (c === 10) c = 0;
  return c === d[8] ? 'gueltig' : 'pruefziffer';
}
