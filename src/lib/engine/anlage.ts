/**
 * Anlagegüter: lineare und degressive AfA (§ 7 EStG), GWG und Sammelposten (§ 6 Abs. 2, 2a), Investitionsabzugsbetrag
 * und Sonderabschreibung (§ 7g), Privatnutzung des Firmenwagens (§ 6 Abs. 1 Nr. 4). Euro.
 */
import { J, P, type Jahr } from './params';

const r2 = (x: number) => Math.round(x * 100) / 100;

export interface AfaZeile { jahr: number; afa: number; rest: number }
/**
 * Lineare AfA, zeitanteilig im ersten Jahr (ein Zwölftel je vollem Monat vor dem Anschaffungsmonat).
 * Liefert die Jahre bis zum Ende der Abschreibung.
 */
export function afaLinear(kosten: number, nutzungsjahre: number, startJahr: number, startMonat: number): AfaZeile[] {
  const jahresAfa = kosten / Math.max(1, nutzungsjahre);
  const out: AfaZeile[] = []; let rest = kosten; let j = startJahr;
  let anteil = (13 - startMonat) / 12;
  while (rest > 0.005 && out.length < 60) {
    const a = Math.min(rest, jahresAfa * anteil);
    rest -= a; out.push({ jahr: j, afa: r2(a), rest: r2(rest) }); j++; anteil = 1;
  }
  return out;
}

/** Ist die degressive AfA für ein Anschaffungsdatum zulässig (01.07.2025 bis 31.12.2027)? */
export function degressivZulaessig(anschaffungIso: string, jahr: Jahr = 2026): boolean {
  const d = J(jahr).afa_degressiv; return anschaffungIso >= d.von && anschaffungIso <= d.bis;
}
/** Degressiver Satz: dreifacher linearer Satz, höchstens 30 %. */
export const degressivSatz = (nutzungsjahre: number, jahr: Jahr = 2026) => Math.min(J(jahr).afa_degressiv.max, J(jahr).afa_degressiv.faktor / Math.max(1, nutzungsjahre));

/** Degressive AfA auf den Restwert; Wechsel zur linearen AfA, sobald diese höher ist (§ 7 Abs. 3). */
export function afaDegressiv(kosten: number, nutzungsjahre: number, startJahr: number, startMonat: number, jahr: Jahr = 2026): AfaZeile[] {
  const satz = degressivSatz(nutzungsjahre, jahr);
  const out: AfaZeile[] = []; let rest = kosten; let j = startJahr; let anteil = (13 - startMonat) / 12;
  let verbleib = nutzungsjahre;
  while (rest > 0.005 && out.length < 60) {
    const deg = rest * satz * anteil;
    const lin = verbleib > anteil ? rest * anteil / verbleib : rest;
    const a = Math.min(rest, Math.max(deg, lin));
    rest -= a; out.push({ jahr: j, afa: r2(a), rest: r2(rest) }); j++; verbleib -= anteil; anteil = 1;
  }
  return out;
}

export type GwgWeg = 'sofort' | 'pool' | 'gwg' | 'afa';
export interface GwgErgebnis { weg: GwgWeg; ersterJahr: number; netto: number; verzeichnis: boolean; poolMoeglich: boolean; gwgMoeglich: boolean }
/**
 * Was mit einem beweglichen Wirtschaftsgut geschieht: bis 250 € netto sofort; bis 800 € als GWG sofort
 * (Verzeichnis ab 250 €); 250 bis 1 000 € wahlweise Sammelposten über fünf Jahre (für alle Güter des Jahres
 * einheitlich); darüber AfA nach Nutzungsdauer. Ohne Vorsteuerabzug zählt der Bruttobetrag als Kosten, die
 * Grenzen gelten aber für den Betrag ohne Umsatzsteuer.
 */
export function gwg(betragOhneUst: number, kostenEffektiv: number, nutzungsjahre: number, wahl: 'gwg' | 'pool' = 'gwg', jahr: Jahr = 2026): GwgErgebnis {
  const g = J(jahr).gwg;
  const gwgMoeglich = betragOhneUst <= g.sofort_bis; const poolMoeglich = betragOhneUst > g.pool_von && betragOhneUst <= g.pool_bis;
  if (betragOhneUst <= g.verzeichnis_ab) return { weg: 'sofort', ersterJahr: r2(kostenEffektiv), netto: betragOhneUst, verzeichnis: false, poolMoeglich: false, gwgMoeglich: true };
  if (wahl === 'pool' && poolMoeglich) return { weg: 'pool', ersterJahr: r2(kostenEffektiv / g.pool_jahre), netto: betragOhneUst, verzeichnis: false, poolMoeglich, gwgMoeglich };
  if (gwgMoeglich) return { weg: 'gwg', ersterJahr: r2(kostenEffektiv), netto: betragOhneUst, verzeichnis: true, poolMoeglich, gwgMoeglich };
  if (poolMoeglich && wahl === 'pool') return { weg: 'pool', ersterJahr: r2(kostenEffektiv / g.pool_jahre), netto: betragOhneUst, verzeichnis: false, poolMoeglich, gwgMoeglich };
  return { weg: 'afa', ersterJahr: r2(kostenEffektiv / Math.max(1, nutzungsjahre)), netto: betragOhneUst, verzeichnis: true, poolMoeglich, gwgMoeglich };
}

