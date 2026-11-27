import { afaLinear, afaDegressiv, degressivZulaessig, P } from '../engine';
import { T, eur, type L, moisOptions } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Abschreibung pro Jahr', 'Depreciation per year'),
  cta: T(l, 'Sofort absetzen statt abschreiben?', 'Deduct at once instead?'),
  exemple: (v) => T(l, `Beispiel: ${P.afa_tabelle[v.art]?.de ?? ''} für ${eur(v.kosten, l)}, gekauft 2026`, `Example: ${P.afa_tabelle[v.art]?.en ?? ''} at ${eur(v.kosten, l)}, bought in 2026`),
  inputs: [
    { id: 'art', label: T(l, 'Wirtschaftsgut', 'Asset'), def: 3, options: P.afa_tabelle.map((a, i) => ({ value: String(i), label: `${a[l]} (${a.jahre} ${l === 'en' ? (a.jahre === 1 ? 'year' : 'years') : (a.jahre === 1 ? 'Jahr' : 'Jahre')})` })) },
    { id: 'kosten', label: T(l, 'Anschaffungskosten (netto, mit Vorsteuerabzug)', 'Purchase cost (net, if you reclaim VAT)'), def: 36000, unit: '€', max: 10000000 },
    { id: 'monat', label: T(l, 'Kaufmonat 2026', 'Month bought in 2026'), def: 4, options: moisOptions(l) },
    { id: 'methode', label: T(l, 'Methode', 'Method'), def: 1, options: [{ value: '0', label: T(l, 'Linear', 'Straight-line') }, { value: '1', label: T(l, 'Degressiv (wenn günstiger)', 'Declining balance (if better)') }], avance: true },
  ],
  ensuite: { texte: T(l, 'Den Betrag jedes Jahr in der Anlage EÜR als Abschreibung ansetzen, bis die Nutzungsdauer abgelaufen ist (§ 7 EStG).', 'Enter the amount as depreciation in your cash-basis accounts (Anlage EÜR) every year until the useful life ends (s. 7 EStG).') },
  run: (v) => {
    const a = P.afa_tabelle[v.art] ?? P.afa_tabelle[0];
    const iso = `2026-${String(v.monat).padStart(2, '0')}-01`;
    const deg = v.methode === 1 && degressivZulaessig(iso) && a.jahre > 1;
    const z = deg ? afaDegressiv(v.kosten, a.jahre, 2026, v.monat) : afaLinear(v.kosten, a.jahre, 2026, v.monat);
    return {
      head: [T(l, 'Abschreibung 2026', 'Depreciation 2026'), eur(z[0]?.afa ?? 0, l)],
      rows: z.slice(1, 3).map((r) => [T(l, `Abschreibung ${r.jahr}`, `Depreciation ${r.jahr}`), eur(r.afa, l)] as [string, string]),
      details: [
        [T(l, 'Nutzungsdauer laut AfA-Tabelle', 'Useful life per table'), `${a.jahre} ${l === 'en' ? 'years' : 'Jahre'}`],
        [T(l, 'Methode', 'Method'), deg ? T(l, 'Degressiv', 'Declining') : T(l, 'Linear', 'Straight-line')],
      ],
    };
  },
});
