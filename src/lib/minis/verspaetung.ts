import { verspaetungszuschlag } from '../engine';
import { T, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was kostet die verspätete Erklärung?', 'What does late filing cost?'),
  cta: T(l, 'Alle Abgaben im Detail', 'All charges in detail'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.steuer, l)} Steuer, ${v.monate} Monate zu spät`, `Example: ${eur(v.steuer, l)} tax, ${v.monate} months late`),
  inputs: [
    { id: 'steuer', label: T(l, 'Festgesetzte Einkommensteuer', 'Income tax assessed'), def: 9000, unit: '€', max: 100000000 },
    { id: 'vz', label: T(l, 'Davon schon vorausgezahlt', 'Of which already prepaid'), def: 6000, unit: '€', max: 100000000 },
    { id: 'monate', label: T(l, 'Angefangene Monate Verspätung', 'Months late (started)'), def: 3, max: 120 },
  ],
  ensuite: { texte: T(l, 'Erklärung so bald wie möglich über Mein ELSTER abgeben: Der Zuschlag wächst mit jedem angefangenen Monat (§ 152 AO).', 'File the return via Mein ELSTER as soon as you can: the surcharge grows with every month started (s. 152 AO).') },
  run: (v) => {
    const z = verspaetungszuschlag(v.steuer, v.vz, v.monate);
    return {
      head: [T(l, 'Verspätungszuschlag', 'Late-filing surcharge'), eur(z, l)],
      rows: [[T(l, 'Nachzahlung ohne Zuschlag', 'Balance due without surcharge'), eur(Math.max(0, v.steuer - v.vz), l)], [T(l, 'Je Monat', 'Per month'), eur(v.monate > 0 ? z / v.monate : 0, l, 2)]],
      note: T(l, 'Fällt automatisch an, wenn Sie ohne Fristverlängerung mehr als 14 Monate nach Jahresende abgeben.', 'Charged automatically when you file more than 14 months after year end without an extension.'),
    };
  },
});
