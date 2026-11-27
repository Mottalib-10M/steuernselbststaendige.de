import { P } from '../engine/params';
const EX = P.exemple.valeurs; // un seul personnage d'exemple pour tout le site (2026-11-26)
import { iab, est, J } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Investitionsabzugsbetrag', 'Investment deduction'),
  cta: T(l, 'Abschreibung danach', 'Depreciation afterwards'),
  exemple: (v) => T(l, `Beispiel: Kauf für ${eur(v.kosten, l)} geplant, ${eur(v.gewinn, l)} Gewinn`, `Example: ${eur(v.kosten, l)} purchase planned, ${eur(v.gewinn, l)} profit`),
  inputs: [
    { id: 'kosten', label: T(l, 'Geplante Anschaffungskosten (netto)', 'Planned purchase cost (net)'), def: 30000, unit: '€', max: 10000000 },
    { id: 'gewinn', label: T(l, 'Gewinn in diesem Jahr (vor dem Abzug)', 'Profit this year (before the deduction)'), def: EX.gewinn, unit: '€', max: 10000000 },
    { id: 'jahre', label: T(l, 'Nutzungsdauer', 'Useful life'), def: 6, unit: T(l, 'Jahre', 'years'), max: 50, avance: true },
  ],
  run: (v) => {
    const i = iab(v.kosten, v.gewinn, v.jahre);
    const ersparnis = est(v.gewinn) - est(v.gewinn - i.abzug);
    return {
      head: [T(l, 'Abzug schon dieses Jahr', 'Deduction this year'), i.zulaessig ? eur(i.abzug, l) : T(l, 'Nicht möglich', 'Not possible')],
      rows: [
        [T(l, 'Einkommensteuer dadurch jetzt weniger (grob)', 'Income tax saved now (rough)'), eur(ersparnis, l)],
        [T(l, 'Im Kaufjahr: Sonder-AfA', 'Year of purchase: special depreciation'), eur(i.sonderAfa, l)],
        [T(l, 'Danach jährlich linear', 'Then each year, straight-line'), eur(i.linearRest, l)],
      ],
      ensuite: { texte: i.zulaessig ? T(l, 'Den Abzug mit der Steuererklärung dieses Jahres elektronisch geltend machen (Anlage EÜR, § 7g Abs. 1 EStG).', 'Claim the deduction electronically with this year’s return (Anlage EÜR, s. 7g(1) EStG).') : T(l, 'Kein Abzug vorab: das Gut ab dem Kaufjahr normal abschreiben (§ 7 EStG).', 'No advance deduction: depreciate the item normally from the year of purchase (s. 7 EStG).') },
      alert: i.zulaessig ? undefined : T(l, `Gewinn über ${eur(J(2026).iab.gewinngrenze, l)}: kein Investitionsabzugsbetrag.`, `Profit above ${eur(J(2026).iab.gewinngrenze, l)}: no investment deduction.`),
      note: T(l, 'Aufgeschoben, nicht geschenkt: im Kaufjahr wird der Abzug wieder hinzugerechnet.', 'Deferred, not waived: it is added back in the year of purchase.'),
    };
  },
});
