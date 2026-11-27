import { zahllast } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Zahllast der Voranmeldung', 'VAT due on the return'),
  cta: T(l, 'Monatlich oder vierteljährlich?', 'Monthly or quarterly?'),
  exemple: T(l, 'Beispiel eines Quartals mit Nettoumsatz und Einkäufen', 'Example of a quarter with net sales and purchases'),
  inputs: [
    { id: 'u19', label: T(l, 'Ihre Einnahmen ohne Umsatzsteuer, 19-%-Satz (Kz 81)', 'Your sales excluding VAT, 19% rate (box 81)'), def: 15000, unit: '€', max: 100000000 },
    { id: 'u7', label: T(l, 'Ihre Einnahmen ohne Umsatzsteuer, 7-%-Satz (Kz 86)', 'Your sales excluding VAT, 7% rate (box 86)'), def: 0, unit: '€', max: 100000000, help: T(l, 'Nur für ermäßigt besteuerte Leistungen, etwa Bücher oder Nutzungsrechte an Texten, Illustrationen oder Fotos (z. B. literarische Übersetzung). Handwerk, Redaktion und Fachtexte ohne Rechteeinräumung, Grafik- und Webdesign (Logos, Layouts), Beratung: meist 0.', 'Only for reduced-rate sales, such as books. Trades, copywriting, web design, consulting: 0.') },
    { id: 'vst', label: T(l, 'Umsatzsteuer auf Ihren Einkaufsrechnungen (Vorsteuer, Kz 66)', 'VAT on your purchase invoices (input VAT, box 66)'), def: 950, unit: '€', max: 100000000, decimals: 2 },
  ],
  ensuite: { texte: T(l, 'Voranmeldung bis zum 10. Tag nach Ablauf des Zeitraums über ELSTER übermitteln; eine Zahllast ist am selben Tag fällig (§ 18 Abs. 1 UStG).', 'Send the return via ELSTER by the 10th day after the period ends; any VAT due is payable the same day (s. 18(1) UStG).') },
  run: (v) => {
    const z = zahllast(v.u19, v.u7, v.vst);
    return {
      head: z.zahllast >= 0 ? [T(l, 'An das Finanzamt zahlen', 'Pay to the tax office'), eur(z.zahllast, l, 2)] : [T(l, 'Erstattung vom Finanzamt', 'Refund from the tax office'), eur(-z.zahllast, l, 2)],
      alert: T(l, 'Kleinunternehmer oder nur steuerfreie Heilbehandlungen (Arzt, Hebamme, Physiotherapeut)? Dann betrifft Sie das nicht: Sie geben keine Voranmeldung ab.', 'Small business (Kleinunternehmer)? Then this does not apply: you file no VAT returns.'),
      rows: [[T(l, 'Umsatzsteuer auf Ihre Umsätze', 'VAT on your sales'), eur(z.ust, l, 2)], [T(l, 'minus Vorsteuer', 'minus input VAT'), eur(z.vorsteuer, l, 2)]],
    };
  },
});
