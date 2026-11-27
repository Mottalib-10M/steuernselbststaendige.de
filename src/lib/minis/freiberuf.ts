import { P } from '../engine/params';
const EX = P.exemple.valeurs; // un seul personnage d'exemple pour tout le site (2026-11-26)
import { abgaben, J } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Freiberufler oder Gewerbe: der Unterschied', 'Liberal profession or trade: the difference'),
  cta: T(l, 'Alle Abgaben im Detail', 'All charges in detail'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.gewinn, l)} Gewinn, Hebesatz ${v.hebesatz} %`, `Example: ${eur(v.gewinn, l)} profit, multiplier ${v.hebesatz}%`),
  inputs: [
    { id: 'gewinn', label: T(l, 'Gewinn im Jahr', 'Profit per year'), def: EX.gewinn, unit: '€', max: 10000000 },
    { id: 'hebesatz', label: T(l, 'Hebesatz der Gemeinde', 'Municipal multiplier'), def: EX.hebesatz, unit: '%', max: 1000 },
  ],
  ensuite: { texte: T(l, 'Ob Ihre Tätigkeit ein freier Beruf ist, prüft das Finanzamt nach § 18 EStG: Tätigkeit im Fragebogen zur steuerlichen Erfassung genau beschreiben.', 'The tax office decides under s. 18 EStG whether your work is a liberal profession: describe it precisely in the tax registration questionnaire.') },
  run: (v) => {
    const g = abgaben({ gewinn: v.gewinn, taetigkeit: 'gewerbe', hebesatz: v.hebesatz });
    const f = abgaben({ gewinn: v.gewinn, taetigkeit: 'freiberuf' });
    return {
      head: [T(l, 'Mehrbelastung als Gewerbe', 'Extra cost as a trade'), eur(g.summe - f.summe, l)],
      rows: [[T(l, 'Gewerbesteuer', 'Trade tax'), eur(g.gewst, l)], [T(l, 'davon auf die Einkommensteuer angerechnet', 'of which credited against income tax'), eur(g.gewstAnrechnung, l)], [T(l, 'Zum Vergleich: alle Steuern und Beiträge im Jahr als Freiberufler', 'For comparison: all taxes and contributions per year as a profession'), eur(f.summe, l)]],
      note: T(l, `Bis zu einem Hebesatz von ${J(2026).gewst.anrechnung_faktor * 100} % gleicht die Anrechnung die Gewerbesteuer fast aus.`, `Up to a multiplier of ${J(2026).gewst.anrechnung_faktor * 100}%, the credit almost offsets the trade tax.`),
    };
  },
});
