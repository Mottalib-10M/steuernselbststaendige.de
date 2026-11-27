import { kfz } from '../engine';
import { T, eur, pct, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Fahrtenbuch oder 1-%-Regel?', 'Logbook or the 1% rule?'),
  cta: T(l, 'Alle Abgaben im Detail', 'All charges in detail'),
  exemple: (v) => T(l, `Beispiel: Listenpreis ${eur(v.listenpreis, l)}, ${eur(v.kosten, l)} Kosten im Jahr`, `Example: list price ${eur(v.listenpreis, l)}, ${eur(v.kosten, l)} costs a year`),
  inputs: [
    { id: 'listenpreis', label: T(l, 'Bruttolistenpreis bei Erstzulassung', 'Gross list price when first registered'), def: 45000, unit: '€', max: 1000000 },
    { id: 'antrieb', label: T(l, 'Antrieb', 'Drive'), def: 0, options: [{ value: '0', label: T(l, 'Benzin oder Diesel', 'Petrol or diesel') }, { value: '1', label: T(l, 'Elektro', 'Electric') }, { value: '2', label: T(l, 'Plug-in-Hybrid', 'Plug-in hybrid') }] },
    { id: 'kosten', label: T(l, 'Alle Autokosten im Jahr (inkl. Abschreibung)', 'Total costs a year (incl. depreciation)'), def: 11000, unit: '€', max: 1000000 },
    { id: 'km', label: T(l, 'Gefahrene km im Jahr', 'Km driven a year'), def: 20000, unit: 'km', max: 500000 },
    { id: 'privat', label: T(l, 'Davon privat (geschätzt)', 'Of which private (estimate)'), def: 5000, unit: 'km', max: 500000 },
    { id: 'weg', label: T(l, 'Entfernung Wohnung–Betrieb (Werkstatt, Büro; einfach)', 'Distance home to workplace (one way)'), def: 0, unit: 'km', max: 300, avance: true },
    { id: 'tage', label: T(l, 'Fahrten ins Büro pro Jahr', 'Trips to the office a year'), def: 0, max: 366, avance: true },
  ],
  run: (v) => {
    const k = kfz({ listenpreis: v.listenpreis, antrieb: (['verbrenner', 'elektro', 'hybrid'] as const)[v.antrieb] ?? 'verbrenner', gesamtkosten: v.kosten, kmGesamt: v.km, kmPrivat: v.privat, kmWeg: v.weg, arbeitstage: v.tage });
    const fb = k.besser === 'fahrtenbuch';
    const einProzent = k.pauschalErlaubt ? eur(k.einProzentGesamt, l) : T(l, 'Nicht zulässig', 'Not allowed');
    return {
      verdict: true,
      reponse: fb ? T(l, 'Fahrtenbuch günstiger', 'Logbook is cheaper') : T(l, '1-%-Regel günstiger', '1% rule is cheaper'),
      head: fb ? [T(l, 'Privatanteil mit Fahrtenbuch', 'Private share, logbook'), eur(k.fahrtenbuchPrivat, l)] : [T(l, 'Privatanteil mit 1-%-Regel', 'Private share, 1% rule'), einProzent],
      rows: [fb ? [T(l, 'Privatanteil mit 1-%-Regel', 'Private share, 1% rule'), einProzent] : [T(l, 'Privatanteil mit Fahrtenbuch', 'Private share, logbook'), eur(k.fahrtenbuchPrivat, l)]],
      details: k.satz !== 0.01 ? [[T(l, 'Satz für E-Auto/Hybrid statt 1 %', 'Rate for electric/hybrid instead of 1%'), pct(k.satz, l, 2)]] : undefined,
      ensuite: { texte: fb ? T(l, 'Fahrtenbuch ab dem 1. Januar zeitnah und lückenlos führen; ein nachträglich erstelltes erkennt das Finanzamt nicht an.', 'Keep the logbook from 1 January, promptly and without gaps; the tax office rejects one written up afterwards.') : T(l, 'Kein Fahrtenbuch nötig: den Privatanteil jeden Monat als Entnahme buchen (§ 6 Abs. 1 Nr. 4 EStG).', 'No logbook needed: book the private share each month as a withdrawal (s. 6(1) no. 4 EStG).') },
      alert: k.pauschalErlaubt ? undefined : T(l, 'Betrieblich nicht über die Hälfte: 1-%-Regel nicht erlaubt, Privatanteil nach Kosten.', 'Business use not above half: flat rate not allowed, private share at cost.'),
      note: k.gedeckelt ? T(l, '1-%-Regel auf die tatsächlichen Kosten gedeckelt.', 'Flat rate capped at actual costs.') : T(l, 'Privatanteil = Betrag, um den Ihr Gewinn steigt.', 'Private share = amount added to your profit.'),
    };
  },
});
