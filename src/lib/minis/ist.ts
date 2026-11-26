import { istVersteuerung, istVorteil, J } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ist-Versteuerung: Ihr Vorteil', 'Cash accounting: your advantage'),
  cta: T(l, 'Zahllast berechnen', 'Work out the VAT due'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.offen, l)} offene Rechnungen am Monatsende`, `Example: ${eur(v.offen, l)} unpaid invoices at month end`),
  inputs: [
    { id: 'umsatz', label: T(l, 'Umsatz im Vorjahr', 'Turnover last year'), def: 120000, unit: '€', max: 100000000 },
    { id: 'frei', label: T(l, 'Freier Beruf?', 'Liberal profession?'), def: 0, options: [{ value: '0', label: T(l, 'Nein, Gewerbe', 'No, trade') }, { value: '1', label: T(l, 'Ja', 'Yes') }] },
    { id: 'offen', label: T(l, 'Offene Rechnungen (netto) am Stichtag', 'Unpaid invoices (net) on the due date'), def: 8000, unit: '€', max: 100000000 },
  ],
  run: (v) => {
    const ok = istVersteuerung(v.umsatz, v.frei === 1);
    return {
      verdict: true,
      head: [T(l, 'Ist-Versteuerung', 'Cash accounting'), ok ? T(l, 'Möglich', 'Allowed') : T(l, 'Nicht möglich', 'Not allowed')],
      rows: [[T(l, 'Umsatzsteuer, die Sie nicht vorstrecken', 'VAT you do not advance'), ok ? eur(istVorteil(v.offen, J(2026).ust.regel), l) : eur(0, l)], [T(l, 'Umsatzgrenze', 'Turnover limit'), eur(J(2026).ist_grenze, l)]],
      note: T(l, 'Antrag beim Finanzamt; ohne Antrag gilt die Soll-Versteuerung.', 'Apply to the tax office; without it, accrual accounting applies.'),
    };
  },
});
