import { defineGuide, type Helpers } from '../lib/guide-types';

// Beispiele: Jahreseinkommen eines Versicherten und Honorarsumme eines Auftraggebers (Annahmen der Seite).
const EINKOMMEN = [10_000, 30_000];
const HONORARE = 20_000;

function werte(H: Helpers) {
  const w = H.M.J(2026);
  return {
    w,
    bsp: EINKOMMEN.map((e) => H.M.ksk(e)),
    min: H.M.ksk(w.ksk.rv_mindest_jahr),
    max: H.M.ksk(w.bbg_rv_monat * 12),
    abg26: H.M.kuenstlersozialabgabe(HONORARE, 2026),
    abg27: H.M.kuenstlersozialabgabe(HONORARE, 2027),
  };
}
const tabelle = (H: Helpers, kopf: string[], cap: string) => {
  const { bsp, min, max } = werte(H);
  const spalten = [min, ...bsp, max];
  const zeile = (name: string, k: 'rv' | 'kv' | 'pv' | 'summe') => [name, ...spalten.map((s) => H.eur(s[k], 2))];
  return H.table(kopf, [zeile(H.lang === 'de' ? 'Rente' : 'Pension', 'rv'), zeile(H.lang === 'de' ? 'Kranken (mit Ø-Zusatzbeitrag)' : 'Health (average add-on)', 'kv'), zeile(H.lang === 'de' ? 'Pflege (kinderlos)' : 'Care (childless)', 'pv'), zeile(H.lang === 'de' ? '<strong>Summe</strong>' : '<strong>Total</strong>', 'summe')], cap, ['l', 'r', 'r', 'r', 'r']);
};

