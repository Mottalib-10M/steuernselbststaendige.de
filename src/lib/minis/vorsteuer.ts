import { steuerAusBrutto, J } from '../engine';
import { T, eur, pct, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Vorsteuer aus einer Rechnung', 'Input VAT in an invoice'),
  cta: T(l, 'Zahllast berechnen', 'Work out the VAT due'),
  exemple: (v) => T(l, `Beispiel: Rechnung über ${eur(v.brutto, l, 2)} brutto`, `Example: invoice for ${eur(v.brutto, l, 2)} gross`),
  inputs: [
    { id: 'brutto', label: T(l, 'Rechnungsbetrag brutto', 'Invoice total incl. VAT'), def: 1190, unit: '€', max: 10000000, decimals: 2 },
    { id: 'satz', label: T(l, 'Steuersatz auf der Rechnung', 'VAT rate on the invoice'), def: 19, options: [{ value: '19', label: pct(J(2026).ust.regel, l, 0) }, { value: '7', label: pct(J(2026).ust.ermaessigt, l, 0) }] },
    { id: 'anteil', label: T(l, 'Betrieblicher Anteil', 'Business share'), def: 100, unit: '%', max: 100, avance: true },
  ],
  ensuite: { texte: T(l, 'Die Vorsteuer in der Voranmeldung für den Zeitraum abziehen, in dem Leistung und Rechnung vorliegen (§ 15 UStG).', 'Deduct the input VAT in the return for the period in which you have both the supply and the invoice (s. 15 UStG).') },
  run: (v) => {
    const satz = v.satz === 7 ? J(2026).ust.ermaessigt : J(2026).ust.regel;
    const vst = steuerAusBrutto(v.brutto, satz) * v.anteil / 100;
    return {
      head: [T(l, 'Abziehbare Vorsteuer', 'Reclaimable input VAT'), eur(vst, l, 2)],
      rows: [[T(l, 'Nettobetrag (Betriebsausgabe)', 'Net amount (business expense)'), eur(v.brutto / (1 + satz), l, 2)], [T(l, 'Nicht abziehbar (privater Teil)', 'Not reclaimable (private part)'), eur(steuerAusBrutto(v.brutto, satz) - vst, l, 2)]],
      note: T(l, 'Nur mit ordnungsgemäßer Rechnung und nur, wenn Sie nicht Kleinunternehmer sind.', 'Only with a proper invoice and only if you are not a small business.'),
    };
  },
});
