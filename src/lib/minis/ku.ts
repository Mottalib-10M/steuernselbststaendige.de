import { kleinunternehmer, ustErspart, J } from '../engine';
import { T, eur, type L, yesNoOpts } from './_kit';
import { jahrFeld, jahrVon } from './_jahr';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Bin ich Kleinunternehmer?', 'Do I qualify as a small business?'),
  cta: T(l, 'Mehr zur Kleinunternehmerregelung', 'More on the small-business rule'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.vorjahr, l)} Umsatz im Vorjahr, ${eur(v.laufend, l)} in diesem Jahr (bisher plus erwartet)`, `Example: ${eur(v.vorjahr, l)} turnover last year, ${eur(v.laufend, l)} this year (so far plus expected)`),
  inputs: [
    { id: 'gruendung', label: T(l, 'Haben Sie dieses Jahr gegründet? Wer gerade gestartet ist: Ja (dann zählt nur dieses Jahr)', 'Did you start this year? (Then only this year counts)'), help: T(l, 'Betrieb geerbt und fortgeführt? Dann gelten die Grenzen für Ihr ganzes Unternehmen, geerbter Teil eingeschlossen.', 'Inherited a business and carry it on? Then the limits apply to your whole business, the inherited part included.'), def: 0, options: yesNoOpts(l) },
    { id: 'vorjahr', label: T(l, 'Umsatz im Vorjahr (ohne Umsatzsteuer)', 'Turnover last year (excluding VAT)'), help: T(l, 'Umsatz = alle Einnahmen vor Abzug der Ausgaben, nicht der Gewinn.', 'Turnover = all income before expenses, not profit.'), def: 18000, unit: '€', max: 10000000, showIf: (v) => v.gruendung === 0 },
    { id: 'laufend', label: T(l, 'Umsatz in diesem Jahr: bisher plus bis 31. Dezember erwartet', 'Turnover this year: so far plus expected to 31 December'), help: T(l, 'Echte Einnahmen, nicht auf 12 Monate hochrechnen. Nur Ihren Gewinn im Kopf? Umsatz = Gewinn + Ausgaben.', 'Actual income, not annualised. Only know your profit? Turnover = profit + expenses.'), def: 22000, unit: '€', max: 10000000 },
    jahrFeld(l),
  ],
  run: (v) => {
    const k = kleinunternehmer(v.vorjahr, v.laufend, v.gruendung === 1, jahrVon(v));
    const ja = k.status === 'ja';
    const g = J(jahrVon(v)).kleinunternehmer;
    const grund = { ja: T(l, 'Beide Grenzen eingehalten', 'Both limits met'), nein_vorjahr: T(l, 'Vorjahresumsatz über der Grenze', 'Last year above the limit'), nein_laufend: T(l, 'Laufender Umsatz über der Grenze', 'This year above the limit'), nein_gruendung: T(l, 'Im Gründungsjahr über der Grenze', 'Above the limit in the start-up year') }[k.status];
    return {
      note: ja ? T(l, 'Nachteil: Die Umsatzsteuer auf Ihre Einkäufe bekommen Sie nicht zurück.', 'Downside: you cannot reclaim the VAT on your purchases.') : T(l, 'Heilberuf (Arzt, Hebamme, Physiotherapeut, Heilpraktiker)? Ihre Heilbehandlungen sind ohnehin umsatzsteuerfrei (§ 4 Nr. 14 UStG) und zählen für die Grenze nicht mit.', 'Healthcare profession (doctor, midwife, physiotherapist)? Medical treatments are VAT-exempt anyway (s. 4 no. 14 UStG) and do not count towards the limit.'),
      reponse: ja ? T(l, 'Kleinunternehmer: ja, ohne Umsatzsteuer', 'Small business: yes, no VAT') : T(l, 'Kleinunternehmer: nein, mit Umsatzsteuer', 'Small business: no, charge VAT'),
      head: [T(l, 'Begründung', 'Reason'), grund],
      ensuite: { texte: ja ? T(l, 'Auf jede Rechnung den Hinweis auf die Steuerbefreiung schreiben und keine Umsatzsteuer ausweisen (§ 34a UStDV).', 'Put the exemption note on every invoice and show no VAT (s. 34a UStDV).') : T(l, 'Umsatzsteuer auf Ihre Rechnungen aufschlagen und Voranmeldungen über ELSTER abgeben (§ 18 UStG).', 'Add VAT to your invoices and file VAT returns via ELSTER (s. 18 UStG).') },
      rows: [
        ...(ja && v.gruendung !== 1 ? [[T(l, `Spielraum, um auch nächstes Jahr Kleinunternehmer zu bleiben (bis ${eur(g.vorjahr, l)})`, `Room to stay a small business next year too (up to ${eur(g.vorjahr, l)})`), eur(Math.max(0, g.vorjahr - v.laufend), l)] as [string, string]] : []),
        ...(ja ? [[v.gruendung === 1 ? T(l, 'Spielraum in diesem Jahr', 'Room left this year') : T(l, `Spielraum in diesem Jahr (bis ${eur(g.laufend, l)})`, `Room left this year (up to ${eur(g.laufend, l)})`), eur(k.spielraum, l)] as [string, string]] : []),
        [T(l, 'Umsatzsteuer, die Sie Ihren Kunden nicht aufschlagen müssen (Sie zahlen sie nicht)', 'VAT you do not add to your invoices (you do not pay it)'), ja ? eur(ustErspart(v.laufend), l) : eur(0, l)],
      ],
      alert: ja ? (v.gruendung !== 1 && v.laufend > g.vorjahr ? T(l, `Dieses Jahr noch ohne Umsatzsteuer. Weil Ihr Umsatz über ${eur(g.vorjahr, l)} liegt, berechnen Sie ab 1. Januar Umsatzsteuer.`, `No VAT this year. Because your turnover is above ${eur(g.vorjahr, l)}, you charge VAT from 1 January.`) : undefined) : T(l, 'Ab dem Umsatz, der die Grenze überschreitet, gilt die Umsatzsteuer.', 'VAT applies from the sale that crosses the limit.'),
    };
  },
});
