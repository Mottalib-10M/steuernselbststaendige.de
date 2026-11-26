import { defineGuide, type Helpers } from '../lib/guide-types';

// Beispielgewinne und Hebesätze des Vergleichs (Annahmen der Seite, keine Rechtswerte).
const GEWINNE = [40_000, 60_000, 100_000];
const HEBESAETZE = [3, 3.8, 4, 4.5, 5].map((x) => Math.round(x * 1e2));

function vergleich(H: Helpers) {
  const frei = GEWINNE.map((g) => H.M.abgaben({ gewinn: g, taetigkeit: 'freiberuf' }));
  const rows = HEBESAETZE.map((h) => [
    H.pct(h / 1e2, 0),
    ...GEWINNE.map((g, i) => H.eur(H.M.abgaben({ gewinn: g, taetigkeit: 'gewerbe', hebesatz: h }).summe - frei[i].summe)),
  ]);
  const g60 = H.M.abgaben({ gewinn: GEWINNE[1], taetigkeit: 'gewerbe', hebesatz: HEBESAETZE[3] });
  const w = H.M.J(2026).gewst;
  return { frei, rows, g60, w };
}

export default defineGuide({
  id: 'freiberufler',
  group: 'steuern',
  order: 30,
  mini: 'freiberuf',
  related: ['einnahmenueberschussrechnung', 'kuenstlersozialkasse', 'rentenversicherung', 'scheinselbststaendigkeit', 'home'],
  sources: ['estg18', 'gewstg11', 'estg35', 'estg4', 'ao141', 'ustg20', 'ksvg', 'sgb6_2'],
  de: {
    slug: 'freiberufler-steuern',
    nav: 'Freiberufler',
    card: 'Wer nach § 18 EStG freiberuflich ist, was der Status bringt und wann er kippt.',
    title: 'Freiberufler Steuern 2026: Status, Gewerbesteuer, Abfärbung',
    description: 'Freiberufler Steuern 2026: Katalogberufe nach § 18 EStG, keine Gewerbesteuer, Vergleich mit dem Gewerbe nach dem Hebesatz und das Risiko der Abfärbung.',
    h1: 'Freiberufler Steuern: was der Status nach § 18 EStG ändert',
    intro: 'Freiberufler Steuern unterscheiden sich in einem Punkt vom Gewerbe: Es fällt keine Gewerbesteuer an. Einkommensteuer und Umsatzsteuer bleiben gleich. Entscheidend ist also, ob Ihre Tätigkeit wirklich unter § 18 EStG fällt.',
    resume: (H) => {
      const { frei, g60 } = vergleich(H);
      return `Freiberufler sind Selbstständige mit einer Tätigkeit aus § 18 EStG: Katalogberufe wie Ärzte, Krankengymnasten (Physiotherapeuten), Rechtsanwälte, Steuerberater, Architekten, Ingenieure, Journalisten oder Übersetzer, dazu wissenschaftliche, künstlerische, schriftstellerische, unterrichtende und erzieherische Arbeit sowie Berufe, die einem Katalogberuf ähnlich sind. Sie zahlen keine Gewerbesteuer, melden kein Gewerbe an, gehören keiner IHK an und dürfen ihren Gewinn immer per Einnahmenüberschussrechnung ermitteln, egal wie hoch Umsatz und Gewinn sind. Die Einkommensteuer folgt demselben Tarif wie beim Gewerbe. Bei ${H.eur(GEWINNE[1])} Gewinn kostet der Status als Gewerbe bei einem Hebesatz von ${H.pct(HEBESAETZE[3] / 1e2, 0)} rund ${H.eur(g60.summe - frei[1].summe)} mehr im Jahr, weil die Anrechnung nach § 35 EStG die Gewerbesteuer nur bis zum Vierfachen des Messbetrags ausgleicht. Bei niedrigen Hebesätzen ist der Unterschied fast null. Gefährlich ist eine gewerbliche Nebentätigkeit: In einer Personengesellschaft kann sie die gesamten Einkünfte gewerblich machen. Wer zu einem Grenzberuf gehört, erfährt die Einordnung erst durch das Finanzamt.`;
    },
    faqs: (H) => [
      { q: 'Bin ich als Softwareentwickler Freiberufler?', a: 'Das hängt von der Arbeit ab. Wer Software ingenieurmäßig plant, entwickelt und testet und dafür Kenntnisse auf dem Niveau eines Informatikstudiums hat, kann einem Ingenieur ähnlich sein. Wer vor allem Systeme betreut, Standardsoftware einrichtet oder Hardware verkauft, gilt meist als gewerblich. Beschreiben Sie Ihre Tätigkeit im Fragebogen genau. Das Finanzamt entscheidet anhand dieser Angaben und kann Nachweise zur Ausbildung verlangen.' },
      { q: 'Was passiert, wenn das Finanzamt mich später als Gewerbe einstuft?', a: 'Dann setzt die Gemeinde Gewerbesteuer fest, auch für zurückliegende offene Jahre. Die Anrechnung auf die Einkommensteuer mildert das. Sie müssen ein Gewerbe anmelden und werden IHK-Mitglied. Eine Buchführungspflicht entsteht erst, wenn Sie die Grenzen des § 141 AO überschreiten und das Finanzamt Sie dazu auffordert. Sie gilt dann ab dem folgenden Wirtschaftsjahr.' },
      { q: 'Darf ich als Freiberufler Angestellte haben?', a: 'Ja. § 18 EStG erlaubt die Mithilfe fachlich vorgebildeter Arbeitskräfte, solange Sie selbst leitend und eigenverantwortlich tätig bleiben. Jeder Auftrag muss Ihren persönlichen Stempel tragen. Wird das Büro so groß, dass Sie die Arbeit nur noch verteilen und nicht mehr selbst prägen, sieht das Finanzamt einen Gewerbebetrieb. Eine feste Zahl an Mitarbeitern nennt das Gesetz nicht.' },
      { q: 'Verliere ich den Status, wenn ich nebenbei Produkte verkaufe?', a: 'Als Einzelunternehmer nicht automatisch. Lassen sich beide Tätigkeiten trennen, gibt es zwei Einkunftsarten: freiberuflich und gewerblich. Führen Sie dann getrennte Aufzeichnungen und am besten getrennte Konten. Nur wenn beide Tätigkeiten untrennbar ineinandergreifen, entscheidet das Gesamtbild. In einer Gesellschaft bürgerlichen Rechts oder Partnerschaft ist das Risiko größer, weil dort die Abfärbung greift.' },
      { q: 'Lohnt sich der Freiberufler-Status bei niedrigem Hebesatz überhaupt?', a: `Rein rechnerisch kaum. Bis zu einem Hebesatz von etwa ${H.pct(H.M.J(2026).gewst.anrechnung_faktor, 0)} wird die Gewerbesteuer fast vollständig auf die Einkommensteuer angerechnet. Es bleiben aber andere Vorteile: keine Gewerbeanmeldung, kein IHK-Beitrag, keine Bilanzpflicht und das Recht auf Ist-Versteuerung bei der Umsatzsteuer, unabhängig vom Umsatz.` },
    ],
    body: (H) => {
      const { frei, rows, g60, w } = vergleich(H);
      const tab = H.table(['Hebesatz', ...GEWINNE.map((g) => `Gewinn ${H.eur(g)}`)], rows, 'Mehrbelastung als Gewerbe gegenüber Freiberuf pro Jahr (ledig, gesetzlich versichert, 2026)', ['l', 'r', 'r', 'r']);
      return `<h2>Wer ist Freiberufler?</h2>
<p>${H.src('estg18', '§ 18 Abs. 1 Nr. 1 EStG')} kennt drei Gruppen. Erstens die Katalogberufe: unter anderem Ärzte, Zahnärzte, Tierärzte, Rechtsanwälte, Notare, Steuerberater, Wirtschaftsprüfer, beratende Volks- und Betriebswirte, Architekten, Ingenieure, Vermessungsingenieure, Journalisten, Bildberichterstatter, Dolmetscher, Übersetzer und Heilpraktiker. Zweitens die Tätigkeiten: wissenschaftlich, künstlerisch, schriftstellerisch, unterrichtend oder erziehend. Hier zählt, was Sie tun, nicht welchen Abschluss Sie haben. Drittens die ähnlichen Berufe: Sie müssen einem Katalogberuf in Ausbildung und Tätigkeit gleichen.</p>
<p>Zwei Bedingungen gelten für alle. Sie arbeiten selbstständig und auf eigene Rechnung. Und Sie bleiben persönlich prägend: Fachlich vorgebildete Mitarbeiter sind erlaubt, wenn Sie leitend und eigenverantwortlich tätig sind.</p>
<h2>Grenzfälle: IT, Beratung, Influencer</h2>
<ul>
<li><strong>IT und Software:</strong> Entwicklung von Software mit ingenieurmäßiger Methodik kann einem Ingenieur ähnlich sein. Administration, Support oder Handel mit Lizenzen sind in der Regel gewerblich.</li>
<li><strong>Berater:</strong> Der Katalog nennt nur beratende Volks- und Betriebswirte. Wer ohne vergleichbare Ausbildung berät, etwa als Coach oder Vertriebsberater, ist häufig Gewerbetreibender.</li>
<li><strong>Influencer und Content Creator:</strong> Einnahmen aus Werbung, Affiliate-Links und Produktplatzierungen sieht die Verwaltung meist als gewerblich. Ein künstlerischer oder publizistischer Anteil reicht oft nicht, wenn die Werbung im Vordergrund steht.</li>
</ul>
<p>In all diesen Fällen trifft das Finanzamt die Entscheidung, und zwar auf Grundlage Ihrer Angaben im Fragebogen zur steuerlichen Erfassung. Beschreiben Sie die Tätigkeit dort konkret. Ein Satz wie „IT-Dienstleistungen“ führt fast immer zu einer gewerblichen Einstufung. In echten Zweifelsfällen lohnt ein Gespräch mit einem Steuerberater, bevor Sie den Bogen abschicken.</p>
<h2>Freiberufler Steuern: was sich gegenüber dem Gewerbe ändert</h2>
<ul>
<li><strong>Keine Gewerbesteuer:</strong> Die Gemeinde erhebt nichts, egal wie hoch der Gewinn ist.</li>
<li><strong>Keine Gewerbeanmeldung, keine IHK:</strong> Sie melden sich nur beim Finanzamt an.</li>
<li><strong>Immer Einnahmenüberschussrechnung:</strong> Die Buchführungspflicht des ${H.src('ao141', '§ 141 AO')} trifft nur gewerbliche Unternehmer ab ${H.eur(H.M.J(2026).buchfuehrung.umsatz)} Umsatz oder ${H.eur(H.M.J(2026).buchfuehrung.gewinn)} Gewinn. Freiberufler bleiben bei der ${H.a('einnahmenueberschussrechnung', 'EÜR')}.</li>
<li><strong>Ist-Versteuerung immer möglich:</strong> Nach ${H.src('ustg20', '§ 20 UStG')} dürfen Freiberufler die Umsatzsteuer erst bei Zahlungseingang abführen, unabhängig von der Umsatzgrenze.</li>
<li><strong>Einkommensteuer identisch:</strong> Derselbe Tarif, dieselben Abzüge, dieselbe Anlage EÜR. In der Steuererklärung nutzen Sie die Anlage S statt der Anlage G.</li>
</ul>
<h2>Rechenbeispiel: Freiberuf oder Gewerbe nach Hebesatz</h2>
<p>Die Gewerbesteuer berechnet sich aus dem Gewinn abzüglich eines Freibetrags von ${H.eur(w.freibetrag)}, multipliziert mit der Messzahl von ${H.pct(w.messzahl, 1)} und dem Hebesatz der Gemeinde (${H.src('gewstg11', '§ 11 GewStG')}). Nach ${H.src('estg35', '§ 35 EStG')} wird das ${H.num(w.anrechnung_faktor, 1)}-Fache des Messbetrags auf die Einkommensteuer angerechnet, höchstens die tatsächlich gezahlte Gewerbesteuer. Die Tabelle zeigt, was ein Gewerbe im Jahr mehr kostet als derselbe Gewinn als Freiberufler.</p>
${tab}
<p>Bei ${H.eur(GEWINNE[1])} Gewinn und einem Hebesatz von ${H.pct(HEBESAETZE[3] / 1e2, 0)} fallen ${H.eur(g60.gewst)} Gewerbesteuer an. Davon werden ${H.eur(g60.gewstAnrechnung)} angerechnet. Als Freiberufler zahlen Sie bei diesem Gewinn insgesamt ${H.eur(frei[1].summe)} an Steuern und Sozialbeiträgen. Bis etwa ${H.pct(w.anrechnung_faktor, 0)} Hebesatz gleicht sich die Gewerbesteuer weitgehend aus. Bei hohen Gewinnen kann das Gewerbe sogar minimal günstiger sein, weil die Anrechnung die Einkommensteuer und damit den Solidaritätszuschlag senkt. Erst darüber wird jeder Prozentpunkt Hebesatz zur echten Mehrbelastung.</p>
<h2>Abfärbung: wenn ein gewerblicher Teil alles färbt</h2>
<p>Viele Freiberufler verkaufen nebenbei etwas: ein Fotograf Drucke, eine Ärztin Nahrungsergänzungsmittel, ein Berater Software-Lizenzen. Als Einzelunternehmer ist das meist beherrschbar. Lassen sich die Tätigkeiten nach der Verkehrsauffassung trennen, werden sie getrennt besteuert: der freiberufliche Teil ohne, der gewerbliche Teil mit Gewerbesteuer.</p>
<p>Anders in der Personengesellschaft. Nach § 15 Abs. 3 Nr. 1 EStG gilt die gesamte Tätigkeit einer Gesellschaft als Gewerbebetrieb, sobald sie auch gewerblich tätig ist. Eine Gemeinschaftspraxis oder Partnerschaft kann so mit allen Honoraren gewerbesteuerpflichtig werden. Im Gesetz steht keine Mindestgrenze. Die Rechtsprechung lässt einen äußerst geringen gewerblichen Anteil unschädlich, aber auf diese Grenze sollte niemand bauen. Der übliche Ausweg ist eine zweite, personengleiche Gesellschaft nur für das gewerbliche Geschäft, mit eigenen Verträgen, Konten und Rechnungen.</p>
<h2>Künstler und Publizisten: Künstlersozialkasse</h2>
<p>Selbstständige Künstler und Publizisten sind über die ${H.a('kuenstlersozialkasse', 'Künstlersozialkasse')} renten-, kranken- und pflegeversichert (${H.src('ksvg', 'KSVG')}). Sie zahlen nur etwa die Hälfte der Beiträge, den Rest tragen der Bund und die Auftraggeber über die Künstlersozialabgabe. Steuerlich ändert die Mitgliedschaft nichts: Die Beiträge sind Vorsorgeaufwendungen in der Einkommensteuererklärung, keine Betriebsausgaben.</p>
<h2>Rentenversicherungspflicht für bestimmte Freiberufler</h2>
<p>Freiberuflich heißt nicht automatisch frei von der gesetzlichen Rente. ${H.src('sgb6_2', '§ 2 SGB VI')} macht unter anderem selbstständige Lehrer und Erzieher ohne versicherungspflichtigen Angestellten, Hebammen und Pflegepersonen pflichtversichert. Betroffen sind also etwa Sprachlehrer, Dozenten, Yogalehrer oder Nachhilfelehrer. Die Beiträge und Befreiungen erklärt die Seite zur ${H.a('rentenversicherung', 'Rentenversicherung für Selbstständige')}. Kammerberufe wie Ärzte, Anwälte oder Architekten sind in der Regel über ihr berufsständisches Versorgungswerk abgesichert.</p>
<h2>So wird der Status festgelegt</h2>
<p>Den Status beantragen Sie nicht. Sie melden die Aufnahme der Tätigkeit beim Finanzamt über den Fragebogen zur steuerlichen Erfassung in ELSTER und ordnen sich dort selbst ein. Das Finanzamt übernimmt diese Einordnung oder weicht ab und teilt das der Gemeinde mit. Stuft es Sie als gewerblich ein, folgt ein Gewerbesteuermessbescheid, gegen den Sie Einspruch einlegen können. Bewahren Sie Unterlagen zu Ausbildung und Arbeitsweise auf. Sie sind bei einer späteren Prüfung der wichtigste Beleg.</p>`;
    },
  },
  en: {
    slug: 'freelancer-taxes-germany',
    nav: 'Liberal professions',
    card: 'Who counts as a Freiberufler under s. 18 EStG, what the status saves and when it is lost.',
    title: 'Freelancer Taxes 2026: Freiberufler Status vs Trade Business',
    description: 'Freelancer taxes 2026: who is a Freiberufler under s. 18 EStG, why no trade tax applies, a cost comparison by municipal multiplier and the contamination risk.',
    h1: 'Freelancer taxes: what Freiberufler status changes',
    intro: 'Freelancer taxes in Germany depend on one label. A <em>Freiberufler</em> (liberal professional under s. 18 EStG) pays income tax and VAT like any self-employed person, but no trade tax (<em>Gewerbesteuer</em>). The question is whether your work really qualifies.',
    resume: (H) => {
      const { frei, g60 } = vergleich(H);
      return `In Germany, a Freiberufler is a self-employed person whose work falls under s. 18 of the Income Tax Act: listed professions such as doctors, lawyers, tax advisers, architects, engineers, journalists and translators, plus scientific, artistic, literary, teaching and educational work, and professions similar to a listed one. Freiberufler pay no trade tax, do not register a trade, are not members of the chamber of commerce and may always use cash-basis accounts (EÜR), however large their turnover. Income tax follows the same schedule as for a trade. With a profit of ${H.eur(GEWINNE[1])} and a municipal multiplier of ${H.pct(HEBESAETZE[3] / 1e2, 0)}, trading status costs about ${H.eur(g60.summe - frei[1].summe)} more a year, because the credit under s. 35 EStG only offsets trade tax up to four times the base amount. With low multipliers the gap is close to zero. The real danger is a commercial side activity: inside a partnership it can turn all income into trade income. For borderline professions, the tax office (Finanzamt) decides.`;
    },
    faqs: (H) => [
      { q: 'Is a software developer a Freiberufler?', a: 'It depends on the work. Developing software with engineering methods, backed by knowledge comparable to a computer science degree, can count as a profession similar to an engineer. System administration, support or reselling licences is usually a trade. Describe your work precisely in the registration questionnaire. The Finanzamt decides on that basis and may ask for proof of your training.' },
      { q: 'What if the tax office reclassifies me as a trade later?', a: 'The municipality then assesses trade tax, including for earlier years that are still open, softened by the credit against income tax. You must register a trade and become a chamber of commerce member. Double-entry bookkeeping only becomes mandatory once you exceed the limits of § 141 AO (Fiscal Code) and the Finanzamt notifies you, starting with the following financial year.' },
      { q: 'Can a Freiberufler employ staff?', a: 'Yes. Section 18 EStG allows help from professionally qualified staff, provided you remain in charge and personally responsible. Each job must still carry your own professional input. If the practice grows to the point where you only hand out work, the Finanzamt sees a commercial business. The law sets no fixed number of employees.' },
      { q: 'Do I lose the status if I also sell products?', a: 'As a sole trader, not automatically. If the two activities can be separated, you have two kinds of income: professional and commercial. Keep separate records and ideally separate bank accounts. Only if they are inseparably linked does the overall picture decide. In a partnership the risk is greater, because the contamination rule then applies to all of its income.' },
      { q: 'Is Freiberufler status worth much where the multiplier is low?', a: `In pure numbers, hardly. Up to a multiplier of about ${H.pct(H.M.J(2026).gewst.anrechnung_faktor, 0)}, trade tax is almost fully credited against income tax. Other advantages remain: no trade registration, no chamber of commerce fee, never any obligation to draw up balance sheets, and the right to account for VAT on a cash basis whatever your turnover.` },
    ],
    body: (H) => {
      const { frei, rows, g60, w } = vergleich(H);
      const tab = H.table(['Multiplier', ...GEWINNE.map((g) => `Profit ${H.eur(g)}`)], rows, 'Extra annual cost as a trade compared with Freiberufler status (single, statutory health insurance, 2026)', ['l', 'r', 'r', 'r']);
      return `<h2>Who is a Freiberufler?</h2>
<p>${H.src('estg18', 'Section 18(1) no. 1 EStG')} covers three groups. First, the listed professions (<em>Katalogberufe</em>): among others doctors, dentists, vets, lawyers, notaries, tax advisers, auditors, consulting economists, architects, engineers, surveyors, journalists, photojournalists, interpreters, translators and non-medical practitioners. Second, activities: scientific, artistic, literary, teaching or educational work. Here what you do matters, not your degree. Third, similar professions: they must match a listed profession in both training and work.</p>
<p>Two conditions apply to all of them. You work independently and for your own account. And your personal input shapes the work: qualified staff are allowed as long as you lead and take responsibility.</p>
<h2>Borderline cases: IT, consulting, influencers</h2>
<ul>
<li><strong>IT and software:</strong> software development using engineering methods may count as similar to an engineer. Administration, support and licence sales are normally a trade.</li>
<li><strong>Consultants:</strong> the list only names consulting economists. Coaches or sales consultants without comparable training are often classed as a trade.</li>
<li><strong>Influencers and content creators:</strong> income from advertising, affiliate links and product placement is usually treated as commercial. An artistic or journalistic element is often not enough when advertising dominates.</li>
</ul>
<p>In each of these cases the Finanzamt decides, based on what you write in the tax registration questionnaire (<em>Fragebogen zur steuerlichen Erfassung</em>). Be specific there. A vague entry such as “IT services” almost always leads to trade classification. In a genuinely unclear case, talk to a tax adviser (<em>Steuerberater</em>) before you submit.</p>
<h2>Freelancer taxes: what changes compared with a trade</h2>
<ul>
<li><strong>No trade tax:</strong> the municipality levies nothing, however high the profit.</li>
<li><strong>No trade registration, no chamber membership:</strong> you only register with the Finanzamt.</li>
<li><strong>Always cash-basis accounts:</strong> the bookkeeping obligation in ${H.src('ao141', 's. 141 Fiscal Code')} only hits traders above ${H.eur(H.M.J(2026).buchfuehrung.umsatz)} turnover or ${H.eur(H.M.J(2026).buchfuehrung.gewinn)} profit. Freiberufler stay with the ${H.a('einnahmenueberschussrechnung', 'EÜR')}.</li>
<li><strong>Cash accounting for VAT always available:</strong> under ${H.src('ustg20', 's. 20 VAT Act')}, Freiberufler may pay VAT only when the client pays, whatever their turnover.</li>
<li><strong>Same income tax:</strong> same schedule, same deductions, same Anlage EÜR. On the return you use Anlage S instead of Anlage G.</li>
</ul>
<h2>Worked example: profession or trade, by multiplier</h2>
<p>Trade tax is profit minus an allowance of ${H.eur(w.freibetrag)}, times the base rate of ${H.pct(w.messzahl, 1)}, times the municipal multiplier (<em>Hebesatz</em>, ${H.src('gewstg11', 's. 11 Trade Tax Act')}). Under ${H.src('estg35', 's. 35 EStG')}, ${H.num(w.anrechnung_faktor, 1)} times the base amount is credited against income tax, capped at the trade tax actually paid. The table shows how much more a trade costs each year than the same profit earned as a Freiberufler.</p>
${tab}
<p>With ${H.eur(GEWINNE[1])} profit and a multiplier of ${H.pct(HEBESAETZE[3] / 1e2, 0)}, trade tax comes to ${H.eur(g60.gewst)}, of which ${H.eur(g60.gewstAnrechnung)} is credited. As a Freiberufler you would pay ${H.eur(frei[1].summe)} in tax and social contributions in total on that profit. Up to a multiplier of about ${H.pct(w.anrechnung_faktor, 0)} trade tax largely cancels out. At high profits a trade can even be marginally cheaper, because the credit lowers income tax and with it the solidarity surcharge. Above that level, every extra point of multiplier is a real cost.</p>
<h2>Contamination: when a commercial sideline taints everything</h2>
<p>Many professionals sell something on the side: a photographer sells prints, a doctor sells supplements, a consultant resells software. As a sole trader this is usually manageable. If the activities can be separated in practice, they are taxed separately: the professional part without trade tax, the commercial part with it.</p>
<p>Partnerships are different. Under s. 15(3) no. 1 EStG, the whole activity of a partnership counts as a trade as soon as part of it is commercial (<em>Abfärbung</em>). A joint practice can thus become liable to trade tax on all its fees. The statute contains no minimum threshold. Case law tolerates a very small commercial share, but nobody should plan around that. The usual fix is a second partnership with the same partners, used only for the commercial business, with its own contracts, accounts and invoices.</p>
<h2>Artists and writers: the artists’ social insurance</h2>
<p>Self-employed artists and journalists are covered for pension, health and long-term care through the ${H.a('kuenstlersozialkasse', 'Künstlersozialkasse (KSK)')} under the ${H.src('ksvg', 'KSVG')}. They pay roughly half the contributions. The federal government and clients cover the rest through the artists’ social levy. For tax purposes nothing changes: the contributions are personal insurance expenses on your income tax return, not business expenses.</p>
<h2>Compulsory pension insurance for some professions</h2>
<p>Being a Freiberufler does not exempt you from the state pension. ${H.src('sgb6_2', 'Section 2 Social Code VI')} makes, among others, self-employed teachers and educators without an insured employee, midwives and carers compulsorily insured. That includes language teachers, lecturers, yoga teachers and tutors. Contributions and exemptions are explained on the page on ${H.a('rentenversicherung', 'pension insurance for the self-employed')}. Chamber professions such as doctors, lawyers or architects are usually covered by their professional pension scheme (<em>Versorgungswerk</em>).</p>
<h2>How the status is set</h2>
<p>You do not apply for the status. You notify the Finanzamt that you have started work, through the registration questionnaire in ELSTER, and classify yourself there. The Finanzamt accepts that or disagrees and informs the municipality. If it classes you as a trade, a trade tax assessment notice follows, which you can appeal. Keep records of your training and working methods: in a later audit they are your main evidence.</p>`;
    },
  },
});
