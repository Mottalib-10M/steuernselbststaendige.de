import { P } from '../engine/params';
const EX = P.exemple.valeurs; // un seul personnage d'exemple pour tout le site (2026-11-26)
import { rvPflicht, rvEckwerte } from '../engine';
import { T, eur, type L } from './_kit';
import { jahrFeld, jahrVon } from './_jahr';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Pflichtbeitrag zur Rentenversicherung', 'Compulsory pension contribution'),
  cta: T(l, 'Alle Abgaben im Detail', 'All charges in detail'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.gewinn, l)} Gewinn im Monat`, `Example: ${eur(v.gewinn, l)} profit a month`),
  inputs: [
    { id: 'gewinn', label: T(l, 'Gewinn im Monat', 'Profit per month'), def: Math.round(EX.gewinn / 12), unit: '€', max: 100000 },
    { id: 'modus', label: T(l, 'Beitragsart', 'Contribution type'), def: 1, options: [{ value: '0', label: T(l, 'Regelbeitrag (ohne Nachweis)', 'Standard (no proof)') }, { value: '1', label: T(l, 'Halber Regelbeitrag (für Gründer)', 'Half standard (founders)') }, { value: '2', label: T(l, 'Einkommensgerecht (mit Steuerbescheid)', 'Income-based (with tax notice)') }] },
    jahrFeld(l),
  ],
  ensuite: { texte: T(l, 'Lehrer, Pflegepersonen, Hebammen und Selbstständige mit im Wesentlichen einem Auftraggeber melden sich innerhalb von drei Monaten nach dem Start bei der Deutschen Rentenversicherung (§ 190a SGB VI); Handwerker melden dort ihre Eintragungsvoraussetzungen, falls die Handwerksrolle sie noch nicht enthält.', 'Teachers, carers, midwives and people with essentially one client register with the German pension insurance within three months of starting (s. 190a SGB VI); craftspeople report their registration requirements there unless the trades register already shows them.') },
  run: (v) => {
    const j = jahrVon(v); const modus = (['regel', 'halb', 'einkommen'] as const)[v.modus] ?? 'einkommen';
    const r = rvPflicht(v.gewinn, modus, j); const e = rvEckwerte(j);
    return {
      head: [T(l, 'Beitrag im Monat', 'Contribution per month'), r.frei ? T(l, 'Versicherungsfrei', 'Exempt') : eur(r.beitrag, l, 2)],
      rows: [
        [T(l, 'Im Jahr', 'Per year'), eur(r.beitrag * 12, l)],
        [T(l, 'Regelbeitrag zum Vergleich', 'Standard contribution for comparison'), eur(e.regel, l, 2)],
        [T(l, 'Höchstbeitrag', 'Maximum'), eur(e.hoechst, l, 2)],
      ],
      note: r.frei ? T(l, 'Gewinn bis zur Geringfügigkeitsgrenze: keine Beitragspflicht.', 'Profit up to the marginal-earnings limit: no contribution due.') : T(l, 'Nur für pflichtversicherte Selbstständige (Lehrer, Pflegepersonen wie Physiotherapeuten auf ärztliche Verordnung, Hebammen, Handwerker in der Handwerksrolle, ein Auftraggeber …).', 'Only for self-employed people with compulsory cover (teachers, carers such as physiotherapists working on prescription, midwives, registered craftspeople, one main client …).'),
    };
  },
});
