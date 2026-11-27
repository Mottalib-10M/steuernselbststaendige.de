import { ksk, J } from '../engine';
import { T, eur, type L } from './_kit';
import { jahrFeld, jahrVon } from './_jahr';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'KSK-Beitrag im Monat', 'Monthly KSK contribution'),
  cta: T(l, 'Alle Abgaben im Detail', 'All charges in detail'),
  exemple: (v) => T(l, `Beispiel: ${eur(v.einkommen, l)} Arbeitseinkommen im Jahr, kinderlos`, `Example: ${eur(v.einkommen, l)} earnings a year, no children`),
  inputs: [
    { id: 'einkommen', label: T(l, 'Erwarteter Gewinn im Jahr (Einnahmen minus Ausgaben, nicht der Umsatz)', 'Expected profit a year (income minus expenses, not turnover)'), def: 24000, unit: '€', max: 1000000 },
    { id: 'kinder', label: T(l, 'Kinder', 'Children'), def: 0, options: ['0', '1', '2', '3', '4', '5'].map((x) => ({ value: x, label: x === '5' ? '5+' : x })) },
    { id: 'zusatz', label: T(l, 'Zusatzbeitrag Ihrer Kasse', 'Your fund’s additional rate'), def: 2.9, unit: '%', max: 6, decimals: 2, avance: true },
    jahrFeld(l),
  ],
  ensuite: { texte: T(l, 'Bei der Künstlersozialkasse den Fragebogen ausfüllen und Belege beilegen; versichert sind Sie ab Eingang der Meldung.', 'Fill in the KSK questionnaire and attach evidence; you are covered from the day your registration arrives.') },
  run: (v) => {
    const k = ksk(v.einkommen, { jahr: jahrVon(v), kinder: v.kinder, zusatz: v.zusatz / 100 });
    return {
      head: [T(l, 'Ihr Anteil im Monat', 'Your share per month'), eur(k.summe, l, 2)],
      rows: [
        [T(l, 'Rentenversicherung', 'Pension insurance'), eur(k.rv, l, 2)],
        [T(l, 'Krankenversicherung', 'Health insurance'), eur(k.kv, l, 2)],
        [T(l, 'Pflegeversicherung', 'Long-term care'), eur(k.pv, l, 2)],
      ],
      alert: k.unterMindest ? T(l, `Unter ${eur(J(jahrVon(v)).ksk.rv_mindest_jahr, l)} im Jahr: keine Versicherungspflicht über die KSK (außer in den ersten drei Jahren).`, `Below ${eur(J(jahrVon(v)).ksk.rv_mindest_jahr, l)} a year: no KSK cover (except in the first three years).`) : undefined,
      note: T(l, 'Die andere Hälfte zahlen KSK und Auftraggeber. Dazu gehören Sie, wenn Sie überwiegend künstlerisch oder publizistisch arbeiten (Texte, Lektorat, literarische Übersetzung); UX/UI-Design zählt meist, wenn die Gestaltung überwiegt; reine Fachübersetzungen sowie Hochzeits- und Passfotos zählen meist nicht (die KSK prüft im Einzelfall), bei gemischter Arbeit entscheidet der größere Teil. Rückwirkende Beiträge fallen nicht an. Ihre Krankenkasse behalten Sie, den Beitrag zieht künftig die KSK ein: für Kranken- und Pflegeversicherung zahlen Sie nur noch etwa die Hälfte. Neu kommt die Rentenversicherung dazu; unterm Strich zahlen Sie oft ähnlich viel wie heute, sind aber rentenversichert. Dazu kommt die Einkommensteuer: beides zusammen zeigt der Rechner auf der Startseite.', 'The other half is paid by the KSK and your clients. Income tax comes on top: the calculator on the home page shows both together.'),
    };
  },
});
