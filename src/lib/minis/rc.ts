import { reverseCharge, J } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Reverse Charge: was Sie schulden', 'Reverse charge: what you owe'),
  cta: T(l, 'Vorsteuer verstehen', 'Understand input VAT'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.netto, l)} Rechnung eines Anbieters aus dem Ausland`, `Example: ${eur(v.netto, l)} invoice from a foreign supplier`),
  inputs: [
    { id: 'netto', label: T(l, 'Rechnungsbetrag ohne Steuer', 'Invoice amount without VAT'), def: 1000, unit: '€', max: 100000000, decimals: 2 },
    { id: 'ku', label: T(l, 'Ihr Status', 'Your status'), def: 0, options: [{ value: '0', label: T(l, 'Regelbesteuert', 'Standard VAT') }, { value: '1', label: T(l, 'Kleinunternehmer', 'Small business') }] },
  ],
  run: (v) => {
    const r = reverseCharge(v.netto, v.ku === 1, J(2026).ust.regel);
    return {
      head: [T(l, 'Kostet Sie unterm Strich', 'Net cost to you'), eur(r.zahllast, l, 2)],
      rows: [[T(l, 'Umsatzsteuer, die Sie anmelden', 'VAT you declare'), eur(r.ust, l, 2)], [T(l, 'Gleichzeitig als Vorsteuer abziehbar', 'Reclaimable at the same time'), eur(r.vorsteuer, l, 2)]],
      ensuite: { texte: v.ku === 1 ? T(l, 'Für den Monat, in dem die Steuer entsteht (bei Dienstleistungen aus der EU: Monat der Leistung), eine Umsatzsteuer-Voranmeldung über ELSTER abgeben und die Steuer zahlen (§ 18 Abs. 4a UStG).', 'File a VAT return via ELSTER for the month in which the VAT arises (for EU services: the month of the supply) and pay the VAT (s. 18(4a) UStG).') : T(l, 'In der Voranmeldung für den Monat, in dem die Steuer entsteht, die Steuer anmelden und zugleich als Vorsteuer abziehen (§§ 13b, 15 UStG).', 'In the return for the month in which the VAT arises, declare the VAT and deduct it as input VAT at the same time (ss. 13b, 15 UStG).') },
      alert: v.ku === 1 ? T(l, 'Auch als Kleinunternehmer müssen Sie diese Steuer anmelden und zahlen.', 'Even as a small business you must declare and pay this VAT.') : undefined,
    };
  },
});
