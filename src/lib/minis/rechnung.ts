import { steuerAusBrutto, J } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welche Angaben braucht meine Rechnung?', 'What must my invoice show?'),
  cta: T(l, 'Kleinunternehmer-Check', 'Small-business check'),
  exemple: (v) => T(l, `Beispiel: Rechnung über ${eur(v.betrag, l)} als Kleinunternehmer`, `Example: invoice for ${eur(v.betrag, l)} as a small business`),
  inputs: [
    { id: 'betrag', label: T(l, 'Rechnungsbetrag (Endbetrag)', 'Invoice total'), def: 480, unit: '€', max: 1000000, decimals: 2 },
    { id: 'ku', label: T(l, 'Ihr Status', 'Your status'), def: 1, options: [{ value: '1', label: T(l, 'Kleinunternehmer (§ 19 UStG)', 'Small business (s. 19 VAT Act)') }, { value: '0', label: T(l, 'Regelbesteuert (mit 19 % USt)', 'Standard VAT (19%)') }] },
  ],
  run: (v) => {
    const klein = v.betrag <= J(2026).kleinbetrag;
    const ust = v.ku === 1 ? 0 : steuerAusBrutto(v.betrag);
    return {
      head: [T(l, 'Rechnungsart', 'Invoice type'), klein ? T(l, 'Kleinbetragsrechnung', 'Small-amount invoice') : v.ku === 1 ? T(l, 'Kleinunternehmer-Rechnung', 'Small-business invoice') : T(l, 'Vollständige Rechnung', 'Full invoice')],
      rows: [
        [T(l, 'Umsatzsteuer im Betrag', 'VAT included'), eur(ust, l, 2)],
        [T(l, 'Nettobetrag', 'Net amount'), eur(v.betrag - ust, l, 2)],
        [T(l, 'Pflichtangaben', 'Mandatory details'), klein ? T(l, 'Name und Anschrift des Ausstellers, Datum, Leistung, Endbetrag, Hinweis auf die Steuerbefreiung', 'Issuer name and address, date, service, total, note on the exemption') : v.ku === 1 ? T(l, 'Ihr Name und Ihre Anschrift, Anschrift des Kunden, Steuernummer oder USt-IdNr., Datum, Leistung, Betrag, Hinweis auf die Steuerbefreiung', 'Your name and address, customer address, tax number or VAT ID, date, service, amount, note on the exemption') : klein ? T(l, 'Name und Anschrift des Ausstellers, Datum, Leistung, Endbetrag, Hinweis auf die Steuerbefreiung', 'Issuer name and address, date, service, total, note on the exemption') : T(l, 'Volle Liste: Kunde, Steuernummer, Rechnungsnummer, Leistungsdatum, Hinweis …', 'Full list: customer, tax number, invoice number, date of supply, note …')],
      ],
      note: v.ku === 1 ? T(l, 'Hinweis nicht vergessen: « Steuerbefreiung nach § 19 UStG ».', 'Do not forget the note: “exempt under s. 19 UStG”.') : undefined,
    };
  },
});
