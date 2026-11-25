import { defineGuide, type Helpers } from '../lib/guide-types';

// Beispiel: Monatshonorar bei einem Hauptkunden (Annahme der Seite).
const HONORAR = 6_000;

function beispiel(H: Helpers) {
  return { drei: H.M.nachforderung(HONORAR, 3), vier: H.M.nachforderung(HONORAR, 4) };
}

export default defineGuide({
  id: 'scheinselbststaendigkeit',
  group: 'sozial',
  order: 30,
  mini: 'status',
  related: ['rentenversicherung', 'freiberufler', 'kuenstlersozialkasse', 'home'],
  sources: ['sgb4_7', 'sgb4_7a', 'sgb4_25', 'sgb6_2'],
  de: {
    slug: 'scheinselbststaendigkeit',
    nav: 'Nur ein Kunde? (Scheinselbstständigkeit)',
    card: 'Woran die Rentenversicherung eine verdeckte Anstellung erkennt und was sie kostet.',
    title: 'Scheinselbstständigkeit 2026: Kriterien, Statusfeststellung',
    description: 'Scheinselbstständigkeit 2026: Kriterien nach § 7 SGB IV, Statusfeststellung nach § 7a, rückwirkende Beiträge für Auftraggeber und wie Sie das Risiko senken.',
    h1: 'Scheinselbstständigkeit: Kriterien, Verfahren und Folgen',
    intro: 'Scheinselbstständigkeit liegt vor, wenn jemand auf dem Papier selbstständig ist, tatsächlich aber wie ein Angestellter arbeitet. Für den Auftraggeber kann das teure Nachzahlungen auslösen, für Sie den Verlust Ihres Status.',
    resume: (H) => {
      const { vier } = beispiel(H);
      return `Scheinselbstständigkeit bedeutet: Ein Vertrag heißt freie Mitarbeit, die Arbeit ist aber eine Beschäftigung im Sinne von § 7 SGB IV. Die wichtigsten Anhaltspunkte sind Weisungen zu Zeit, Ort und Art der Arbeit und die Eingliederung in die Organisation des Auftraggebers. Dazu kommen Indizien wie ein einziger Kunde, Bezahlung nach Stunden ohne unternehmerisches Risiko, fehlende eigene Mitarbeiter und kein eigener Marktauftritt. Entscheidend ist immer das Gesamtbild. Sicherheit gibt das Statusfeststellungsverfahren nach § 7a SGB IV bei der Deutschen Rentenversicherung Bund, das Auftraggeber und Auftragnehmer beantragen können. Stellt die Rentenversicherung eine Beschäftigung fest, schuldet der Auftraggeber den gesamten Sozialversicherungsbeitrag rückwirkend, in der Regel für vier Jahre, bei Vorsatz für dreißig Jahre. Bei einem Honorar von ${H.eur(HONORAR)} im Monat kann das für vier Jahre rund ${H.eur(vier.gesamt)} ausmachen. Den Arbeitnehmeranteil darf er sich nur über die nächsten drei Gehaltszahlungen zurückholen. Davon zu trennen ist die Rentenversicherungspflicht echter Selbstständiger mit nur einem Auftraggeber.`;
    },
    faqs: (H) => [
      { q: 'Wer stellt den Antrag auf Statusfeststellung?', a: 'Beide Seiten können ihn stellen, der Auftraggeber oder Sie als Auftragnehmer, schriftlich oder elektronisch bei der Deutschen Rentenversicherung Bund. Sinnvoll ist ein gemeinsamer Antrag mit Vertrag, Aufgabenbeschreibung und Rechnungen. Ausgeschlossen ist der Antrag, wenn eine Krankenkasse als Einzugsstelle oder ein anderer Träger, etwa bei einer Betriebsprüfung, bereits ein Verfahren zur Versicherungspflicht eingeleitet hat.' },
      { q: 'Warum ist die Frist von einem Monat so wichtig?', a: 'Wird der Antrag innerhalb eines Monats nach Beginn der Tätigkeit gestellt und stellt die Rentenversicherung eine Beschäftigung fest, beginnt die Versicherungspflicht erst mit der Bekanntgabe der Entscheidung. Voraussetzung: Sie stimmen zu und waren in der Zwischenzeit gegen Krankheit und für das Alter vergleichbar abgesichert. So entfällt die rückwirkende Nachforderung für die Zeit bis zur Entscheidung.' },
      { q: 'Muss ich als Scheinselbstständiger Beiträge nachzahlen?', a: 'Kaum. Schuldner des Gesamtbeitrags ist der Auftraggeber. Er darf Ihren Arbeitnehmeranteil nur durch Abzug von den nächsten drei Entgeltzahlungen nachholen, danach nur, wenn ihn kein Verschulden trifft. Ist die Zusammenarbeit beendet, bleibt der Anteil in der Regel bei ihm. Prüfen müssen Sie aber Ihre bisherigen Rechnungen mit Umsatzsteuer, denn als Angestellter waren Sie insoweit kein Unternehmer.' },
      { q: 'Schützt ein gut formulierter Vertrag vor Scheinselbstständigkeit?', a: 'Nur begrenzt. Die Rentenversicherung prüft, wie der Vertrag tatsächlich gelebt wird. Steht im Vertrag freie Zeiteinteilung, Sie nehmen aber an täglichen Teambesprechungen teil, nutzen das Firmenlaptop und tragen sich in den Urlaubsplan ein, zählt die Praxis. Ein Vertrag hilft, wenn er zur gelebten Wirklichkeit passt und diese Wirklichkeit unternehmerisch ist.' },
      { q: 'Was bedeutet die aufschiebende Wirkung bei einem Widerspruch?', a: 'Legen Sie oder Ihr Auftraggeber gegen eine Statusentscheidung Widerspruch ein oder klagen, müssen die Beiträge bis zur endgültigen Entscheidung noch nicht gezahlt werden. Das steht ausdrücklich in § 7a SGB IV. Die Pflicht entfällt dadurch aber nicht. Verliert man am Ende, werden die Beiträge für den gesamten Zeitraum fällig.' },
      { q: 'Gibt es eine Feststellung schon vor Beginn des Auftrags?', a: `Ja. Auf Antrag entscheidet die Rentenversicherung bereits vor Aufnahme der Tätigkeit, auf Grundlage der Verträge und der geplanten Durchführung. Ändert sich die Durchführung im ersten Monat, ist das sofort mitzuteilen. Diese Prognoseentscheidung und die Gutachten für gleichartige Aufträge sind nach heutigem Gesetz bis zum ${H.date('2027-06-30')} befristet.` },
    ],
    body: (H) => {
      const { drei, vier } = beispiel(H);
      return `<h2>Scheinselbstständigkeit: die Kriterien</h2>
<p>${H.src('sgb4_7', '§ 7 Abs. 1 SGB IV')} definiert Beschäftigung als nichtselbstständige Arbeit, insbesondere in einem Arbeitsverhältnis. Anhaltspunkte sind eine Tätigkeit nach Weisungen und die Eingliederung in die Arbeitsorganisation des Weisungsgebers. Was der Vertrag sagt, ist zweitrangig. Geprüft wird, wie die Zusammenarbeit im Alltag aussieht. In der Praxis achten die Prüfer auf diese Indizien:</p>
<ul>
<li>Der Auftraggeber bestimmt, wann, wo und wie Sie arbeiten.</li>
<li>Sie sind in sein Team eingebunden, mit Firmen-E-Mail, Dienstplan oder Urlaubsabsprache.</li>
<li>Sie arbeiten im Wesentlichen nur für diesen einen Kunden.</li>
<li>Sie werden nach Stunden bezahlt und tragen kein Risiko für das Ergebnis.</li>
<li>Sie haben keine eigenen Mitarbeiter, keine eigenen Betriebsmittel und keine eigene Werbung.</li>
<li>Angestellte des Kunden erledigen dieselbe Arbeit.</li>
</ul>
<p>Kein Kriterium entscheidet allein. Ein Webentwickler mit einem einzigen Kunden kann selbstständig sein, wenn er Termine und Methoden selbst bestimmt, mit eigenem Gerät arbeitet und pro Projekt abrechnet. Eine Pflegekraft mit fünf Auftraggebern kann trotzdem beschäftigt sein, wenn sie in jeder Einrichtung wie das Stammpersonal eingeplant wird. Der Rechner oben zählt die Indizien. Er ersetzt keine Prüfung.</p>
<h2>Das Statusfeststellungsverfahren nach § 7a SGB IV</h2>
<p>Wer Klarheit will, beantragt bei der Deutschen Rentenversicherung Bund eine Statusfeststellung (${H.src('sgb4_7a', '§ 7a SGB IV')}). Beteiligte sind Auftraggeber und Auftragnehmer. Beide können den Antrag stellen, schriftlich oder elektronisch. Die Rentenversicherung entscheidet nach einer Gesamtwürdigung aller Umstände, ob eine Beschäftigung oder eine selbstständige Tätigkeit vorliegt. Sie fordert dafür Unterlagen an und setzt eine Frist. Andere Versicherungsträger sind an das Ergebnis gebunden.</p>
<h3>Wann der Antrag am meisten bringt</h3>
<ul>
<li><strong>Vor Beginn des Auftrags:</strong> Die Rentenversicherung kann schon vor Aufnahme der Tätigkeit entscheiden. Ändert sich im ersten Monat etwas an der Durchführung, müssen Sie das melden.</li>
<li><strong>Innerhalb eines Monats nach Beginn:</strong> Stellt die Rentenversicherung eine Beschäftigung fest, beginnt die Versicherungspflicht erst mit der Bekanntgabe der Entscheidung. Voraussetzung ist Ihre Zustimmung und eine Absicherung gegen Krankheit und für das Alter, die den gesetzlichen Leistungen der Art nach entspricht, für die Zeit bis zur Entscheidung.</li>
<li><strong>Später:</strong> Der Antrag bleibt möglich, schützt aber nicht mehr vor Nachforderungen für die Vergangenheit. Er ist ausgeschlossen, wenn eine Einzugsstelle oder ein Prüfdienst bereits ein Verfahren eingeleitet hat.</li>
</ul>
<p>Widerspruch und Klage gegen die Entscheidung haben aufschiebende Wirkung. Entscheidet die Behörde nicht, ist eine Untätigkeitsklage nach drei Monaten möglich. Für Auftraggeber mit vielen gleichartigen Verträgen gibt es eine gutachterliche Äußerung zu einem Mustervertrag. Diese Gruppenbeurteilung und die Entscheidung vor Beginn der Tätigkeit sind nach dem Gesetz bis zum ${H.date('2027-06-30')} befristet.</p>
<h2>Folgen für den Auftraggeber</h2>
<p>Stellt die Rentenversicherung eine Beschäftigung fest, ist der Auftraggeber rückwirkend Arbeitgeber. Er schuldet den Gesamtsozialversicherungsbeitrag, also Arbeitgeber- und Arbeitnehmeranteil zur Renten-, Kranken-, Pflege- und Arbeitslosenversicherung. Die Ansprüche verjähren nach ${H.src('sgb4_25', '§ 25 SGB IV')} vier Jahre nach Ablauf des Kalenderjahres, in dem sie fällig wurden. Bei vorsätzlich vorenthaltenen Beiträgen sind es dreißig Jahre. Säumniszuschläge kommen hinzu. Den Arbeitnehmeranteil darf der Auftraggeber nur über die nächsten drei Gehaltsabrechnungen einbehalten. Den Rest trägt er selbst.</p>
<p>Das Honorar wird dabei als Bruttoentgelt behandelt, bis zu den Beitragsbemessungsgrenzen von ${H.eur(H.M.J(2026).bbg_rv_monat)} (Rente, Arbeitslosen) und ${H.eur(H.M.J(2026).bbg_kv_monat, 2)} (Kranken, Pflege) im Monat 2026. Bei ${H.eur(HONORAR)} im Monat ergibt das nach unserem Rechner rund ${H.eur(drei.jahrBetrag)} pro Jahr. Für drei Jahre sind das ${H.eur(drei.gesamt)}, für vier Jahre ${H.eur(vier.gesamt)}, ohne Säumniszuschläge und Umlagen. Mit dem zweiten Rechner können Sie Ihr eigenes Honorar einsetzen.</p>
<!--mini:nachforderung-->
<p>Dazu kommen steuerliche Folgen: Der Auftraggeber haftet für nicht einbehaltene Lohnsteuer. Wer Beiträge bewusst vorenthält, riskiert zudem ein Strafverfahren nach § 266a StGB.</p>
<h2>Folgen für den Auftragnehmer</h2>
<p>Für Sie ist die Feststellung finanziell meist weniger hart. Sie erwerben Rentenansprüche aus den nachgezahlten Beiträgen und können arbeitsrechtliche Ansprüche geltend machen, etwa Urlaub oder Entgeltfortzahlung. Schwieriger ist die Umsatzsteuer: Wer als Angestellter Rechnungen mit Umsatzsteuer gestellt hat, war insoweit kein Unternehmer. Ob Sie die ausgewiesene Steuer trotzdem schulden und ob Ihr Kunde die Vorsteuer behält, klären Sie mit einem Steuerberater. Läuft die Zusammenarbeit weiter, wird aus dem Auftrag ein Arbeitsverhältnis mit Lohnabrechnung.</p>
<h2>Nicht verwechseln: Rentenpflicht mit einem Auftraggeber</h2>
<p>Auch wer echt selbstständig ist, kann rentenversicherungspflichtig sein. ${H.src('sgb6_2', '§ 2 Satz 1 Nr. 9 SGB VI')} erfasst Selbstständige, die auf Dauer und im Wesentlichen nur für einen Auftraggeber tätig sind und keinen versicherungspflichtigen Arbeitnehmer beschäftigen. Man spricht von arbeitnehmerähnlichen Selbstständigen. Der Unterschied ist gewaltig: Bei Scheinselbstständigkeit zahlt der Auftraggeber alles. Bei der Rentenpflicht nach § 2 SGB VI zahlen Sie den vollen Beitrag allein, und nur zur Rentenversicherung. Gründer können sich davon für drei Jahre befreien lassen. Einzelheiten stehen auf der Seite zur ${H.a('rentenversicherung', 'Rentenversicherung für Selbstständige')}.</p>
<h2>So senken Sie das Risiko</h2>
<ol>
<li>Arbeiten Sie für mehrere Kunden und dokumentieren Sie das, auch mit Angeboten an Dritte.</li>
<li>Vereinbaren Sie Ergebnisse und Festpreise statt Stundenkontingente ohne Ziel.</li>
<li>Nutzen Sie eigene Hardware, eigene E-Mail-Adresse und eigene Software-Lizenzen.</li>
<li>Bestimmen Sie Arbeitszeit und Arbeitsort selbst und nehmen Sie nicht an internen Dienstplänen teil.</li>
<li>Treten Sie am Markt auf: Website, Profil, Visitenkarte, eigene Rechnungen mit Nummernkreis.</li>
<li>Bei einem langen Einsatz für einen Hauptkunden: Statusfeststellung im ersten Monat beantragen.</li>
</ol>
<p>Künstler und Publizisten mit wenigen Auftraggebern sollten zusätzlich prüfen, ob sie über die ${H.a('kuenstlersozialkasse', 'Künstlersozialkasse')} versichert sind. Und wer als ${H.a('freiberufler', 'Freiberufler')} arbeitet, ist damit noch nicht vor einer Beschäftigung geschützt: Steuerlicher Status und sozialversicherungsrechtlicher Status werden getrennt beurteilt.</p>`;
    },
  },
  en: {
    slug: 'false-self-employment',
    nav: 'False self-employment',
    card: 'How the pension insurance spots hidden employment and what it costs a client.',
    title: 'False Self-Employment 2026: Criteria, Status Ruling, Risks',
    description: 'False self-employment (Scheinselbstständigkeit) 2026: tests under s. 7 SGB IV, status ruling procedure, back contributions for clients and how to cut the risk.',
    h1: 'False self-employment: tests, status ruling and consequences',
    intro: 'False self-employment (<em>Scheinselbstständigkeit</em>) means you are freelance on paper but work like an employee in practice. For your client it can trigger large back payments of social contributions, for you the loss of your freelance status.',
    resume: (H) => {
      const { vier } = beispiel(H);
      return `False self-employment means a contract is called freelance work, but the work is in fact employment within the meaning of s. 7 of Social Code IV. The key indicators are instructions about when, where and how you work, and integration into the client’s organisation. Further signs include having only one client, hourly pay with no business risk, no staff of your own and no market presence. The overall picture always decides. Certainty comes from the status ruling procedure under s. 7a Social Code IV at the federal pension insurance (Deutsche Rentenversicherung Bund), which either the client or the contractor can request. If employment is found, the client owes the full social security contribution retroactively, normally for four years and for thirty years if deliberate. With fees of ${H.eur(HONORAR)} a month, four years can add up to about ${H.eur(vier.gesamt)}. The employee share can only be recovered from the next three payslips. This is separate from the compulsory pension cover of genuinely self-employed people who work for one client.`;
    },
    faqs: (H) => [
      { q: 'Who files the status ruling application?', a: 'Either party can: the client or you as the contractor, in writing or electronically, at the Deutsche Rentenversicherung Bund. A joint application with the contract, task description and invoices works best. It is not possible once a health insurer acting as collection agency, or another insurance body during an audit, has already started proceedings on compulsory insurance.' },
      { q: 'Why does the one-month window matter so much?', a: 'If you apply within one month of starting the work and employment is found, compulsory insurance only starts when the decision is announced. You must agree to this and must have had cover against illness and for old age, comparable in kind to the statutory schemes, for the period until the decision. That removes the back payment for the time before the ruling.' },
      { q: 'Do I have to pay back contributions myself?', a: 'Hardly ever. The client owes the total contribution. It may only recover your employee share by deducting it from your next three salary payments, later only if it was not at fault. If the engagement has ended, the share usually stays with the client. You should, however, review past invoices that charged VAT, because as an employee you were not acting as a business for that work.' },
      { q: 'Does a well-drafted contract protect against false self-employment?', a: 'Only to a point. The pension insurance looks at how the contract is lived. If it promises free scheduling but you attend daily stand-ups, use a company laptop and appear on the holiday rota, practice wins. A contract helps when it matches what actually happens and what actually happens looks like running a business.' },
      { q: 'What does suspensive effect of an appeal mean?', a: 'If you or your client object to a status decision or take it to court, the contributions do not have to be paid until the matter is final. Section 7a of Social Code IV says so explicitly. The obligation itself does not disappear. If the appeal fails, contributions for the whole period become due.' },
      { q: 'Can I get a ruling before the engagement starts?', a: `Yes. On request the pension insurance decides before the work begins, based on the contracts and the planned way of working. Any change in how the work is done during the first month must be reported at once. This advance ruling and the expert opinions for identical engagements are, under current law, limited until ${H.date('2027-06-30')}.` },
    ],
    body: (H) => {
      const { drei, vier } = beispiel(H);
      return `<h2>False self-employment: the tests</h2>
<p>${H.src('sgb4_7', 'Section 7(1) Social Code IV')} defines employment (<em>Beschäftigung</em>) as non-independent work, in particular under an employment contract. Indicators are working under instructions and being integrated into the work organisation of the person giving them. The wording of the contract comes second. What counts is how the cooperation looks day to day. In practice, examiners look for these signs:</p>
<ul>
<li>The client decides when, where and how you work.</li>
<li>You are part of their team, with a company email address, shift plan or holiday approval.</li>
<li>You essentially work for this one client only.</li>
<li>You are paid by the hour and carry no risk for the result.</li>
<li>You have no staff, no equipment of your own and no marketing.</li>
<li>The client’s employees do the same work.</li>
</ul>
<p>No single sign decides. A web developer with one client can be self-employed if they set their own schedule and methods, use their own equipment and bill per project. A nurse with five clients can still be employed if each care home plans her shifts like those of its own staff. The checker above counts the indicators. It does not replace a ruling.</p>
<h2>The status ruling under s. 7a Social Code IV</h2>
<p>For certainty, apply to the Deutsche Rentenversicherung Bund for a status ruling (<em>Statusfeststellungsverfahren</em>, ${H.src('sgb4_7a', 's. 7a Social Code IV')}). Both client and contractor are parties and either may apply, in writing or electronically. The pension insurance weighs all the circumstances and decides whether the work is employment or self-employment. It asks for documents and sets a deadline. Other insurance bodies are bound by its decision.</p>
<h3>When applying helps most</h3>
<ul>
<li><strong>Before the engagement starts:</strong> the ruling can be made before the work begins. Changes in how the work is carried out during the first month must be reported.</li>
<li><strong>Within one month of starting:</strong> if employment is found, compulsory insurance only begins when the decision is announced. You must consent and must have had cover for illness and old age, comparable in kind to the statutory benefits, for the period until the decision.</li>
<li><strong>Later:</strong> you can still apply, but it no longer shields you from back payments. It is ruled out once a collection agency or an audit team has started proceedings.</li>
</ul>
<p>An objection or court action against the decision has suspensive effect. If the authority does not decide, you may sue for inaction after three months. Clients with many identical contracts can ask for an expert opinion on a standard contract. This group assessment and the advance ruling are, by statute, limited until ${H.date('2027-06-30')}.</p>
<h2>Consequences for the client</h2>
<p>If employment is found, the client becomes an employer retroactively. It owes the total social security contribution: employer and employee shares for pension, health, long-term care and unemployment insurance. Under ${H.src('sgb4_25', 's. 25 Social Code IV')} claims lapse four years after the end of the calendar year in which they fell due, or thirty years for contributions withheld deliberately. Late-payment surcharges come on top. The employee share can only be deducted from the next three payslips. The client bears the rest.</p>
<p>The fee is treated as gross pay, up to the contribution ceilings of ${H.eur(H.M.J(2026).bbg_rv_monat)} (pension, unemployment) and ${H.eur(H.M.J(2026).bbg_kv_monat, 2)} (health, care) a month in 2026. At ${H.eur(HONORAR)} a month, our calculator gives about ${H.eur(drei.jahrBetrag)} a year: ${H.eur(drei.gesamt)} for three years and ${H.eur(vier.gesamt)} for four, without surcharges and levies. Use the second calculator with your own fee.</p>
<!--mini:nachforderung-->
<p>Tax consequences follow too: the client is liable for wage tax it failed to withhold. Anyone who deliberately withholds contributions also risks criminal proceedings under s. 266a of the Criminal Code.</p>
<h2>Consequences for the contractor</h2>
<p>Financially, a ruling is usually less harsh for you. You gain pension rights from the contributions paid and may claim employee rights such as paid holiday or sick pay. VAT is the tricky part: if you charged VAT while in fact employed, you were not acting as a business for that work. Whether you still owe the VAT shown and whether your client keeps its input VAT is something to settle with a tax adviser. If the engagement continues, it becomes an employment relationship with a payroll.</p>
<h2>Not the same thing: pension duty with one client</h2>
<p>Even genuinely self-employed people can be compulsorily insured. ${H.src('sgb6_2', 'Section 2 sentence 1 no. 9 Social Code VI')} covers self-employed people who work permanently and essentially for only one client and employ no insured staff, often called employee-like self-employed (<em>arbeitnehmerähnliche Selbstständige</em>). The difference is huge: with false self-employment the client pays everything. Under s. 2 Social Code VI you pay the full contribution yourself, and only for the pension. New businesses can apply for a three-year exemption. Details are on the page on ${H.a('rentenversicherung', 'pension insurance for the self-employed')}.</p>
<h2>How to reduce the risk</h2>
<ol>
<li>Work for several clients and keep evidence, including quotes to other companies.</li>
<li>Agree deliverables and fixed prices rather than open-ended hourly budgets.</li>
<li>Use your own hardware, email address and software licences.</li>
<li>Set your own hours and place of work and stay out of internal rotas.</li>
<li>Be visible on the market: website, profile, business cards, numbered invoices of your own.</li>
<li>For a long engagement with one main client, apply for a status ruling within the first month.</li>
</ol>
<p>Artists and writers with few clients should also check whether they belong in the ${H.a('kuenstlersozialkasse', 'artists’ social insurance (KSK)')}. And working as a ${H.a('freiberufler', 'Freiberufler')} does not protect you from employment status: tax status and social security status are assessed separately.</p>`;
    },
  },
});
