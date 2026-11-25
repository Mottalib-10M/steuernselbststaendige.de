import { zahllast } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Zahllast der Voranmeldung', 'VAT due on the return'),
  cta: T(l, 'Monatlich oder vierteljährlich?', 'Monthly or quarterly?'),
  exemple: T(l, 'Beispiel eines Quartals mit Nettoumsatz und Einkäufen', 'Example of a quarter with net sales and purchases'),
  inputs: [
    { id: 'u19', label: T(l, 'Nettoumsatz zu 19 % (Zeile 12, Kz 81)', 'Net sales at 19% (box 81)'), def: 15000, unit: '€', max: 100000000 },
    { id: 'u7', label: T(l, 'Nettoumsatz zu 7 % (Kz 86)', 'Net sales at 7% (box 86)'), def: 0, unit: '€', max: 100000000, avance: true },
    { id: 'vst', label: T(l, 'Vorsteuer aus Eingangsrechnungen (Kz 66)', 'Input VAT on purchases (box 66)'), def: 950, unit: '€', max: 100000000, decimals: 2 },
  ],
  run: (v) => {
    const z = zahllast(v.u19, v.u7, v.vst);
    return {
      head: z.zahllast >= 0 ? [T(l, 'An das Finanzamt zahlen', 'Pay to the tax office'), eur(z.zahllast, l, 2)] : [T(l, 'Erstattung vom Finanzamt', 'Refund from the tax office'), eur(-z.zahllast, l, 2)],
      rows: [[T(l, 'Umsatzsteuer auf Ihre Umsätze', 'VAT on your sales'), eur(z.ust, l, 2)], [T(l, 'minus Vorsteuer', 'minus input VAT'), eur(z.vorsteuer, l, 2)]],
    };
  },
});
