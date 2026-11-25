import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Annahmen des Rechenbeispiels (Designerin, zweites Jahr, Regelbesteuerung, Dauerfristverlängerung, Quartalszahlerin).
const NETTO = 62_000, AUSGABEN = 14_500, AFA = 1_200, PRIVAT = 1_080, UST_VORJAHR = 2_100;
function beispiel(H: Helpers) {
  const s = H.M.J(2026).ust.regel;
  const ust = Math.round(NETTO * s), vst = Math.round(AUSGABEN * s);
  const zahllast = ust - vst;
  const gezahlt = Math.round((zahllast * 3) / 4) + UST_VORJAHR;
  const gewinn = H.M.euer({ einnahmen: NETTO + ust, ausgaben: AUSGABEN + vst, afa: AFA, privatanteile: PRIVAT, ustGezahlt: gezahlt });
  return { ust, vst, zahllast, gezahlt, gewinn, ohneUst: NETTO - AUSGABEN - AFA + PRIVAT, est: H.M.est(gewinn) };
}

export default defineGuide({
  id: 'einnahmenueberschussrechnung',
  group: 'steuern',
  order: 10,
  mini: 'euer',
  related: ['steuererklaerung', 'afa-tabelle', 'gwg', 'fahrtenbuch', 'ist-versteuerung', 'home'],
  sources: ['estg4', 'ao141', 'estg6', 'estg7', 'elster'],
  de: {
    slug: 'einnahmenueberschussrechnung',
    nav: 'Gewinn ermitteln (EÜR)',
    card: 'Wer die EÜR nutzen darf, was wann zählt und ein durchgerechnetes Jahresbeispiel mit Umsatzsteuer.',
    title: 'Einnahmenüberschussrechnung 2026: Regeln und Beispiel',
    description: 'Einnahmenüberschussrechnung 2026: wer sie machen darf, Zufluss und 10-Tage-Regel, Anlage EÜR, AfA, Privatanteile, Umsatzsteuer und ein Beispiel mit Zahlen.',
    h1: 'Einnahmenüberschussrechnung (EÜR): so ermitteln Selbstständige ihren Gewinn',
    intro: 'Die Einnahmenüberschussrechnung ist die einfache Gewinnermittlung für Freiberufler und kleine Gewerbetreibende: Einnahmen minus Ausgaben, gezählt nach dem Tag der Zahlung. Hier steht, was dabei zählt und was nicht.',
    resume: (H) => {
      const b = H.M.J(2026).buchfuehrung;
      return `Die Einnahmenüberschussrechnung (EÜR) nach § 4 Abs. 3 EStG ermittelt den Gewinn als Überschuss der Betriebseinnahmen über die Betriebsausgaben. Freiberufler dürfen sie immer nutzen, Gewerbetreibende so lange, wie sie nicht nach § 141 AO buchführungspflichtig sind, also bis zu einem Umsatz von ${H.eur(b.umsatz)} und einem Gewinn von ${H.eur(b.gewinn)} im Jahr und solange sie nicht als Kaufmann bilanzieren müssen. Maßgeblich ist der Tag des Geldflusses (§ 11 EStG): Einnahmen zählen im Jahr des Eingangs, Ausgaben im Jahr der Zahlung. Regelmäßig wiederkehrende Zahlungen rund um den Jahreswechsel gehören nach der 10-Tage-Regel in das Jahr, zu dem sie wirtschaftlich gehören. Anschaffungen über der GWG-Grenze von ${H.eur(H.M.J(2026).gwg.sofort_bis)} netto werden über die Nutzungsdauer abgeschrieben. Vereinnahmte Umsatzsteuer ist Einnahme, gezahlte Vorsteuer und Zahlungen an das Finanzamt sind Ausgaben. Private Nutzung betrieblicher Dinge erhöht den Gewinn. Das Ergebnis geht mit der Anlage EÜR elektronisch über ELSTER an das Finanzamt.`;
    },
    faqs: (H) => {
      const b = H.M.J(2026).buchfuehrung;
      return [
        { q: 'Muss ich als Gewerbetreibender auf Bilanz umstellen, sobald ich die Grenze einmal überschreite?', a: `Nicht von selbst. Liegt Ihr Umsatz über ${H.eur(b.umsatz)} oder Ihr Gewinn über ${H.eur(b.gewinn)}, teilt Ihnen das Finanzamt die Buchführungspflicht nach § 141 AO mit. Bilanzieren müssen Sie dann ab dem Wirtschaftsjahr, das auf diese Mitteilung folgt. Bis dahin bleibt die EÜR zulässig. Wer im Handelsregister eingetragen ist, sollte zusätzlich die handelsrechtlichen Pflichten prüfen lassen.` },
        { q: 'Zählt eine im Dezember gestellte Rechnung, die der Kunde im Januar bezahlt, schon im alten Jahr?', a: 'Nein. In der EÜR kommt es auf den Zahlungseingang an, nicht auf das Rechnungsdatum. Geht das Geld im Januar ein, ist es eine Einnahme des neuen Jahres. Die 10-Tage-Regel hilft hier nicht, denn eine einzelne Projektrechnung ist keine regelmäßig wiederkehrende Einnahme. Das gilt in beide Richtungen und lässt sich zur Glättung des Gewinns bewusst nutzen.' },
        { q: 'Ist ein Kredit für den Betrieb eine Einnahme und die Tilgung eine Ausgabe?', a: 'Nein. Die Auszahlung eines Darlehens ist keine Betriebseinnahme, die Tilgung keine Betriebsausgabe, denn beides verändert Ihr Vermögen nicht. Abziehbar sind nur die Zinsen und Gebühren, sobald Sie sie zahlen. Was Sie mit dem Kredit kaufen, folgt seinen eigenen Regeln: ein Laptop als GWG sofort, ein Auto über die AfA.' },
        { q: 'Wie gehe ich in der EÜR mit Kleinunternehmer-Rechnungen ohne Umsatzsteuer um?', a: 'Als Kleinunternehmer erfassen Sie Ihre Einnahmen so, wie sie eingehen, ohne Umsatzsteuer. Bei Ausgaben zählt der Bruttobetrag als Kosten, weil Sie keine Vorsteuer abziehen dürfen. Die Grenzen für geringwertige Wirtschaftsgüter prüfen Sie trotzdem am Nettobetrag. In der Anlage EÜR bleiben die Zeilen für Umsatzsteuer und Vorsteuer dann leer.' },
        { q: 'Was passiert, wenn ich Belege für die EÜR nicht mehr finde?', a: 'Ausgaben ohne Beleg erkennt das Finanzamt nur an, wenn Sie sie anders glaubhaft machen, etwa über Kontoauszug und Vertrag. Bei kleinen Barbeträgen schätzt es manchmal. Ein verlorener Beleg kostet also schnell den Abzug. Fordern Sie eine Rechnungskopie beim Lieferanten an und notieren Sie bei Kleinbeträgen ersatzweise Datum, Betrag, Zweck und Empfänger.' },
      ];
    },
    body: (H) => {
      const J = H.M.J(2026); const b = J.buchfuehrung; const g = J.gwg; const e = beispiel(H);
      return `<h2>Wer die Einnahmenüberschussrechnung machen darf</h2>
<p>Das Gesetz erlaubt die EÜR allen, die nicht zur Buchführung verpflichtet sind und auch nicht freiwillig Bücher führen (${H.src('estg4')}). In der Praxis heißt das:</p>
<ul>
<li><strong>Freiberufler</strong> nach § 18 EStG, also etwa Ärztinnen, Übersetzer, Journalistinnen, Ingenieure oder Lehrende, dürfen die EÜR immer nutzen. Eine steuerliche Bilanzpflicht trifft sie nie, ganz gleich wie hoch Umsatz und Gewinn sind. Mehr dazu auf der Seite ${H.a('freiberufler', 'Freiberufler und Steuern')}.</li>
<li><strong>Gewerbetreibende</strong> dürfen sie nutzen, solange das Finanzamt keine Buchführungspflicht nach ${H.src('ao141', '§ 141 AO')} festgestellt hat. Die Grenzen liegen bei ${H.eur(b.umsatz)} Umsatz und ${H.eur(b.gewinn)} Gewinn im Wirtschaftsjahr. Wird eine davon überschritten, kommt eine Mitteilung, und erst ab dem folgenden Wirtschaftsjahr ist zu bilanzieren.</li>
<li><strong>Eingetragene Kaufleute</strong> sind schon nach Handelsrecht buchführungspflichtig, soweit keine Befreiung für kleine Einzelkaufleute greift. Das klären Sie vor dem ersten Jahresabschluss.</li>
</ul>
<p>Wer freiwillig bilanziert, verliert die EÜR für dieses Jahr. Ein Wechsel der Methode ist möglich, löst aber Übergangskorrekturen aus und sollte nicht ohne Not erfolgen.</p>

<h2>Zufluss und Abfluss: der Tag der Zahlung entscheidet</h2>
<p>Die EÜR ist eine Kassenrechnung. Nach § 11 EStG sind Einnahmen in dem Kalenderjahr bezogen, in dem sie Ihnen zufließen, und Ausgaben in dem Jahr abzusetzen, in dem Sie sie leisten. Das Rechnungsdatum und der Zeitpunkt der Leistung spielen keine Rolle. Eine Überweisung zählt, sobald sie Ihrem Konto gutgeschrieben ist. Ihre eigene Zahlung zählt, wenn das Geld Ihr Konto verlässt.</p>
<h3>Die 10-Tage-Regel um den Jahreswechsel</h3>
<p>Für regelmäßig wiederkehrende Einnahmen und Ausgaben macht § 11 eine Ausnahme: Werden sie kurze Zeit vor Beginn oder nach Ende des Jahres gezahlt, zu dem sie wirtschaftlich gehören, zählen sie in diesem Jahr. Die Rechtsprechung versteht unter kurzer Zeit zehn Tage. Fälligkeit und Zahlung müssen beide in diesem Zeitraum vom 22.12. bis 10.01. liegen. Typische Fälle sind Büromiete, Versicherungsbeiträge, Leasingraten und Umsatzsteuer-Vorauszahlungen.</p>
<ul>
<li>Die Januarmiete wird am 28.12. abgebucht und ist am 01.01. fällig: Sie gehört in das neue Jahr.</li>
<li>Die Dezembermiete wird erst am 05.01. bezahlt und war am 01.12. fällig: Sie zählt im neuen Jahr, weil die Fälligkeit außerhalb der zehn Tage lag.</li>
<li>Die Umsatzsteuer für den Dezember oder das vierte Quartal, fällig am 10.01. und bis dahin gezahlt, gehört in das alte Jahr. Mit Dauerfristverlängerung ist sie erst im Februar fällig und zählt deshalb im neuen Jahr.</li>
</ul>

<h2>Anlage EÜR über ELSTER</h2>
<p>Das Ergebnis übermitteln Sie auf dem amtlichen Vordruck Anlage EÜR, und zwar elektronisch über ${H.src('elster', 'Mein ELSTER')} oder eine Software mit ELSTER-Schnittstelle. Eine formlose Gewinnermittlung auf Papier genügt nicht. Die Anlage EÜR gehört zur ${H.a('steuererklaerung', 'Steuererklärung für Selbstständige')} und wird mit ihr abgegeben. Zusammen mit ihr füllen Sie die Anlage S (freiberuflich) oder G (gewerblich), in die der Gewinn übertragen wird. Wer abnutzbares Anlagevermögen hat, legt die Anlage AVEÜR bei, das Verzeichnis der Anschaffungen und ihrer Abschreibung.</p>

<h2>Was Einnahme ist und was Ausgabe</h2>
<h3>Betriebseinnahmen</h3>
<p>Dazu gehören alle Honorare und Verkaufserlöse, die vereinnahmte Umsatzsteuer, Erstattungen des Finanzamts aus der Umsatzsteuer, der Erlös aus dem Verkauf von Betriebsvermögen und Sachentnahmen wie die private Nutzung des Firmenwagens. Auch Zuschüsse für den Betrieb sind in der Regel Einnahmen.</p>
<h3>Betriebsausgaben</h3>
<p>Abziehbar ist, was durch den Betrieb veranlasst ist (§ 4 Abs. 4 EStG): Miete, Software-Abos, Fortbildung, Fachliteratur, Fahrtkosten, Telefon, Beiträge zu betrieblichen Versicherungen, Steuerberatung für den Betrieb, gezahlte Vorsteuer und die Umsatzsteuer, die Sie an das Finanzamt überweisen. Einige Ausgaben sind gesetzlich gedeckelt. Bewirtungen von Geschäftspartnern zählen zu 70 Prozent, Geschenke nur, wenn sie je Empfänger und Jahr 50 Euro nicht übersteigen, Bußgelder gar nicht.</p>
<h3>Was keine Einnahme oder Ausgabe ist</h3>
<ul>
<li>Darlehen: Auszahlung und Tilgung bleiben außen vor, nur die Zinsen sind Ausgaben.</li>
<li>Durchlaufende Posten, also Beträge, die Sie im Namen und für Rechnung eines anderen vereinnahmen und weiterleiten, etwa verauslagte Gerichtsgebühren.</li>
<li>Ihre eigene Einkommensteuer und die Beiträge zu Ihrer privaten Kranken- und Rentenversicherung. Diese wirken erst in der Einkommensteuererklärung als Sonderausgaben.</li>
</ul>

<h2>Was nicht sofort abziehbar ist: AfA und GWG</h2>
<p>Das Kassenprinzip hat eine große Ausnahme. Wirtschaftsgüter, die Sie länger als ein Jahr nutzen, wirken nicht im Jahr der Zahlung voll, sondern über die Abschreibung (${H.src('estg7', '§ 7 EStG')}). Die Nutzungsdauer entnehmen Sie der ${H.a('afa-tabelle', 'AfA-Tabelle')}, im Jahr der Anschaffung zählt die AfA monatsgenau. Für Computer und Software dürfen Sie eine Nutzungsdauer von einem Jahr ansetzen.</p>
<p>Kleinere Anschaffungen sind leichter. Bis ${H.eur(g.sofort_bis)} netto dürfen Sie ein selbständig nutzbares, bewegliches Wirtschaftsgut als ${H.a('gwg', 'geringwertiges Wirtschaftsgut')} sofort abziehen. Über ${H.eur(g.verzeichnis_ab)} netto muss es in ein Verzeichnis. Alternativ gibt es den Sammelposten für Güter über ${H.eur(g.pool_von)} bis ${H.eur(g.pool_bis)}, der über ${g.pool_jahre} Jahre aufgelöst wird. Grundstücke und andere nicht abnutzbare Anlagegüter werden erst beim Verkauf oder bei der Entnahme Ausgabe.</p>
<p>Planen Sie eine größere Anschaffung, kann ein ${H.a('iab', 'Investitionsabzugsbetrag')} einen Teil des Abzugs in das Jahr davor ziehen.</p>

<h2>Privatentnahmen und Privatanteile</h2>
<p>Zwei Dinge werden oft verwechselt. Die <strong>Privatentnahme von Geld</strong>, also das, wovon Sie leben, ist für den Gewinn ohne Bedeutung. In der EÜR gibt es kein Gehalt für sich selbst. Die <strong>private Nutzung betrieblicher Dinge</strong> erhöht dagegen den Gewinn: Fährt der betriebliche Wagen auch privat, setzen Sie den privaten Anteil nach der 1-%-Regel oder dem ${H.a('fahrtenbuch', 'Fahrtenbuch')} als Einnahme an. Beim Handy oder Internetanschluss ziehen Sie entweder nur den betrieblichen Anteil ab oder setzen die Kosten voll an und erfassen den Privatanteil als Einnahme. Beides führt zum gleichen Gewinn.</p>

<h2>Umsatzsteuer in der EÜR</h2>
<p>Wer Umsatzsteuer berechnet, behandelt sie in der EÜR wie jeden anderen Geldfluss. Die vereinnahmte Umsatzsteuer ist Einnahme, die gezahlte Vorsteuer ist Ausgabe, die Überweisung an das Finanzamt ist Ausgabe und eine Erstattung ist Einnahme. Über die Jahre gleicht sich das aus. Innerhalb eines Jahres entstehen aber Verschiebungen, weil die Zahlung für das letzte Quartal oft erst im Folgejahr fließt. Wer die Umsatzsteuer nach vereinnahmten Entgelten zahlt, hat mit der ${H.a('ist-versteuerung', 'Ist-Versteuerung')} denselben Takt wie in der EÜR. Kleinunternehmer erfassen alles brutto und haben keine Umsatzsteuerzeilen.</p>

<h2>Ein vollständiges Beispiel mit Zahlen</h2>
<p>Eine Designerin im zweiten Jahr berechnet ${H.pct(J.ust.regel, 0)} Umsatzsteuer, gibt die Voranmeldung vierteljährlich ab und hat Dauerfristverlängerung. Im Jahr gehen ${H.eur(NETTO)} Honorare netto ein, sie zahlt ${H.eur(AUSGABEN)} Ausgaben netto. Ein Schreibtisch und ein Bürostuhl werden mit ${H.eur(AFA)} abgeschrieben. Der Privatanteil von Auto und Telefon beträgt ${H.eur(PRIVAT)}. An das Finanzamt überweist sie die Umsatzsteuer der ersten drei Quartale und im Februar die Restzahlung für das letzte Quartal des Vorjahres von ${H.eur(UST_VORJAHR)}.</p>
${H.table(['Position', 'Betrag'], [
  ['Honorare netto (eingegangen)', H.eur(NETTO)],
  ['plus vereinnahmte Umsatzsteuer', H.eur(e.ust)],
  ['minus Ausgaben netto', H.eur(AUSGABEN)],
  ['minus gezahlte Vorsteuer', H.eur(e.vst)],
  ['minus an das Finanzamt gezahlte Umsatzsteuer', H.eur(e.gezahlt)],
  ['minus AfA', H.eur(AFA)],
  ['plus Privatanteile', H.eur(PRIVAT)],
  ['<strong>Gewinn laut Anlage EÜR</strong>', `<strong>${H.eur(e.gewinn)}</strong>`],
], 'Einnahmenüberschussrechnung einer Designerin, Werte gerechnet', ['l', 'r'])}
<p>Ohne die Umsatzsteuerströme läge der Gewinn bei ${H.eur(e.ohneUst)}. Die Differenz entsteht nur durch den Zeitpunkt: Die Zahllast des Jahres beträgt ${H.eur(e.zahllast)}, das letzte Viertel davon zahlt die Designerin erst im Folgejahr und mindert dann den dortigen Gewinn. Auf ${H.eur(e.gewinn)} fiele nach dem Grundtarif grob ${H.eur(e.est)} Einkommensteuer an, vor Abzug von Vorsorgeaufwendungen und Sonderausgaben. Eigene Werte rechnen Sie im Rechner oben durch.</p>

<h2>Aufbewahrung der Belege</h2>
<p>Die EÜR verlangt keine doppelte Buchführung, wohl aber geordnete Aufzeichnungen und Belege. Nach § 147 AO bewahren Sie Buchungsbelege wie Rechnungen und Quittungen acht Jahre auf, Aufzeichnungen und die Gewinnermittlung selbst zehn Jahre, empfangene und gesendete Geschäftsbriefe sechs Jahre. Die Frist beginnt mit dem Ende des Jahres, in dem der Beleg entstanden ist. Digital empfangene Rechnungen bewahren Sie in der empfangenen Form auf, ein Ausdruck allein genügt nicht. Ein eigenes Geschäftskonto ist nicht vorgeschrieben, erleichtert die Trennung von privat und betrieblich aber erheblich.</p>`;
    },
  },
  en: {
    slug: 'cash-basis-accounts-euer',
    nav: 'Cash-basis accounts (EÜR)',
    card: 'Who may use the EÜR, when income and costs count, and a full-year worked example including VAT.',
    title: 'Cash-Basis Accounts (EÜR) 2026: Rules and Worked Example',
    description: 'Cash-basis accounts (EÜR) in Germany 2026: who may use them, the 10-day rule, Anlage EÜR on ELSTER, depreciation, private use, VAT and a worked example.',
    h1: 'Cash-basis accounts (EÜR): how the self-employed work out their profit',
    intro: 'Cash-basis accounts, the German <em>Einnahmenüberschussrechnung</em> or EÜR, are the simple profit calculation for freelancers and small traders: money in minus money out, counted on the day it moves.',
    resume: (H) => {
      const b = H.M.J(2026).buchfuehrung;
      return `German cash-basis accounts (Einnahmenüberschussrechnung, EÜR) under s. 4(3) EStG measure profit as business receipts minus business expenses. Liberal professionals (Freiberufler) may always use them. Traders may use them as long as the tax office has not imposed bookkeeping under § 141 of the Fiscal Code (AO), which happens above ${H.eur(b.umsatz)} turnover or ${H.eur(b.gewinn)} profit a year, and as long as commercial law does not require a balance sheet. What counts is the date the money moves (s. 11 EStG): income in the year it arrives, costs in the year you pay. Recurring payments around New Year fall into the year they belong to under the 10-day rule. Purchases above the low-value threshold of ${H.eur(H.M.J(2026).gwg.sofort_bis)} net are written off over their useful life. VAT collected is income, input VAT and payments to the tax office are expenses. Private use of business assets adds to profit. The result is filed electronically on the Anlage EÜR form through ELSTER.`;
    },
    faqs: (H) => {
      const b = H.M.J(2026).buchfuehrung;
      return [
        { q: 'Do I have to switch to a balance sheet the moment my trade crosses the limit?', a: `No. If turnover exceeds ${H.eur(b.umsatz)} or profit exceeds ${H.eur(b.gewinn)}, the tax office notifies you of the bookkeeping duty under § 141 of the Fiscal Code (AO). You must then prepare balance sheets from the financial year after that notice. Until then cash-basis accounts remain allowed. If you are entered in the commercial register, have the separate commercial-law duties checked as well.` },
        { q: 'An invoice sent in December is paid in January. Which year does it belong to?', a: 'The new year. Cash-basis accounts follow the date the money reaches you, not the invoice date. The 10-day rule does not help here because a one-off project invoice is not a regularly recurring receipt. The same logic works for expenses, and many freelancers use it deliberately to smooth their profit between two years.' },
        { q: 'Is a business loan income, and are the repayments expenses?', a: 'Neither. Receiving a loan is not business income and repaying the principal is not a business expense, because your net worth does not change. Only interest and bank charges are deductible, in the year you pay them. What you buy with the money follows its own rules: a laptop as a low-value asset at once, a car through depreciation.' },
        { q: 'How do I treat small-business invoices without VAT in the EÜR?', a: 'Under the small-business exemption you record receipts exactly as they arrive, with no VAT. Expenses count gross, because you cannot reclaim input VAT. You still test the low-value asset thresholds on the net price. In the Anlage EÜR the lines for VAT collected and input VAT simply stay empty.' },
        { q: 'What happens if I cannot find a receipt?', a: 'The tax office accepts an expense without a receipt only if you can prove it another way, for example with a bank statement and the contract. For small cash amounts it sometimes estimates. A lost receipt can easily cost the deduction, so ask the supplier for a copy and, for small items, note date, amount, purpose and payee yourself.' },
      ];
    },
    body: (H) => {
      const J = H.M.J(2026); const b = J.buchfuehrung; const g = J.gwg; const e = beispiel(H);
      return `<h2>Who may use cash-basis accounts</h2>
<p>The law allows the EÜR for anyone who is not obliged to keep books and does not do so voluntarily (${H.src('estg4')}). In practice:</p>
<ul>
<li><strong>Liberal professionals</strong> under s. 18 EStG, such as doctors, translators, journalists, engineers or teachers, may always use it. They are never required to draw up a tax balance sheet, however high their turnover. See ${H.a('freiberufler', 'freelancer taxes')} for who counts.</li>
<li><strong>Traders</strong> (Gewerbetreibende) may use it until the tax office imposes bookkeeping under ${H.src('ao141', '§ 141 of the Fiscal Code (AO)')}. The limits are ${H.eur(b.umsatz)} turnover and ${H.eur(b.gewinn)} profit per financial year. Crossing one triggers a notice, and the duty starts with the following financial year.</li>
<li><strong>Registered merchants</strong> (eingetragene Kaufleute) may already owe books under commercial law unless the exemption for small sole merchants applies. Settle this before your first year-end.</li>
</ul>
<p>Choosing to prepare a balance sheet voluntarily rules out the EÜR for that year. Switching methods is possible but triggers transition adjustments, so do it only for a good reason.</p>

<h2>The cash principle: the payment date decides</h2>
<p>Cash-basis accounts follow the money. Under s. 11 EStG income belongs to the calendar year in which you receive it, and expenses to the year in which you pay them. Neither the invoice date nor the date of the work matters. A bank transfer counts when it is credited to your account, your own payment when it leaves it.</p>
<h3>The 10-day rule at New Year</h3>
<p>Section 11 makes one exception for regularly recurring receipts and payments. If they are paid a short time before or after the end of the year they economically belong to, they count in that year. The courts read "a short time" as ten days. Both the due date and the payment must fall between 22 December and 10 January. Typical cases are office rent, insurance premiums, leasing instalments and VAT prepayments.</p>
<ul>
<li>January rent debited on 28 December and due on 1 January belongs to the new year.</li>
<li>December rent due on 1 December but paid on 5 January counts in the new year, because the due date was outside the window.</li>
<li>VAT for December or the fourth quarter, due on 10 January and paid by then, belongs to the old year. With a permanent filing extension (Dauerfristverlängerung) it is due in February and therefore counts in the new year.</li>
</ul>

<h2>Filing the Anlage EÜR through ELSTER</h2>
<p>The result goes on the official Anlage EÜR form, filed electronically through ${H.src('elster', 'ELSTER')} or software with an ELSTER connection. An informal profit statement on paper is not enough. The form is part of your ${H.a('steuererklaerung', 'tax return as a self-employed person')} and goes in with it, together with Anlage S (freelance) or Anlage G (trade), which takes over the profit figure. If you own depreciable assets, the Anlage AVEÜR lists them and their depreciation.</p>

<h2>What counts as receipts and expenses</h2>
<h3>Business receipts</h3>
<p>All fees and sales, the VAT you collect, VAT refunds from the tax office, the proceeds from selling business assets, and the value of private use, for example of a company car. Grants for the business are usually income too.</p>
<h3>Business expenses</h3>
<p>Anything caused by the business is deductible (s. 4(4) EStG): rent, software subscriptions, training, professional literature, travel, phone, business insurance, tax advice for the business, input VAT you pay and the VAT you transfer to the tax office. Some items are capped by law. Business meals count at 70 percent, gifts only if they stay within 50 euros per recipient and year, and fines not at all.</p>
<h3>What is neither</h3>
<ul>
<li>Loans: the payout and the repayments are ignored, only interest is an expense.</li>
<li>Pass-through items (durchlaufende Posten), money you collect and pay on in someone else's name, such as court fees you advance for a client.</li>
<li>Your own income tax and your private health and pension contributions. These work later in the income tax return as special expenses.</li>
</ul>

<h2>What you cannot deduct at once: depreciation and low-value assets</h2>
<p>The cash principle has one big exception. Assets you use for more than a year are not deducted when you pay for them but spread through depreciation (AfA, ${H.src('estg7', 's. 7 EStG')}). The useful life comes from the ${H.a('afa-tabelle', 'official depreciation table')}, and in the year of purchase depreciation runs by the month. Computers and software may be given a useful life of one year.</p>
<p>Smaller purchases are easier. Up to ${H.eur(g.sofort_bis)} net, a movable asset that can be used on its own is a ${H.a('gwg', 'low-value asset (GWG)')} and is deducted at once. Above ${H.eur(g.verzeichnis_ab)} net it goes into a register. Instead you may pool items between ${H.eur(g.pool_von)} and ${H.eur(g.pool_bis)} and write the pool off over ${g.pool_jahre} years. Land and other non-depreciable assets become an expense only when you sell or withdraw them.</p>
<p>If a larger purchase is coming, an ${H.a('iab', 'investment deduction under s. 7g')} can pull part of the write-off into the year before.</p>

<h2>Private drawings and private use</h2>
<p>Two things are often confused. <strong>Taking money out</strong> to live on has no effect on profit. There is no salary for yourself in cash-basis accounts. <strong>Private use of business assets</strong>, by contrast, raises profit. If the business car is also used privately, you add the private share as income using the 1 percent rule or a ${H.a('fahrtenbuch', 'logbook')}. For a phone or internet line you either deduct only the business share or deduct everything and add back the private share as income. Both give the same profit.</p>

<h2>VAT inside the EÜR</h2>
<p>If you charge VAT, cash-basis accounts treat it like any other cash flow. VAT collected is income, input VAT paid is an expense, your transfer to the tax office is an expense and a refund is income. Over the years this nets out. Within one year it shifts, because the payment for the last quarter often falls into the next year. If you pay VAT on receipts under ${H.a('ist-versteuerung', 'cash accounting for VAT')}, both systems run on the same rhythm. Small businesses under the exemption record everything gross and have no VAT lines.</p>

<h2>A complete worked example</h2>
<p>A designer in her second year charges ${H.pct(J.ust.regel, 0)} VAT, files quarterly VAT returns and has the permanent extension. During the year she receives ${H.eur(NETTO)} net fees and pays ${H.eur(AUSGABEN)} net expenses. A desk and an office chair are depreciated at ${H.eur(AFA)}. The private share of car and phone is ${H.eur(PRIVAT)}. She transfers the VAT for the first three quarters and, in February, the balance of ${H.eur(UST_VORJAHR)} for the last quarter of the previous year.</p>
${H.table(['Item', 'Amount'], [
  ['Net fees received', H.eur(NETTO)],
  ['plus VAT collected', H.eur(e.ust)],
  ['minus net expenses', H.eur(AUSGABEN)],
  ['minus input VAT paid', H.eur(e.vst)],
  ['minus VAT paid to the tax office', H.eur(e.gezahlt)],
  ['minus depreciation', H.eur(AFA)],
  ['plus private use', H.eur(PRIVAT)],
  ['<strong>Profit on the Anlage EÜR</strong>', `<strong>${H.eur(e.gewinn)}</strong>`],
], 'Cash-basis accounts of a designer, computed values', ['l', 'r'])}
<p>Without the VAT flows the profit would be ${H.eur(e.ohneUst)}. The gap is pure timing: the year's VAT liability is ${H.eur(e.zahllast)}, and she pays the last quarter of it next year, where it reduces that year's profit. On ${H.eur(e.gewinn)} the basic income tax scale gives roughly ${H.eur(e.est)}, before pension, health and other deductions. Try your own figures in the calculator above.</p>

<h2>Keeping your records</h2>
<p>The EÜR needs no double-entry bookkeeping, but it does need orderly records and receipts. Under § 147 of the Fiscal Code (AO) you keep vouchers such as invoices and receipts for eight years, the records and profit statement itself for ten years, and business letters received and sent for six years. The period starts at the end of the year the document was created. Invoices received electronically must be kept in the form received, a printout alone is not enough. A separate business bank account is not required, but it makes the split between private and business far easier.</p>`;
    },
  },
});