export default defineGuide({
  id: 'kuenstlersozialkasse',
  group: 'sozial',
  order: 10,
  mini: 'ksk',
  tool: 'mini',
  related: ['freiberufler', 'rentenversicherung', 'scheinselbststaendigkeit', 'home'],
  sources: ['ksvg', 'ksk2026', 'ksk2027'],
  de: {
    slug: 'kuenstlersozialkasse',
    nav: 'Künstlersozialkasse',
    card: 'Was Künstler und Publizisten an die KSK zahlen und was Auftraggeber abführen.',
    title: 'Künstlersozialkasse 2026: Beiträge, Mindestbeitrag, Abgabe',
    description: 'Künstlersozialkasse 2026: Beiträge für Künstler und Publizisten berechnen, Mindest- und Höchstbeitrag, Regeln für Berufsanfänger und die Abgabe 2026/2027.',
    h1: 'Künstlersozialkasse: Ihr Beitrag 2026',
    intro: 'Die Künstlersozialkasse versichert selbstständige Künstler und Publizisten in der Renten-, Kranken- und Pflegeversicherung. Auch Journalisten, Autoren, Grafikdesigner, Illustratoren, Fotodesigner, Texter und Übersetzer literarischer Texte sind dort in der Regel pflichtversichert und melden sich selbst an. Marketing-, Unternehmens- und IT-Berater gehören meist nicht dazu. Sie zahlen ungefähr die Hälfte der Beiträge, wie ein Angestellter.',
    resume: (H) => {
      const { w, bsp } = werte(H);
      return `Über die Künstlersozialkasse (KSK) sind selbstständige Künstler und Publizisten pflichtversichert, die ihre Tätigkeit erwerbsmäßig und nicht nur vorübergehend ausüben. Grundlage ist das voraussichtliche Arbeitseinkommen, also der Gewinn aus der künstlerischen oder publizistischen Arbeit, den Sie bis zum 1. Dezember für das Folgejahr melden. Sie zahlen die Hälfte des Rentenbeitrags von ${H.pct(w.rv.satz, 1)} und die Hälfte des Krankenbeitrags von ${H.pct(w.kv.allgemein, 1)} plus Zusatzbeitrag. In der Pflegeversicherung tragen Sie den halben Grundbeitrag und den Kinderlosenzuschlag allein. Bei ${H.eur(EINKOMMEN[0])} Jahreseinkommen sind das 2026 rund ${H.eur(bsp[0].summe, 2)} im Monat. Wer voraussichtlich nicht mehr als ${H.eur(w.ksk.rv_mindest_jahr)} im Jahr verdient, ist versicherungsfrei, außer in den ersten drei Jahren als Berufsanfänger. Den Rest der Beiträge finanzieren der Bund und die Auftraggeber über die Künstlersozialabgabe von ${H.pct(w.ksk.abgabe, 1)} der Honorare 2026 und ${H.pct(H.M.J(2027).ksk.abgabe, 1)} ab 2027.`;
    },
    faqs: (H) => [
      { q: 'Was passiert, wenn ich mein Einkommen zu niedrig schätze?', a: 'Die Schätzung ist eine Prognose. Liegt der Gewinn am Ende höher, verlangt die KSK keine Nachzahlung für das abgelaufene Jahr. Sie kann aber Steuerbescheide anfordern und prüfen, ob Ihre Meldungen plausibel waren. Wer bewusst falsch meldet, riskiert eine Schätzung durch die KSK. Ändert sich Ihre Lage im Jahr, melden Sie das: Der neue Wert gilt ab dem Folgemonat.' },
      { q: 'Darf ich als KSK-Versicherter Mitarbeiter beschäftigen?', a: 'Nur in engen Grenzen. Wer im Zusammenhang mit der künstlerischen oder publizistischen Arbeit mehr als einen Arbeitnehmer beschäftigt, fällt aus der Versicherung heraus. Auszubildende und geringfügig Beschäftigte zählen dabei nicht mit. Die Grenze bezieht sich nur auf Arbeitnehmer, nicht auf freie Mitarbeiter, die Sie für einzelne Projekte beauftragen.' },
      { q: 'Wie oft darf ich unter die Mindestgrenze fallen?', a: `Nach den ersten drei Jahren bleibt die Versicherung bestehen, wenn Ihr Einkommen innerhalb von sechs Kalenderjahren höchstens zweimal nicht über ${H.eur(H.M.J(2026).ksk.rv_mindest_jahr)} liegt. Ein schwaches Jahr kostet Sie also nicht sofort den Schutz. Fällt das Einkommen öfter darunter, endet die Versicherungspflicht, und Sie müssen sich selbst versichern.` },
      { q: 'Muss ich als Auftraggeber die Abgabe auch für Künstler ohne KSK zahlen?', a: 'Ja. Die Künstlersozialabgabe hängt nicht davon ab, ob der einzelne Künstler bei der KSK versichert ist. Abgabepflichtig sind die Entgelte an selbstständige Künstler und Publizisten, auch an Freiberufler ohne Mitgliedschaft. Nicht dazu gehören Zahlungen an juristische Personen wie eine GmbH und die gesondert ausgewiesene Umsatzsteuer.' },
    ],
    body: (H) => {
      const { w, abg26, abg27 } = werte(H);
      const kopf = ['', 'Mindest', ...EINKOMMEN.map((e) => H.eur(e)), 'Höchst'];
      return `<h2>Wer über die Künstlersozialkasse versichert ist</h2>
<p>Das ${H.src('ksvg', 'Künstlersozialversicherungsgesetz')} erfasst Künstler (Musik, darstellende und bildende Kunst einschließlich Design, etwa Grafik-, Kommunikations- und Fotodesign) und Publizisten (Schreiben, Journalismus, Lektorat, Werbetext). Die Tätigkeit muss selbstständig, erwerbsmäßig und nicht nur vorübergehend sein. Mehr als ein Arbeitnehmer ist schädlich, Azubis und Minijobber ausgenommen. Die KSK prüft die Aufnahme anhand von Fragebogen, Rechnungen und Verträgen.</p>
<h2>Was Sie zahlen</h2>
<p>Die Tabelle zeigt Monatsbeiträge 2026 bei verschiedenen Jahreseinkommen, ohne Kinder, mit dem durchschnittlichen Zusatzbeitrag von ${H.pct(w.kv.zusatz_durchschnitt, 1)}. Versichert sind Sie erst ab einem Einkommen von ${H.eur(w.ksk.rv_mindest_jahr)} im Jahr (in den ersten drei Jahren auch darunter); auf diesen Betrag wird dann der Mindestbeitrag berechnet. In der Kranken- und Pflegeversicherung rechnet die KSK mindestens mit ${H.eur(w.ksk.kv_mindest_jahr)}. Der Höchstbeitrag greift an den Beitragsbemessungsgrenzen.</p>
${tabelle(H, kopf, 'KSK-Beitrag pro Monat 2026')}
<h2>Berufsanfänger</h2>
<p>In den ersten drei Jahren nach Aufnahme der Tätigkeit gilt die Mindestgrenze nicht. Sie bleiben auch dann versichert, wenn Sie noch weniger als ${H.eur(w.ksk.rv_mindest_jahr)} verdienen. Diese Frist verlängert sich um Zeiten, in denen Sie nicht über die KSK versichert waren.</p>
<h2>Einkommen schätzen und korrigieren</h2>
<p>Neu bei der KSK? Anmelden müssen Sie sich selbst, am besten gleich: Eine Frist gibt es nicht, versichert sind Sie aber erst ab Eingang der Meldung. Wer schon versichert ist, meldet bis zum 1. Dezember das voraussichtliche Arbeitseinkommen des nächsten Jahres. Gemeint ist der Gewinn, nicht der Umsatz. Ändert sich Ihre Lage, etwa durch einen großen Auftrag oder eine Flaute, beantragen Sie eine Anpassung. Sie gilt ab dem Monat nach Eingang bei der KSK, nie rückwirkend. Legen Sie Belege bei. Bleibt eine Meldung trotz Mahnung aus, schätzt die KSK selbst.</p>
<h2>Künstlersozialabgabe der Auftraggeber</h2>
<p>Unternehmen, die regelmäßig Aufträge an selbstständige Künstler oder Publizisten vergeben, zahlen eine Abgabe auf die Honorare: ${H.pct(w.ksk.abgabe, 1)} im Jahr 2026 und ${H.pct(H.M.J(2027).ksk.abgabe, 1)} ab 2027 (${H.src('ksk2027', 'Abgabesatz der KSK')}). Auf ${H.eur(HONORARE)} Honorare sind das ${H.eur(abg26)} für 2026 und ${H.eur(abg27)} für 2027. Die Abgabe ist Sache des Auftraggebers und darf nicht vom Honorar abgezogen werden. Wer als ${H.a('freiberufler', 'Freiberufler')} selbst Grafiker oder Texter beauftragt, kann ebenfalls abgabepflichtig sein.</p>`;
    },
  },
  en: {
    slug: 'artists-social-insurance-ksk',
    nav: 'Artists’ insurance (KSK)',
    card: 'What artists and writers pay into the KSK and what clients pay on top.',
    title: 'Künstlersozialkasse 2026: KSK Contributions and Artist Levy',
    description: 'Künstlersozialkasse (KSK) 2026: calculate contributions for self-employed artists and writers, minimum and maximum, newcomer rules and the levy for 2026/2027.',
    h1: 'Künstlersozialkasse: your KSK contribution in 2026',
    intro: 'The <em>Künstlersozialkasse</em> (KSK) covers self-employed artists and writers for pension, health and long-term care insurance. Graphic designers, illustrators, photo designers, copywriters and literary translators are usually covered compulsorily and register themselves. Marketing, management and IT consultants usually are not. You pay roughly half the contributions, much like an employee.',
    resume: (H) => {
      const { w, bsp } = werte(H);
      return `The Künstlersozialkasse (KSK) is the compulsory social insurance for self-employed artists and writers who work professionally and not just occasionally. Contributions are based on expected earnings, meaning the profit from artistic or journalistic work, which you report by 1 December for the following year. You pay half of the pension contribution of ${H.pct(w.rv.satz, 1)} and half of the health contribution of ${H.pct(w.kv.allgemein, 1)} plus the insurer’s add-on. For long-term care you pay half the base rate and the whole surcharge for childless members. On ${H.eur(EINKOMMEN[0])} a year that comes to about ${H.eur(bsp[0].summe, 2)} a month in 2026. If you expect to earn no more than ${H.eur(w.ksk.rv_mindest_jahr)} a year you are exempt, except during your first three years as a newcomer. The federal government and clients fund the rest, the latter through the artists’ social levy of ${H.pct(w.ksk.abgabe, 1)} of fees in 2026 and ${H.pct(H.M.J(2027).ksk.abgabe, 1)} from 2027.`;
    },
    faqs: (H) => [
      { q: 'What if I underestimate my income?', a: 'The estimate is a forecast. If your profit ends up higher, the KSK does not charge extra for the past year. It can, however, ask for tax assessments to check that your figures were plausible, and if you report falsely it may set the income itself. If your situation changes during the year, report it: the new figure applies from the following month.' },
      { q: 'Can I employ staff and stay in the KSK?', a: 'Only within narrow limits. If you employ more than one employee in connection with your artistic or journalistic work, you leave the scheme. Trainees and mini-jobbers do not count. The limit only concerns employees, not freelancers you hire for individual projects.' },
      { q: 'How often may I fall below the minimum income?', a: `After your first three years, cover continues as long as your income stays at or below ${H.eur(H.M.J(2026).ksk.rv_mindest_jahr)} no more than twice within six calendar years. One weak year does not cost you your cover. If it happens more often, compulsory insurance ends and you must insure yourself.` },
      { q: 'As a client, do I pay the levy for artists outside the KSK?', a: 'Yes. The artists’ social levy does not depend on whether the individual artist is insured with the KSK. It applies to fees paid to self-employed artists and writers, including those who are not members. Payments to legal entities such as a GmbH and separately invoiced VAT are not included.' },
    ],
    body: (H) => {
      const { w, abg26, abg27 } = werte(H);
      const kopf = ['', 'Minimum', ...EINKOMMEN.map((e) => H.eur(e)), 'Maximum'];
      return `<h2>Who the Künstlersozialkasse covers</h2>
<p>The ${H.src('ksvg', 'Artists’ Social Insurance Act (KSVG)')} covers artists (music, performing and visual arts, including graphic, communication and photo design) and writers (<em>Publizisten</em>: authors, journalists, editors). The work must be self-employed, professional and not merely temporary. Employing more than one employee rules you out, apart from trainees and mini-jobbers. The KSK reviews your application using a questionnaire, invoices and contracts.</p>
<h2>What you pay</h2>
<p>The table shows monthly contributions in 2026 at different annual incomes, without children and with the average health add-on of ${H.pct(w.kv.zusatz_durchschnitt, 1)}. The minimum applies from ${H.eur(w.ksk.rv_mindest_jahr)} a year. For health and care the KSK uses at least ${H.eur(w.ksk.kv_mindest_jahr)}. The maximum applies at the contribution ceilings.</p>
${tabelle(H, kopf, 'KSK contribution per month, 2026')}
<h2>Newcomers</h2>
<p>During the first three years after you start, the minimum income does not apply. You stay insured even below ${H.eur(w.ksk.rv_mindest_jahr)}. This period is extended by times when you were not insured through the KSK.</p>
<h2>Estimating and correcting your income</h2>
<p>If you are already insured, you report your expected earnings for the next year by 1 December. Newcomers register with the KSK themselves, with no deadline. That means profit, not turnover. If things change, for example a big commission or a slow spell, apply for an adjustment. It applies from the month after the KSK receives it, never retroactively. Include evidence. If you fail to report after a reminder, the KSK makes its own estimate.</p>
<h2>The artists’ social levy for clients</h2>
<p>Businesses that regularly commission self-employed artists or writers pay a levy (<em>Künstlersozialabgabe</em>) on the fees: ${H.pct(w.ksk.abgabe, 1)} in 2026 and ${H.pct(H.M.J(2027).ksk.abgabe, 1)} from 2027 (${H.src('ksk2027', 'KSK levy rate')}). On ${H.eur(HONORARE)} of fees that is ${H.eur(abg26)} for 2026 and ${H.eur(abg27)} for 2027. The client bears the levy and may not deduct it from the fee. A ${H.a('freiberufler', 'Freiberufler')} who hires designers or copywriters can be liable too.</p>`;
    },
  },
});
