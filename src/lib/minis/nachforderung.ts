import { nachforderung } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was eine Nachforderung kosten kann', 'What a back payment can cost'),
  cta: T(l, 'Statusfragen', 'Status questions'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.honorar, l)} Honorar im Monat über ${v.jahre} Jahre`, `Example: ${eur(v.honorar, l)} fees a month over ${v.jahre} years`),
  inputs: [
    { id: 'honorar', label: T(l, 'Honorar im Monat', 'Fees per month'), def: 6000, unit: '€', max: 1000000 },
    { id: 'jahre', label: T(l, 'Dauer der Zusammenarbeit', 'Length of the engagement'), def: 3, unit: T(l, 'Jahre', 'years'), max: 30 },
  ],
  ensuite: { texte: T(l, 'Status vorab klären: Statusfeststellung bei der Deutschen Rentenversicherung beantragen (§ 7a SGB IV).', 'Settle the status first: apply for a status ruling at the German pension insurance (s. 7a SGB IV).') },
  run: (v) => {
    const n = nachforderung(v.honorar, v.jahre);
    return {
      head: [T(l, 'Beiträge rückwirkend (Schätzung)', 'Back contributions (estimate)'), eur(n.gesamt, l)],
      rows: [[T(l, 'Pro Jahr', 'Per year'), eur(n.jahrBetrag, l)], [T(l, 'Zurück bis', 'Going back'), T(l, 'höchstens 4 Kalenderjahre', 'at most 4 calendar years')]],
      note: T(l, 'Ohne Säumniszuschläge. Bei Vorsatz bis 30 Jahre.', 'Without late-payment surcharges. Up to 30 years if deliberate.'),
    };
  },
});
