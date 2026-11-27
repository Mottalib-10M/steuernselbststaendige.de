import { euer, est } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Gewinn nach EÜR', 'Profit under cash-basis accounts'),
  cta: T(l, 'Was davon an Steuern geht', 'How much of it goes in tax'),
  exemple: T(l, 'Beispiel einer Designerin im zweiten Jahr', 'Example of a designer in her second year'),
  inputs: [
    { id: 'einnahmen', label: T(l, 'Betriebseinnahmen (netto, bezahlt im Jahr)', 'Business receipts (net, received in the year)'), def: 62000, unit: '€', max: 10000000 },
    { id: 'ausgaben', label: T(l, 'Betriebsausgaben (netto, bezahlt im Jahr)', 'Business expenses (net, paid in the year)'), def: 14500, unit: '€', max: 10000000 },
    { id: 'afa', label: T(l, 'Abschreibungen (AfA)', 'Depreciation'), def: 1200, unit: '€', max: 1000000, avance: true },
    { id: 'privat', label: T(l, 'Privatanteile (Auto, Telefon …)', 'Private-use add-backs (car, phone …)'), def: 900, unit: '€', max: 1000000, avance: true },
  ],
  ensuite: { texte: T(l, 'Den Gewinn mit der Anlage EÜR und der Einkommensteuererklärung elektronisch über Mein ELSTER übermitteln.', 'Send the profit with the Anlage EÜR and your income tax return electronically via Mein ELSTER.') },
  run: (v) => {
    const g = euer({ einnahmen: v.einnahmen, ausgaben: v.ausgaben, afa: v.afa, privatanteile: v.privat });
    return {
      head: [T(l, 'Gewinn (Zeile « Steuerpflichtiger Gewinn »)', 'Profit (taxable profit line)'), eur(g, l)],
      rows: [
        [T(l, 'Einnahmen', 'Receipts'), eur(v.einnahmen, l)],
        [T(l, 'minus Ausgaben und AfA', 'minus expenses and depreciation'), eur(v.ausgaben + v.afa, l)],
        [T(l, 'plus Privatanteile', 'plus private use'), eur(v.privat, l)],
        [T(l, 'Einkommensteuer darauf, grob (ohne Abzüge)', 'Income tax on it, rough (no deductions)'), eur(est(g), l)],
      ],
    };
  },
});
