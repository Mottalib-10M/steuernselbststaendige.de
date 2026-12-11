import { defineGuide, type Helpers } from '../lib/guide-types';

// Beispiel: Monatsgewinn für den einkommensgerechten Beitrag (Annahme der Seite).
const GEWINN_MONAT = 2_500;

function werte(H: Helpers) {
  const e26 = H.M.rvEckwerte(2026), e27 = H.M.rvEckwerte(2027);
  const zeilen = (l: string[]) => (['regel', 'halb', 'mindest', 'hoechst'] as const).map((k, i) => [l[i], H.eur(e26[k], 2), H.eur(e27[k], 2)]);
  return { e26, e27, zeilen, bsp: H.M.rvPflicht(GEWINN_MONAT, 'einkommen', 2026), w: H.M.J(2026), w27: H.M.J(2027) };
}

export default defineGuide({
  id: 'rentenversicherung',
  group: 'sozial',
  order: 20,
  mini: 'rv',
  tool: 'mini',
  related: ['scheinselbststaendigkeit', 'freiberufler', 'kuenstlersozialkasse', 'home'],
  sources: ['sgb6_2', 'sgb6_165', 'sgb6_190a', 'drvSelbststaendige', 'drvWerte', 'bmasRg2027', 'drvRg2027'],
  de: {
    slug: 'rentenversicherung-selbststaendige',
    nav: 'Rentenversicherung',
    card: 'Welche Selbstständigen rentenpflichtig sind und welcher Beitrag 2026 und 2027 gilt.',
    title: 'Rentenversicherung Selbstständige 2026: Pflicht und Beitrag',
    description: 'Rentenversicherung für Selbstständige 2026: wer nach § 2 SGB VI pflichtversichert ist, Regelbeitrag, halber und einkommensgerechter Beitrag, Werte 2027.',
    h1: 'Rentenversicherung Selbstständige: wer zahlt wie viel?',
    intro: 'Rentenversicherung Selbstständige, kurz gesagt: Die Pflicht ist die Ausnahme, aber keine Seltenheit. Lehrer, Pflegepersonen, Handwerker und Selbstständige mit nur einem Auftraggeber sind pflichtversichert. Der Rechner zeigt Ihren Beitrag.',
    resume: (H) => {
      const { e26, e27, w } = werte(H);
      return `Die meisten Selbstständigen in Deutschland müssen nicht in die gesetzliche Rentenversicherung einzahlen. § 2 SGB VI macht aber bestimmte Gruppen pflichtversichert: selbstständige Lehrer und Erzieher ohne versicherungspflichtigen Angestellten, Pflegepersonen in der Kranken-, Wochen-, Säuglings- oder Kinderpflege (etwa Physiotherapeuten, die überwiegend auf ärztliche Anordnung arbeiten), Hebammen, Küstenschiffer und Küstenfischer, Hausgewerbetreibende, in der Handwerksrolle eingetragene Handwerker und Selbstständige, die dauerhaft im Wesentlichen nur für einen Auftraggeber arbeiten. Der Regelbeitrag beträgt 2026 ${H.eur(e26.regel, 2)} im Monat, ${H.pct(w.rv.satz, 1)} der Bezugsgröße. Gründer zahlen in den ersten Jahren den halben Regelbeitrag von ${H.eur(e26.halb, 2)}. Mit dem Steuerbescheid lässt sich ein einkommensgerechter Beitrag zwischen ${H.eur(e26.mindest, 2)} und ${H.eur(e26.hoechst, 2)} festsetzen. Wer nicht mehr als ${H.eur(w.geringfuegig_monat)} im Monat verdient, ist versicherungsfrei. Für 2027 steigt der Regelbeitrag auf ${H.eur(e27.regel, 2)}. Die Tätigkeit müssen Sie der Deutschen Rentenversicherung innerhalb von drei Monaten melden. Alle anderen Selbstständigen können sich freiwillig versichern. Die Beiträge mindern als Vorsorgeaufwand die Einkommensteuer.`;
    },
    faqs: (H) => [
      { q: 'Was passiert, wenn ich die Meldung bei der Rentenversicherung versäume?', a: 'Die Pflicht besteht kraft Gesetzes, auch ohne Meldung. Erfährt die Rentenversicherung später davon, verlangt sie die Beiträge rückwirkend, bis zur Verjährungsgrenze von vier Kalenderjahren, dazu Säumniszuschläge. Das betrifft oft Dozenten und Trainer, die jahrelang nichts von ihrer Pflicht wussten. Melden Sie die Tätigkeit deshalb innerhalb von drei Monaten nach Beginn.' },
      { q: 'Kann ich mich als Selbstständiger mit einem Auftraggeber befreien lassen?', a: 'Ja, in zwei Fällen. Gründer können sich für drei Jahre nach Aufnahme der Tätigkeit befreien lassen, auch bei einer zweiten Gründung. Und wer nach dem 58. Geburtstag erstmals aus diesem Grund pflichtig wird, kann eine Befreiung beantragen. Ein Antrag innerhalb von drei Monaten wirkt ab Beginn der Pflicht, ein späterer erst ab Eingang.' },
      { q: 'Lohnt sich der einkommensgerechte Beitrag?', a: `Wenn Ihr Gewinn unter der Bezugsgröße von ${H.eur(H.M.J(2026).bezugsgroesse_monat)} im Monat liegt, ja: Sie zahlen weniger als den Regelbeitrag. Maßgeblich ist der letzte Einkommensteuerbescheid. Legen Sie jeden neuen Bescheid spätestens zwei Monate nach seiner Ausfertigung vor. Höhere Einkünfte erhöhen den Beitrag dann ab dem Folgemonat, spätestens ab dem dritten Monat nach Ausfertigung.` },
      { q: 'Kommt eine Rentenpflicht für alle Selbstständigen?', a: 'Eine allgemeine Pflicht zur Altersvorsorge für Selbstständige ist politisch geplant, aber am heutigen Tag kein geltendes Gesetz. Es gibt weder einen Starttermin noch feste Regeln zu Befreiungen oder Alternativen wie privaten Verträgen. Bis ein Gesetz verabschiedet ist, gilt die Pflicht nur für die Gruppen aus § 2 SGB VI.' },
    ],
    body: (H) => {
      const { zeilen, bsp, w, w27 } = werte(H);
      const tab = H.table(['Beitrag pro Monat', '2026', '2027'], zeilen(['Regelbeitrag', 'Halber Regelbeitrag (Gründer)', 'Mindestbeitrag', 'Höchstbeitrag']), 'Pflichtbeiträge Selbstständiger, Beitragssatz ' + H.pct(w.rv.satz, 1), ['l', 'r', 'r']);
      return `<h2>Rentenversicherung Selbstständige: wer pflichtversichert ist</h2>
<p>${H.src('sgb6_2', '§ 2 SGB VI')} zählt die Gruppen auf. Die wichtigsten: Lehrer und Erzieher, die regelmäßig keinen versicherungspflichtigen Arbeitnehmer beschäftigen, also auch Dozenten, Coaches mit Lehrinhalten oder Musiklehrer. Dazu Pflegepersonen in der Kranken-, Wochen-, Säuglings- oder Kinderpflege: Die ${H.src('drvSelbststaendige', 'Deutsche Rentenversicherung')} nennt etwa Krankenschwestern, Ergotherapeuten und Physiotherapeuten, wenn sie überwiegend auf ärztliche Anordnung arbeiten. Dazu Hebammen, Handwerker mit Eintrag in der Handwerksrolle (Befreiung nach achtzehn Jahren Beiträgen möglich) und Selbstständige mit im Wesentlichen nur einem Auftraggeber und ohne eigenen versicherungspflichtigen Angestellten. Künstler und Publizisten sind über die ${H.a('kuenstlersozialkasse', 'Künstlersozialkasse')} versichert. Wer wie ein Angestellter arbeitet, ist kein Fall dieser Seite, sondern der ${H.a('scheinselbststaendigkeit', 'Scheinselbstständigkeit')}.</p>
<h2>Regelbeitrag, halber und einkommensgerechter Beitrag</h2>
${tab}
<p>Ohne Nachweis gilt der Regelbeitrag. Gründer zahlen bis zum Ende des dritten Kalenderjahres nach dem Jahr der Aufnahme automatisch den halben Regelbeitrag, auf Antrag den vollen. Mit Nachweis über den Steuerbescheid zahlen Sie ${H.pct(w.rv.satz, 1)} Ihres tatsächlichen Gewinns (${H.src('sgb6_165', '§ 165 SGB VI')}). Beispiel: Bei ${H.eur(GEWINN_MONAT)} Gewinn im Monat sind das ${H.eur(bsp.beitrag, 2)} statt des Regelbeitrags. Die Werte 2027 beruhen auf den vom Kabinett beschlossenen Rechengrößen (${H.src('bmasRg2027', 'BMAS')}), denen der Bundesrat am 20. November 2026 zugestimmt hat (${H.src('drvRg2027', 'DRV')}).</p>
<h2>Frei bei geringem Gewinn</h2>
<p>Liegt Ihr Gewinn nicht über ${H.eur(w.geringfuegig_monat)} im Monat (${H.eur(w27.geringfuegig_monat)} ab 2027), sind Sie versicherungsfrei.</p>
<h2>Melden und freiwillig versichern</h2>
<p>Die Pflicht entsteht mit Beginn der Tätigkeit. Melden Sie sich innerhalb von drei Monaten bei der Deutschen Rentenversicherung. Alle anderen Selbstständigen können freiwillige Beiträge zahlen, frei wählbar zwischen Mindest- und Höchstbeitrag. Sie zählen als Vorsorgeaufwand in der Steuererklärung.</p>`;
    },
  },
  en: {
    slug: 'pension-insurance-self-employed',
    nav: 'Pension insurance',
    card: 'Which self-employed people must pay into the state pension and how much in 2026 and 2027.',
    title: 'Pension Insurance for the Self-Employed 2026: Duty, Rates',
    description: 'Pension insurance for the self-employed (Rentenversicherung Selbstständige) 2026: who is covered under s. 2 SGB VI, standard, half and income-based rates.',
    h1: 'Pension insurance for the self-employed: who pays how much?',
    intro: 'Pension insurance for the self-employed (<em>Rentenversicherung für Selbstständige</em>) is the exception in Germany, but not rare: teachers, carers, craftspeople and freelancers with a single client must pay in. The calculator shows your contribution.',
    resume: (H) => {
      const { e26, e27, w } = werte(H);
      return `Most self-employed people in Germany do not have to join the statutory pension scheme. Section 2 of Social Code VI makes certain groups compulsorily insured: self-employed teachers and educators without an insured employee, carers in nursing, maternity, infant or child care (for example physiotherapists working mainly on medical prescription), midwives, coastal skippers and fishers, home workers, craftspeople entered in the trade register (Handwerksrolle) and self-employed people who permanently work essentially for one client. The standard contribution in 2026 is ${H.eur(e26.regel, 2)} a month, ${H.pct(w.rv.satz, 1)} of the reference amount. Founders pay half, ${H.eur(e26.halb, 2)}, in their first years. With your tax assessment you can have an income-based contribution set between ${H.eur(e26.mindest, 2)} and ${H.eur(e26.hoechst, 2)}. If you earn no more than ${H.eur(w.geringfuegig_monat)} a month you are exempt. In 2027 the standard contribution rises to ${H.eur(e27.regel, 2)}. You must notify the Deutsche Rentenversicherung within three months of starting. Everyone else may join voluntarily.`;
    },
    faqs: (H) => [
      { q: 'What happens if I never notified the pension insurance?', a: 'The duty exists by law, with or without notification. If the pension insurance finds out later, it claims contributions retroactively up to the four-year limitation period, plus late-payment surcharges. This often hits lecturers and trainers who never knew about their duty. So notify within three months of starting.' },
      { q: 'Can I get an exemption if I have only one client?', a: 'Yes, in two cases. Founders can be exempted for three years after starting, including a second start-up. And anyone who becomes liable on this ground for the first time after turning 58 can apply. An application within three months takes effect from the start of the duty, a later one only from receipt.' },
      { q: 'Is the income-based contribution worth it?', a: `Yes, if your profit is below the reference amount of ${H.eur(H.M.J(2026).bezugsgroesse_monat)} a month, because you pay less than the standard contribution. Your latest income tax assessment is decisive. Submit each new assessment no later than two months after it is issued. Higher income then raises the contribution from the following month, at the latest from the third month after issue.` },
      { q: 'Will all self-employed people have to pay into a pension?', a: 'A general retirement provision duty for the self-employed is politically planned but is not law today. There is no start date and no fixed rules on exemptions or on private alternatives. Until a law is passed, the duty only applies to the groups listed in s. 2 Social Code VI.' },
    ],
    body: (H) => {
      const { zeilen, bsp, w, w27 } = werte(H);
      const tab = H.table(['Contribution per month', '2026', '2027'], zeilen(['Standard contribution', 'Half contribution (founders)', 'Minimum contribution', 'Maximum contribution']), 'Compulsory contributions of the self-employed, rate ' + H.pct(w.rv.satz, 1), ['l', 'r', 'r']);
      return `<h2>Pension insurance for the self-employed: who must join</h2>
<p>${H.src('sgb6_2', 'Section 2 Social Code VI')} lists the groups. The main ones: teachers and educators who do not regularly employ an insured employee, which includes lecturers, coaches who teach and music teachers. Also carers in nursing, maternity, infant or child care: the ${H.src('drvSelbststaendige', 'German pension insurance')} names nurses, occupational therapists and physiotherapists, for example, if they work mainly on medical prescription. Also midwives, craftspeople in the trade register (exemption possible after eighteen years of contributions) and self-employed people with essentially one client and no insured employee of their own. Artists and writers are covered through the ${H.a('kuenstlersozialkasse', 'Künstlersozialkasse')}. If you work like an employee, this page does not apply: see ${H.a('scheinselbststaendigkeit', 'false self-employment')}.</p>
<h2>Standard, half and income-based contribution</h2>
${tab}
<p>Without proof of income the standard contribution applies. Until the end of the third calendar year after the year you started, founders automatically pay half, or the full amount on request. With your tax assessment as proof you pay ${H.pct(w.rv.satz, 1)} of your actual profit (${H.src('sgb6_165', 's. 165 Social Code VI')}). Example: on ${H.eur(GEWINN_MONAT)} profit a month that is ${H.eur(bsp.beitrag, 2)} instead of the standard amount. The 2027 figures rest on the reference values adopted by the cabinet (${H.src('bmasRg2027', 'labour ministry')}) and approved by the Bundesrat on 20 November 2026 (${H.src('drvRg2027', 'pension insurance')}).</p>
<h2>Exempt on low profits</h2>
<p>If your profit is no more than ${H.eur(w.geringfuegig_monat)} a month (${H.eur(w27.geringfuegig_monat)} from 2027), you are exempt.</p>
<h2>Notify and voluntary cover</h2>
<p>The duty starts with your activity. Notify the Deutsche Rentenversicherung within three months. All other self-employed people may pay voluntary contributions, chosen freely between the minimum and maximum. They count as pension expenses on your tax return.</p>`;
    },
  },
});