export interface IabErgebnis { zulaessig: boolean; abzug: number; sonderAfa: number; linearRest: number; ersterJahrGesamt: number; ohne: number }
/**
 * Investitionsabzugsbetrag: bis 50 % der geplanten Kosten mindern den Gewinn schon vor dem Kauf, wenn der Gewinn
 * höchstens 200 000 € beträgt (Summe der offenen Abzüge höchstens 200 000 €). Im Kaufjahr wird er hinzugerechnet und
 * die Kosten werden gekürzt; dazu bis 40 % Sonderabschreibung. Gibt die Gewinnminderung vor dem Kauf (`abzug`) und
 * im Kaufjahr (Sonder-AfA + lineare AfA auf die gekürzte Basis), verglichen mit der linearen AfA ohne alles.
 */
export function iab(geplanteKosten: number, gewinnVorAbzug: number, nutzungsjahre: number, offeneAbzuege = 0, jahr: Jahr = 2026): IabErgebnis {
  const i = J(jahr).iab;
  const zulaessig = gewinnVorAbzug <= i.gewinngrenze;
  const abzug = zulaessig ? Math.max(0, Math.min(geplanteKosten * i.quote, i.hoechst - offeneAbzuege)) : 0;
  const basis = geplanteKosten - abzug;
  const sonderAfa = zulaessig ? r2(basis * i.sonder_afa) : 0;
  const linearRest = r2(basis / Math.max(1, nutzungsjahre));
  return { zulaessig, abzug: r2(abzug), sonderAfa, linearRest, ersterJahrGesamt: r2(sonderAfa + linearRest), ohne: r2(geplanteKosten / Math.max(1, nutzungsjahre)) };
}

export type Antrieb = 'verbrenner' | 'elektro' | 'hybrid';
export interface KfzErgebnis { pauschalJahr: number; wegeJahr: number; einProzentGesamt: number; fahrtenbuchPrivat: number; besser: 'fahrtenbuch' | 'pauschal'; differenz: number; pauschalErlaubt: boolean; satz: number; gedeckelt: boolean }
/**
 * Privatnutzung eines betrieblichen Pkw. Pauschal: 1 % des auf volle 100 € abgerundeten Bruttolistenpreises je Monat
 * (Elektro 0,25 % bis 100 000 € Listenpreis, sonst und bei Plug-in-Hybrid 0,5 %), dazu die Wege zur Betriebsstätte
 * (0,03 % × km × Monate, gemindert um die Entfernungspauschale). Höchstens die tatsächlichen Gesamtkosten
 * (Kostendeckelung). Die Pauschale ist nur bei mehr als 50 % betrieblicher Nutzung zulässig. Fahrtenbuch: Gesamtkosten
 * × Anteil der Privatkilometer (Wege zur Betriebsstätte gelten als privat, minus Entfernungspauschale).
 */
export function kfz(o: { listenpreis: number; antrieb: Antrieb; gesamtkosten: number; kmGesamt: number; kmPrivat: number; kmWeg: number; arbeitstage: number; jahr?: Jahr }): KfzErgebnis {
  const jahr = o.jahr ?? 2026; const k = J(jahr).kfz; const ep = J(jahr).entfernungspauschale.je_km;
  const blp = Math.floor(o.listenpreis / 100) * 100;
  const satz = o.antrieb === 'elektro' ? (blp <= k.e_auto_bis ? k.e_auto : k.hybrid) : o.antrieb === 'hybrid' ? k.hybrid : k.listenpreis_monat;
  const faktor = satz / k.listenpreis_monat;
  const pauschalJahr = blp * satz * 12;
  const pauschaleEp = o.kmWeg * o.arbeitstage * ep;
  const wegeJahr = Math.max(0, blp * k.weg_monat_km * faktor * o.kmWeg * 12 - pauschaleEp);
  const roh = pauschalJahr + wegeJahr;
  const gedeckelt = roh > o.gesamtkosten;
  const einProzentGesamt = Math.min(roh, o.gesamtkosten);
  const wegKm = o.kmWeg * 2 * o.arbeitstage;
  const anteil = o.kmGesamt > 0 ? Math.min(1, (o.kmPrivat + wegKm) / o.kmGesamt) : 0;
  const fahrtenbuchPrivat = Math.max(0, o.gesamtkosten * anteil - pauschaleEp);
  const betrieblich = o.kmGesamt > 0 ? 1 - (o.kmPrivat) / o.kmGesamt : 0;
  const pauschalErlaubt = betrieblich > k.betrieblich_min;
  const besser = !pauschalErlaubt || fahrtenbuchPrivat < einProzentGesamt ? 'fahrtenbuch' : 'pauschal';
  return { pauschalJahr: r2(pauschalJahr), wegeJahr: r2(wegeJahr), einProzentGesamt: r2(einProzentGesamt), fahrtenbuchPrivat: r2(fahrtenbuchPrivat), besser, differenz: r2(Math.abs(einProzentGesamt - fahrtenbuchPrivat)), pauschalErlaubt, satz, gedeckelt };
}

/** Nutzungsdauer aus der AfA-Tabelle (oder BMF-Schreiben) für eine Kategorie. */
export const nutzungsdauer = (id: string) => P.afa_tabelle.find((a) => a.id === id)?.jahre ?? 5;
