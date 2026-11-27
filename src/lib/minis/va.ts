import { voranmeldung } from '../engine';
import { T, eur, type L } from './_kit';
import { jahrFeld, jahrVon } from './_jahr';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Monatlich oder vierteljährlich?', 'Monthly or quarterly?'),
  cta: T(l, 'Zahllast berechnen', 'Work out the VAT due'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.steuer, l)} Umsatzsteuer-Zahllast im Vorjahr`, `Example: ${eur(v.steuer, l)} net VAT paid last year`),
  inputs: [
    { id: 'gruendung', label: T(l, 'Gründung', 'Start of business'), def: 0, options: [{ value: '0', label: T(l, 'Vor mehr als einem Jahr', 'More than a year ago') }, { value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
    { id: 'steuer', label: T(l, 'Zahllast des Vorjahres (oder erwartete bei Gründung)', 'Net VAT of last year (or expected, when starting)'), def: 4500, unit: '€', max: 10000000 },
    jahrFeld(l, false),
  ],
  run: (v) => {
    const j = jahrVon(v);
    const r = voranmeldung({ vorjahresSteuer: v.steuer, erwarteteSteuer: v.steuer, gruendungsjahr: v.gruendung || undefined, jahr: j });
    const lab = { monat: T(l, 'Monatlich', 'Monthly'), quartal: T(l, 'Vierteljährlich', 'Quarterly'), befreit_moeglich: T(l, 'Nur Jahreserklärung möglich', 'Annual return only, possibly') }[r.rhythmus];
    const grund = { vorjahr_hoch: T(l, 'Zahllast über der Monatsgrenze', 'Net VAT above the monthly threshold'), vorjahr_mittel: T(l, 'Zahllast zwischen den Grenzen', 'Net VAT between the thresholds'), vorjahr_klein: T(l, 'Zahllast so niedrig, dass das Finanzamt befreien kann', 'Net VAT so low that the tax office may waive returns'), neugruender_monat: T(l, 'Gründer: Gründungs- und Folgejahr monatlich', 'Founders: start year and following year monthly'), neugruender_quartal: T(l, 'Gründer: nach der erwarteten Steuer (Regel bis Ende 2026)', 'Founders: by the expected tax (rule until end of 2026)') }[r.grund];
    return { note: v.gruendung ? undefined : T(l, 'Gegründet 2026 oder 2027 und kein Kleinunternehmer? Dann melden Sie 2027 monatlich. Wählen Sie bei „Gründung“ Ihr Jahr. Kleinunternehmer geben keine Voranmeldung ab.', 'Started in 2026 or 2027 and not a small business? Then you file monthly in 2027. Choose your year under “Start of business”. Small businesses file no VAT returns.'), reponse: lab, head: [T(l, `Grund für ${j}`, `Reason for ${j}`), grund], rows: [],
      ensuite: { texte: r.rhythmus === 'quartal' ? T(l, 'Voranmeldung über ELSTER bis 10. April, 10. Juli, 10. Oktober und 10. Januar übermitteln und zahlen (§ 18 UStG).', 'File and pay via ELSTER by 10 April, 10 July, 10 October and 10 January (s. 18 UStG).') : r.rhythmus === 'monat' ? T(l, 'Jeden Monat bis zum 10. des Folgemonats über ELSTER übermitteln und zahlen (§ 18 UStG).', 'File and pay via ELSTER every month by the 10th of the following month (s. 18 UStG).') : T(l, 'Beim Finanzamt fragen, ob es Sie von den Voranmeldungen befreit; sonst vierteljährlich abgeben (§ 18 Abs. 2 UStG).', 'Ask the tax office to waive the returns; otherwise file quarterly (s. 18(2) UStG).') } };
  },
});
