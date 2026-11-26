import { gwg, P, J } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Sofort absetzen oder abschreiben?', 'Deduct at once or depreciate?'),
  cta: T(l, 'Nutzungsdauer in der AfA-Tabelle', 'Useful life in the depreciation table'),
  exemple: (v) => T(l, `Beispiel: Anschaffung für ${eur(v.netto, l, 2)} ohne Umsatzsteuer`, `Example: purchase at ${eur(v.netto, l, 2)} excluding VAT`),
  inputs: [
    { id: 'netto', label: T(l, 'Preis ohne Umsatzsteuer', 'Price excluding VAT'), def: 699, unit: '€', max: 1000000, decimals: 2 },
    { id: 'ku', label: T(l, 'Ziehen Sie Vorsteuer ab?', 'Do you reclaim input VAT?'), def: 1, options: [{ value: '1', label: T(l, 'Ja (regelbesteuert)', 'Yes (standard VAT)') }, { value: '0', label: T(l, 'Nein (Kleinunternehmer)', 'No (small business)') }] },
    { id: 'art', label: T(l, 'Was ist es?', 'What is it?'), def: 2, options: P.afa_tabelle.map((a, i) => ({ value: String(i), label: a[l] })), avance: true },
    { id: 'pool', label: T(l, 'Wahl für 250 bis 1 000 €', 'Choice for €250 to €1,000'), def: 0, options: [{ value: '0', label: T(l, 'GWG / Einzel-AfA', 'Low-value asset / single depreciation') }, { value: '1', label: T(l, 'Sammelposten (5 Jahre)', 'Pool (5 years)') }], avance: true },
  ],
  run: (v) => {
    const kosten = v.ku === 1 ? v.netto : v.netto * (1 + J(2026).ust.regel);
    const a = P.afa_tabelle[v.art] ?? P.afa_tabelle[0];
    const g = gwg(v.netto, kosten, a.jahre, v.pool === 1 ? 'pool' : 'gwg');
    const weg = { sofort: T(l, 'Sofort absetzen', 'Deduct at once'), gwg: T(l, 'Sofort als GWG', 'At once as low-value asset'), pool: T(l, 'Sammelposten über 5 Jahre', 'Pool over 5 years'), afa: T(l, `Abschreiben über ${a.jahre} Jahre`, `Depreciate over ${a.jahre} years`) }[g.weg];
    return {
      verdict: true,
      head: [T(l, 'Behandlung', 'Treatment'), weg],
      rows: [
        [T(l, 'Betriebsausgabe im ersten Jahr', 'Expense in the first year'), eur(g.ersterJahr, l, 2)],
        [T(l, 'Als Kosten zählen', 'Cost that counts'), eur(kosten, l, 2)],
        [T(l, 'Eintrag ins Verzeichnis nötig', 'Must be listed'), g.verzeichnis ? T(l, 'Ja', 'Yes') : T(l, 'Nein', 'No')],
      ],
      note: g.weg === 'afa' && a.jahre === 1 ? T(l, 'Computer und Software: Nutzungsdauer 1 Jahr, also ebenfalls im Kaufjahr voll absetzbar.', 'Computers and software: useful life 1 year, so also fully deductible in the year of purchase.') : undefined,
    };
  },
});
