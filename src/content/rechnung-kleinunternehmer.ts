import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Beispielrechnung (Annahmen, keine Gesetzeswerte).
const POS1 = 1_200, POS2_STK = 2, POS2_PREIS = 90;
const SUMME = POS1 + POS2_STK * POS2_PREIS;
const FALSCH = 1_000; // Rechnung mit irrtümlich ausgewiesener Steuer (netto)

const kb = (H: Helpers) => H.eur(H.M.J(2026).kleinbetrag);
const satz = (H: Helpers) => H.M.J(2026).ust.regel;

export default defineGuide({
  id: 'rechnung-kleinunternehmer',
  group: 'ust',
  order: 20,
  mini: 'rechnung',
  related: ['kleinunternehmerregelung', 'umsatzsteuer-id', 'vorsteuerabzug', 'home'],
  sources: ['ustdv34a', 'ustdv33', 'ustg19', 'ustg14'],
  de: {
    slug: 'rechnung-kleinunternehmer',
    nav: 'Rechnung Kleinunternehmer',
    card: 'Pflichtangaben nach § 34a UStDV, Kleinbetragsrechnung, Musterrechnung und typische Fehler.',
    title: 'Rechnung als Kleinunternehmer 2026: Pflichtangaben, Muster',
    description: 'Rechnung als Kleinunternehmer 2026: Pflichtangaben nach § 34a UStDV, Hinweis auf § 19 UStG, Kleinbetragsrechnung, Muster, falscher Steuerausweis, Aufbewahrung.',
    h1: 'Rechnung als Kleinunternehmer: Pflichtangaben und Muster',
    intro: 'Eine Rechnung als Kleinunternehmer kommt mit weniger Angaben aus als eine normale Rechnung, aber ein Hinweis darf nie fehlen. Hier finden Sie die Liste nach § 34a UStDV, ein Muster und die häufigsten Fehler.',
    resume: (H) => `<p>Seit 2025 regelt § 34a UStDV, was auf der Rechnung eines Kleinunternehmers stehen muss: vollständiger Name und Anschrift von Ihnen und Ihrem Kunden, Ihre Steuernummer oder Umsatzsteuer-Identifikationsnummer, das Ausstellungsdatum, Menge und Art der Lieferung oder Umfang und Art der Leistung, das Entgelt in einer Summe und ein Hinweis, dass die Steuerbefreiung für Kleinunternehmer nach § 19 UStG gilt. Eine fortlaufende Rechnungsnummer und das Leistungsdatum verlangt die Vorschrift nicht, beides ist für Ihre Buchhaltung trotzdem sinnvoll. Bei Beträgen bis ${kb(H)} genügt eine Kleinbetragsrechnung nach § 33 UStDV ohne Kundendaten und ohne Steuernummer. Weisen Sie als Kleinunternehmer Umsatzsteuer aus, schulden Sie diese nach § 14c Abs. 2 UStG dem Finanzamt, obwohl Sie befreit sind. Rechnungen bewahren Sie acht Jahre auf. Eine englische Rechnung an ausländische Kunden ist zulässig, der Hinweis auf die Befreiung gehört auch dorthin.</p>`,
    body: (H) => {
      const falschUst = H.M.ustErspart(FALSCH, satz(H));
      return `<h2>Pflichtangaben der Rechnung als Kleinunternehmer nach § 34a UStDV</h2>
<p>Für Kleinunternehmer gilt nicht die lange Liste aus § 14 Abs. 4 UStG, sondern eine eigene, kürzere Vorschrift (${H.src('ustdv34a', '§ 34a UStDV')}). Die Rechnung muss enthalten:</p>
<ol>
<li>den vollständigen Namen und die vollständige Anschrift von Ihnen und von Ihrem Kunden,</li>
<li>Ihre Steuernummer vom Finanzamt oder Ihre Umsatzsteuer-Identifikationsnummer vom Bundeszentralamt für Steuern (oder eine Kleinunternehmer-Identifikationsnummer, die nur im EU-weiten Kleinunternehmerverfahren vergeben wird),</li>
<li>das Ausstellungsdatum,</li>
<li>Menge und handelsübliche Bezeichnung der gelieferten Gegenstände oder Umfang und Art der Leistung,</li>
<li>das Entgelt in einer Summe mit dem Hinweis, dass die Steuerbefreiung für Kleinunternehmer nach § 19 UStG gilt,</li>
<li>bei einer Gutschrift, die Ihr Kunde für Sie ausstellt, das Wort „Gutschrift“.</li>
</ol>
<p>Zwei Angaben fehlen in dieser Liste, die viele erwarten: die fortlaufende Rechnungsnummer und der Zeitpunkt der Leistung. Sie sind für Kleinunternehmer keine Pflicht. Eine eindeutige Nummer hilft aber, Zahlungen zuzuordnen und Ihre ${H.a('einnahmenueberschussrechnung', 'Einnahmenüberschussrechnung')} sauber zu führen. Das Leistungsdatum zeigt, in welches Jahr der Umsatz gehört. Beides kostet nichts, also schreiben Sie es dazu.</p>
<h3>Der Hinweis auf die Befreiung</h3>
<p>Ein bestimmter Wortlaut ist nicht vorgeschrieben. Klar und üblich sind Formulierungen wie „Steuerbefreiung nach § 19 UStG (Kleinunternehmerregelung)“ oder „Gemäß § 19 UStG wird keine Umsatzsteuer berechnet“. Wichtig ist, dass der Kunde erkennt: Der Betrag enthält keine Umsatzsteuer, und das hat einen gesetzlichen Grund.</p>
<h2>Kleinbetragsrechnung bis ${kb(H)}</h2>
<p>Liegt der Gesamtbetrag nicht über ${kb(H)}, reicht eine Kleinbetragsrechnung (${H.src('ustdv33', '§ 33 UStDV')}). § 34a UStDV lässt diese Erleichterung ausdrücklich bestehen. Dann genügen:</p>
<ul>
<li>Name und Anschrift von Ihnen als Aussteller,</li>
<li>Ausstellungsdatum,</li>
<li>Menge und Art der Ware oder Umfang und Art der Leistung,</li>
<li>Endbetrag und der Hinweis auf die Steuerbefreiung.</li>
</ul>
<p>Name und Anschrift des Kunden und Ihre Steuernummer dürfen fehlen. Typische Fälle sind Quittungen auf dem Markt, ein Nachhilfetermin oder ein kleiner Verkauf im Onlineshop.</p>
<h2>Muster einer Rechnung als Kleinunternehmer</h2>
<p>So kann eine vollständige Rechnung einer selbstständigen Grafikerin aussehen. Die Pflichtangaben sind alle enthalten, Rechnungsnummer und Leistungszeitraum kommen freiwillig dazu.</p>
${H.table(['Feld', 'Inhalt'], [
  ['Aussteller', 'Maria Beispiel, Grafikdesign, Lindenweg 4, Leipzig'],
  ['Kunde', 'Bäckerei Korn GmbH, Hauptstraße 12, Halle (Saale)'],
  ['Steuernummer', 'Ihre Steuernummer laut Finanzamt'],
  ['Rechnungsdatum', H.date('2026-11-20')],
  ['Rechnungsnummer (freiwillig)', 'RE-2026-17'],
  ['Leistungszeitraum (freiwillig)', 'Oktober 2026'],
  ['Leistung 1', `Entwicklung Logo und Wortmarke, pauschal: ${H.eur(POS1)}`],
  ['Leistung 2', `${POS2_STK} Korrekturschleifen zu je ${H.eur(POS2_PREIS)}: ${H.eur(POS2_STK * POS2_PREIS)}`],
  ['Gesamtbetrag', H.eur(SUMME)],
  ['Hinweis', 'Steuerbefreiung nach § 19 UStG (Kleinunternehmerregelung)'],
], 'Musterrechnung, alle Beträge ohne Umsatzsteuer', ['l', 'l'])}
<p>Bankverbindung und Zahlungsziel gehören nicht zu den Pflichtangaben, sind aber praktisch. Den Rechner oben nutzen Sie, um zu prüfen, ob für einen Betrag die Kleinbetragsrechnung reicht.</p>
<h2>Häufige Fehler und ihre Folgen</h2>
<h3>Umsatzsteuer ausgewiesen, obwohl Sie befreit sind</h3>
<p>Das ist der teuerste Fehler. Wer Umsatzsteuer gesondert ausweist, ohne dazu berechtigt zu sein, schuldet den ausgewiesenen Betrag (§ 14c Abs. 2 UStG). Beispiel: Sie schreiben ${H.eur(FALSCH)} zuzüglich ${H.pct(satz(H), 0)} Umsatzsteuer, also ${H.eur(falschUst, 2)}. Diese Summe müssen Sie an das Finanzamt abführen, auch wenn Sie Kleinunternehmer sind. Berichtigen können Sie erst, wenn keine Gefahr mehr für das Steueraufkommen besteht: Ihr Kunde hat die Vorsteuer nicht gezogen oder an das Finanzamt zurückgezahlt. Die Berichtigung beantragen Sie schriftlich beim Finanzamt, sie wirkt erst mit dessen Zustimmung.</p>
<p>Vorsicht auch bei Rechnungsvorlagen aus Software oder Shopsystemen, die automatisch eine Steuerzeile einfügen. Prüfen Sie vor der ersten Rechnung, dass dort keine Umsatzsteuer erscheint.</p>
<h3>Hinweis fehlt</h3>
<p>Ohne den Hinweis auf § 19 UStG ist die Rechnung unvollständig. Ihr Kunde kann nicht erkennen, warum keine Steuer berechnet ist, und wird oft eine neue Rechnung verlangen. Die Angabe „0 % USt“ ersetzt den Hinweis nicht, denn sie nennt keinen Grund.</p>
<h3>Weitere Stolperstellen</h3>
<ul>
<li>Kundendaten fehlen bei Beträgen über ${kb(H)}.</li>
<li>Steuernummer fehlt. Bei Neugründern, die noch auf die Nummer warten, ist das eine häufige Lücke: Schreiben Sie die Rechnung erst, wenn sie da ist, oder ergänzen Sie sie später.</li>
<li>Die Leistung ist zu vage beschrieben, etwa nur „Beratung“. Besser: Gegenstand, Umfang und Zeitraum.</li>
<li>Sie haben die ${H.a('kleinunternehmerregelung', 'Umsatzgrenzen')} überschritten und stellen weiter Rechnungen mit dem Hinweis aus. Ab dem Umsatz, der die Grenze überschreitet, brauchen Sie eine Rechnung mit Steuerausweis.</li>
</ul>
<p>Zur E-Rechnung nur so viel: Im Geschäft mit anderen Unternehmen müssen Sie seit 2025 elektronische Rechnungen empfangen können, die Pflicht zum Versenden folgt erst in späteren Jahren. Für Kleinunternehmer erlaubt § 34a UStDV ausdrücklich, ihre Rechnungen weiterhin als sonstige Rechnung zu übermitteln, etwa als PDF oder auf Papier.</p>
<h2>Rechnung auf Englisch an Kunden im Ausland</h2>
<p>Das Gesetz schreibt keine Rechnungssprache vor. Eine englische Rechnung an einen Kunden in London oder Wien ist zulässig. Das Finanzamt kann bei fremdsprachigen Unterlagen eine Übersetzung verlangen. Halten Sie die Pflichtangaben auch auf Englisch vollständig und nennen Sie den Hinweis zweisprachig, zum Beispiel „Steuerbefreiung nach § 19 UStG / VAT exempt under s. 19 German VAT Act (small business)“.</p>
<p>Bei Leistungen an Unternehmen in anderen EU-Staaten liegt der Leistungsort oft beim Kunden. Dann schuldet in der Regel er die Steuer in seinem Land. Wie Sie das auf der Rechnung kennzeichnen und ob Sie dafür eine ${H.a('umsatzsteuer-id', 'Umsatzsteuer-Identifikationsnummer')} brauchen, klären Sie bei regelmäßigen Auslandsumsätzen einmal mit einem Steuerberater.</p>
<h2>Aufbewahrung</h2>
<p>Sie bewahren eine Kopie jeder ausgestellten Rechnung und jede erhaltene Rechnung acht Jahre auf (§ 14b UStG). Die Frist beginnt mit dem Ende des Kalenderjahres, in dem die Rechnung ausgestellt wurde. Eine Rechnung vom ${H.date('2026-11-20')} dürfen Sie also nach Ablauf des Jahres 2034 vernichten. Elektronische Rechnungen bewahren Sie elektronisch auf, ein Ausdruck allein genügt nicht. Ein Ordner pro Jahr, sortiert nach Rechnungsnummer, macht jede Prüfung kurz.</p>`;
    },
    faqs: (H) => [
      { q: 'Muss die Rechnung eines Kleinunternehmers eine Rechnungsnummer haben?', a: 'Nach § 34a UStDV nicht. Die Vorschrift nennt Namen und Anschriften, Steuernummer oder USt-IdNr, Ausstellungsdatum, Leistungsbeschreibung, Entgelt und den Hinweis auf § 19 UStG. Eine fortlaufende Nummer fehlt in dieser Liste. Für die Zuordnung von Zahlungen und für Rückfragen des Finanzamts ist eine eindeutige Nummer aber so nützlich, dass Sie sie trotzdem vergeben sollten.' },
      { q: 'Reicht der Satz „Keine Umsatzsteuer“ als Hinweis?', a: 'Er ist zu dünn. § 34a UStDV verlangt einen Hinweis darauf, dass die Steuerbefreiung für Kleinunternehmer gilt. Der Kunde soll den Grund erkennen. Nennen Sie deshalb § 19 UStG oder die Kleinunternehmerregelung ausdrücklich, etwa „Steuerbefreiung nach § 19 UStG“. Ein bloßes „0 % USt“ oder „ohne MwSt“ erfüllt diesen Zweck nicht.' },
      { q: 'Ich habe als Kleinunternehmer Umsatzsteuer berechnet. Was jetzt?', a: `Sie schulden den ausgewiesenen Betrag nach § 14c Abs. 2 UStG. Bei ${H.eur(FALSCH)} netto und ${H.pct(satz(H), 0)} sind das ${H.eur(H.M.ustErspart(FALSCH, satz(H)), 2)}. Stellen Sie eine berichtigte Rechnung ohne Steuer aus, holen Sie eine eventuell gezogene Vorsteuer beim Kunden zurück und beantragen Sie die Berichtigung schriftlich beim Finanzamt. Sie wirkt erst mit dessen Zustimmung.` },
      { q: 'Brauche ich bei einer Kleinbetragsrechnung den Namen des Kunden?', a: `Nein. Bis zu einem Gesamtbetrag von ${kb(H)} gilt § 33 UStDV. Es genügen Ihr Name und Ihre Anschrift, das Ausstellungsdatum, die Beschreibung der Leistung, der Endbetrag und der Hinweis auf die Steuerbefreiung. Kundendaten und Steuernummer dürfen fehlen. Wünscht der Kunde trotzdem seinen Namen auf der Quittung, schadet das nicht.` },
      { q: 'Wie lange muss ich meine Rechnungen als Kleinunternehmer aufbewahren?', a: `Acht Jahre, für ausgestellte und für erhaltene Rechnungen (§ 14b UStG). Die Frist beginnt am Ende des Kalenderjahres, in dem die Rechnung ausgestellt wurde. Eine Rechnung vom ${H.date('2026-11-20')} darf also nach Ablauf von 2034 vernichtet werden. Elektronisch erhaltene Rechnungen bewahren Sie in ihrer elektronischen Form auf, ein Ausdruck reicht dafür nicht.` },
    ],
  },
  en: {
    slug: 'small-business-invoice',
    nav: 'Small business invoice',
    card: 'Required details under s. 34a UStDV, small-amount invoices, a sample and common mistakes.',
    title: 'Rechnung as a Kleinunternehmer 2026: German invoice rules',
    description: 'Rechnung as a Kleinunternehmer in 2026: required details under s. 34a UStDV, the s. 19 note, small-amount invoices, a sample, VAT shown in error, records.',
    h1: 'Rechnung as a Kleinunternehmer: what a small business invoice must show',
    intro: 'A Rechnung as a Kleinunternehmer (small business exempt from VAT) needs fewer details than a standard German invoice, but one note can never be missing. Here is the legal checklist, a sample and the mistakes to avoid.',
    resume: (H) => `<p>Since 2025, s. 34a of the VAT Implementing Ordinance (UStDV) sets out what an invoice from a small business must contain: the full name and address of both you and your customer, your tax number (<em>Steuernummer</em>) or VAT identification number, the date of issue, the quantity and type of goods or the scope and type of service, the price as a single total, and a note that the small business exemption under s. 19 UStG applies. A sequential invoice number and the date of supply are not required by that rule, although both help your bookkeeping. For totals up to ${kb(H)} a simplified small-amount invoice under s. 33 UStDV is enough, without customer details or tax number. If you show VAT on an invoice while exempt, you owe that amount to the tax office (<em>Finanzamt</em>) under s. 14c(2) UStG. Keep invoices for eight years. English invoices to foreign clients are fine, but the exemption note belongs on them too.</p>`,
    body: (H) => {
      const falschUst = H.M.ustErspart(FALSCH, satz(H));
      return `<h2>Required details on a Rechnung as a Kleinunternehmer (s. 34a UStDV)</h2>
<p>Small businesses do not follow the long list in s. 14(4) of the VAT Act. They have their own, shorter rule (${H.src('ustdv34a', 's. 34a UStDV')}). Your invoice must show:</p>
<ol>
<li>the full name and full address of you and of your customer,</li>
<li>your tax number from the tax office or your VAT ID from the Federal Central Tax Office (BZSt), or a small business identification number, which only exists under the EU-wide small business scheme,</li>
<li>the date of issue,</li>
<li>the quantity and usual trade name of the goods, or the scope and type of the service,</li>
<li>the price as one total, with a note that the small business exemption under s. 19 UStG applies,</li>
<li>the word <em>Gutschrift</em> if your customer issues the document on your behalf (self-billing).</li>
</ol>
<p>Two items many people expect are missing: a sequential invoice number and the date of supply. Neither is compulsory for small businesses. Still, a unique number makes it easy to match payments and to keep your ${H.a('einnahmenueberschussrechnung', 'cash-basis accounts')} tidy, and the date of supply shows which year the sale belongs to. Both are free, so add them.</p>
<h3>Wording the exemption note</h3>
<p>The law does not prescribe exact words. Common and clear options are <em>Steuerbefreiung nach § 19 UStG (Kleinunternehmerregelung)</em> or <em>Gemäß § 19 UStG wird keine Umsatzsteuer berechnet</em>. What matters is that the customer sees there is no VAT in the price and that a legal exemption is the reason.</p>
<h2>Small-amount invoices up to ${kb(H)}</h2>
<p>If the total does not exceed ${kb(H)}, a small-amount invoice (<em>Kleinbetragsrechnung</em>, ${H.src('ustdv33', 's. 33 UStDV')}) is enough. Section 34a UStDV expressly keeps this relief for small businesses. It must show:</p>
<ul>
<li>your name and address as the issuer,</li>
<li>the date of issue,</li>
<li>the quantity and type of goods or the scope and type of service,</li>
<li>the total and the note on the exemption.</li>
</ul>
<p>Customer details and your tax number can be left out. Think of a market stall receipt, a single tutoring session or a small online shop order.</p>
<h2>Sample small business invoice</h2>
<p>This is what a complete invoice from a freelance graphic designer might look like. It contains every required item, plus an invoice number and a service period added voluntarily.</p>
${H.table(['Field', 'Content'], [
  ['Issuer', 'Maria Beispiel, graphic design, Lindenweg 4, Leipzig'],
  ['Customer', 'Bäckerei Korn GmbH, Hauptstraße 12, Halle (Saale)'],
  ['Tax number', 'Your tax number as issued by the Finanzamt'],
  ['Date of issue', H.date('2026-11-20')],
  ['Invoice number (optional)', 'RE-2026-17'],
  ['Service period (optional)', 'October 2026'],
  ['Item 1', `Logo and word mark design, flat fee: ${H.eur(POS1)}`],
  ['Item 2', `${POS2_STK} revision rounds at ${H.eur(POS2_PREIS)} each: ${H.eur(POS2_STK * POS2_PREIS)}`],
  ['Total', H.eur(SUMME)],
  ['Note', 'Steuerbefreiung nach § 19 UStG (Kleinunternehmerregelung)'],
], 'Sample invoice, all amounts without VAT', ['l', 'l'])}
<p>Bank details and payment terms are not legally required but are obviously useful. Use the checker above to see whether a given amount qualifies for a small-amount invoice.</p>
<h2>Common mistakes and what they cost</h2>
<h3>Showing VAT although you are exempt</h3>
<p>This is the expensive one. Anyone who shows VAT on an invoice without being entitled to do so owes the amount shown (s. 14c(2) UStG). Say you bill ${H.eur(FALSCH)} plus ${H.pct(satz(H), 0)} VAT, so ${H.eur(falschUst, 2)}. You must pay that sum to the tax office even though you are a small business. You can only correct it once the tax revenue is no longer at risk: your customer has not deducted the input VAT or has paid it back. The correction is applied for in writing and takes effect only once the tax office agrees.</p>
<p>Watch out for invoice templates in accounting tools or shop systems that add a VAT line automatically. Check before your first invoice that no VAT appears.</p>
<h3>Missing exemption note</h3>
<p>Without the s. 19 note the invoice is incomplete. The customer cannot tell why no VAT is charged and will often ask for a new invoice. Writing "0% VAT" does not replace the note, because it gives no reason.</p>
<h3>Other pitfalls</h3>
<ul>
<li>No customer details on an invoice above ${kb(H)}.</li>
<li>No tax number. New businesses still waiting for theirs often skip it. Wait for the number or add it later.</li>
<li>A vague description such as "consulting". State the subject, the scope and the period.</li>
<li>You have crossed the ${H.a('kleinunternehmerregelung', 'turnover limits')} and keep issuing invoices with the note. From the sale that crosses the limit you need a full invoice with VAT.</li>
</ul>
<p>On e-invoicing, briefly: in business-to-business trade you must be able to receive electronic invoices since 2025, while the obligation to send them follows in later years. For small businesses, s. 34a UStDV expressly allows invoices to be sent as an "other invoice", such as a PDF or paper.</p>
<h2>Invoicing foreign clients in English</h2>
<p>German law does not fix an invoice language, so an English invoice to a client in London or Vienna is fine. The tax office may ask for a translation of foreign-language documents. Keep all required details on the English version and give the exemption note in both languages, for example <em>Steuerbefreiung nach § 19 UStG / VAT exempt under s. 19 German VAT Act (small business)</em>.</p>
<p>For services to businesses in other EU countries, the place of supply is often where the client is based, and the client then usually accounts for VAT locally. How to mark that on the invoice and whether you need a ${H.a('umsatzsteuer-id', 'VAT ID')} for it is worth settling once with a tax adviser if such sales are regular.</p>
<h2>Keeping records</h2>
<p>Keep a copy of every invoice you issue and every invoice you receive for eight years (s. 14b UStG). The period starts at the end of the calendar year in which the invoice was issued. An invoice dated ${H.date('2026-11-20')} can therefore be destroyed once 2034 has ended. Electronic invoices are kept electronically, a printout alone is not enough. One folder per year, sorted by invoice number, keeps any audit short.</p>`;
    },
    faqs: (H) => [
      { q: 'Does a small business invoice need an invoice number?', a: 'Not under s. 34a UStDV. The rule lists names and addresses, tax number or VAT ID, date of issue, description, price and the s. 19 note. A sequential number is not on that list. It is still so useful for matching payments and answering questions from the tax office that you should assign one to every invoice.' },
      { q: 'Is "no VAT" enough as the exemption note?', a: 'It is too thin. Section 34a UStDV requires a note that the small business exemption applies, so the customer can see the reason. Name s. 19 UStG or the Kleinunternehmerregelung explicitly, for example "Steuerbefreiung nach § 19 UStG", with an English translation if you like. A bare "0% VAT" or "without VAT" does not do that job.' },
      { q: 'I charged VAT by mistake as a small business. What now?', a: `You owe the amount shown under s. 14c(2) UStG. On ${H.eur(FALSCH)} net at ${H.pct(satz(H), 0)} that is ${H.eur(H.M.ustErspart(FALSCH, satz(H)), 2)}. Issue a corrected invoice without VAT, make sure any input VAT your customer claimed is repaid, and apply to the tax office in writing for the correction. It only takes effect once the office agrees.` },
      { q: 'Does a small-amount invoice need the customer’s name?', a: `No. Up to a total of ${kb(H)}, s. 33 UStDV applies. Your name and address, the date of issue, a description of the service, the total and the exemption note are enough. Customer details and your tax number can be left out. If the customer wants their name on the receipt anyway, adding it does no harm.` },
      { q: 'How long must a small business keep its invoices?', a: `Eight years, both for invoices you issue and for those you receive (s. 14b UStG). The period starts at the end of the calendar year in which the invoice was issued, so an invoice dated ${H.date('2026-11-20')} can go once 2034 has ended. Invoices received electronically must be kept in electronic form, a printout is not enough.` },
    ],
  },
});
