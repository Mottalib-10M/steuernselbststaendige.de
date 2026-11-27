import { P } from '../engine/params';
const EX = P.exemple.valeurs; // un seul personnage d'exemple pour tout le site (2026-11-26)
import { abgaben } from '../engine';
import { T, eur, pct, type L } from './_kit';
import { jahrFeld, jahrVon } from './_jahr';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was bleibt vom Gewinn?', 'What is left of your profit?'),
  cta: T(l, 'Alle Abgaben im Detail', 'All charges in detail'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.gewinn, l)} Gewinn im Jahr, gesetzlich versichert, ohne Kinder, ohne Kirche`, `Example: ${eur(v.gewinn, l)} profit a year, statutory health insurance, no children, no church tax`),
  inputs: [
    { id: 'gewinn', label: T(l, 'Gewinn im Jahr (Einnahmen minus Ausgaben)', 'Profit per year (income minus expenses)'), def: EX.gewinn, unit: '€', max: 2000000 },
    { id: 'art', label: T(l, 'Tätigkeit', 'Activity'), def: 0, options: [{ value: '0', label: T(l, 'Gewerbe (Händler, Handwerk, Agentur …)', 'Trade (retail, crafts, agency …)') }, { value: '1', label: T(l, 'Freier Beruf (Arzt, Designer, Entwickler …)', 'Liberal profession (doctor, designer, developer …)') }] },
    { id: 'hebesatz', label: T(l, 'Hebesatz der Gemeinde', 'Municipal trade tax multiplier'), def: EX.hebesatz, unit: '%', max: 1000, avance: true, showIf: (v) => v.art === 0, help: T(l, 'Steht auf der Website Ihrer Gemeinde; Großstädte meist 400 bis 490 %.', 'Published by your municipality; large cities mostly 400 to 490%.') },
    jahrFeld(l),
  ],
  ensuite: { texte: T(l, 'Den Betrag für die Steuer monatlich zurücklegen: Einkommensteuer-Vorauszahlungen sind am 10. März, 10. Juni, 10. September und 10. Dezember fällig (§ 37 EStG).', 'Set the tax aside every month: income tax prepayments are due on 10 March, 10 June, 10 September and 10 December (s. 37 EStG).') },
  run: (v) => {
    const a = abgaben({ gewinn: v.gewinn, taetigkeit: v.art === 1 ? 'freiberuf' : 'gewerbe', hebesatz: v.hebesatz, jahr: jahrVon(v) });
    return {
      head: [T(l, 'Bleibt im Monat', 'Left per month'), eur(a.nettoMonat, l)],
      rows: [
        [T(l, 'Einkommensteuer und Soli', 'Income tax and solidarity surcharge'), eur(a.est + a.soli, l)],
        ...(a.gewst > 0 ? [[T(l, 'Gewerbesteuer (nach Anrechnung)', 'Trade tax (after credit)'), eur(a.gewst - a.gewstAnrechnung, l)] as [string, string]] : []),
        [T(l, 'Kranken- und Pflegeversicherung', 'Health and care insurance'), eur(a.kv + a.pv, l)],
        [T(l, 'Abgaben gesamt im Jahr', 'Total charges per year'), `${eur(a.summe, l)} (${pct(a.quote, l, 0)})`],
      ],
      note: T(l, 'Ohne Rentenversicherung (für die meisten Selbstständigen freiwillig).', 'Without pension insurance (voluntary for most self-employed people).'),
    };
  },
});
