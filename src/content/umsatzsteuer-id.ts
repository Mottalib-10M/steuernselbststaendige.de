import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Annahme des Beispiels (kein Gesetzeswert): Rechnung eines Softwareanbieters aus Irland, netto.
const ABO = 1_500;
const rc = (H: Helpers, ku: boolean) => H.M.reverseCharge(ABO, ku, H.M.J(2026).ust.regel);
/** Lien vers l'outil Reverse Charge avec le montant de l'exemple (le mini en double est retiré, §9.3). */
const lienRc = (H: Helpers, text: string) => `<p>${H.a('reverse-charge', text).replace('<a ', '<a data-lien-outil ').replace(/href="([^"]*)"/, `href="$1?netto=${ABO}"`)}</p>`;

export default defineGuide({
  id: 'umsatzsteuer-id',
  group: 'ust',
  order: 30,
  related: ['reverse-charge', 'kleinunternehmerregelung', 'rechnung-kleinunternehmer', 'umsatzsteuervoranmeldung', 'home'],
  sources: ['ustg27a', 'bzstUstid', 'ustg13b', 'ustg19', 'ustdv34a'],
  de: {
    slug: 'umsatzsteuer-id-beantragen',
    nav: 'Umsatzsteuer-ID',
    card: 'Wann Sie die USt-IdNr brauchen, wie der Antrag beim BZSt läuft und wie Sie fremde Nummern prüfen.',
    title: 'Umsatzsteuer-ID beantragen 2026: Antrag, Prüfung, Nutzung',
    description: 'Umsatzsteuer-ID beantragen 2026: Antrag beim BZSt oder im Fragebogen, Unterschied zur Steuernummer, fremde Nummern prüfen, Reverse Charge, Kleinunternehmer.',
    h1: 'Umsatzsteuer-ID beantragen: Antrag, Prüfung und Einsatz',
    intro: 'Wer eine Umsatzsteuer-ID beantragen will, wendet sich an das Bundeszentralamt für Steuern. Diese Seite zeigt, wann Sie die Nummer brauchen, welcher Weg am schnellsten ist und wie Sie die Nummer Ihrer EU-Kunden prüfen.',
    resume: (H) => `Die Umsatzsteuer-Identifikationsnummer (USt-IdNr) vergibt das Bundeszentralamt für Steuern (BZSt) nach § 27a UStG. Sie besteht aus DE und neun Ziffern und dient dem Handel mit Unternehmen in anderen EU-Staaten: Leistungen an EU-Geschäftskunden, Einkäufe bei EU-Lieferanten ohne deren Umsatzsteuer, Warenlieferungen über die Grenze. Gründer kreuzen den Antrag im Fragebogen zur steuerlichen Erfassung an, das Finanzamt leitet ihn automatisch weiter. Wer schon eine Steuernummer hat, beantragt online beim BZSt. Die Nummer kommt ausschließlich per Post, und bis das Finanzamt die Daten übermittelt hat, können einige Wochen vergehen. Sie ersetzt nicht die Steuernummer, die Sie für Ihre Erklärungen beim Finanzamt verwenden. Die Nummern Ihrer EU-Kunden prüfen Sie über das Bestätigungsverfahren des BZSt, am besten qualifiziert mit Name und Anschrift. Auch Kleinunternehmer können eine USt-IdNr bekommen. Eine Zusammenfassende Meldung geben sie aber nicht ab.`,
    body: (H) => {
      const r0 = rc(H, false), r1 = rc(H, true);
      return `${lienRc(H, `Rechner: Was kostet Sie eine Rechnung über ${H.eur(ABO)} aus dem EU-Ausland? →`)}
<h2>Wann Sie eine Umsatzsteuer-ID beantragen sollten</h2>
<p>Für Geschäfte nur im Inland reicht die Steuernummer. Die USt-IdNr wird nötig, sobald Sie mit Unternehmen in anderen EU-Staaten zu tun haben (${H.src('bzstUstid', 'BZSt, Umsatzsteuer-Identifikationsnummer')}):</p>
<ul>
<li><strong>Sie erbringen Leistungen an Geschäftskunden in der EU.</strong> Eine Webdesignerin aus Köln programmiert für eine Agentur in Lyon. Der Leistungsort liegt in der Regel in Frankreich, die Agentur schuldet die Steuer dort. Dafür braucht die Rechnung Ihre und die Nummer des Kunden.</li>
<li><strong>Sie kaufen Leistungen bei EU-Anbietern ein.</strong> Software, Werbung, Hosting. Mit Ihrer Nummer stellt der Anbieter netto in Rechnung, und Sie melden die deutsche Steuer selbst an (${H.src('ustg13b', '§ 13b UStG')}).</li>
<li><strong>Sie liefern Waren an Unternehmen in anderen EU-Staaten oder beziehen Waren von dort.</strong> Die steuerfreie innergemeinschaftliche Lieferung setzt unter anderem gültige Nummern auf beiden Seiten voraus.</li>
</ul>
<p>Wer nur an Privatkunden im Inland verkauft, braucht keine. Schaden tut sie nicht, und manche Kunden fragen danach.</p>
<h2>So läuft der Antrag beim BZSt</h2>
<p>Zuständig ist allein das Bundeszentralamt für Steuern, nicht Ihr Finanzamt (${H.src('ustg27a', '§ 27a UStG')}). Voraussetzung ist, dass Sie beim Finanzamt umsatzsteuerlich erfasst sind und diese Daten beim BZSt angekommen sind. Es gibt zwei Wege.</p>
<h3>Bei der Gründung: im Fragebogen ankreuzen</h3>
<p>Im Fragebogen zur steuerlichen Erfassung, den Sie über ELSTER an das Finanzamt schicken, gibt es ein Feld für die USt-IdNr. Kreuzen Sie es an, leitet das Finanzamt den Antrag automatisch an das BZSt weiter. Das ist der einfachste Weg. Planen Sie ein, dass zwischen dem Eingang beim Finanzamt und der Weiterleitung einige Wochen liegen können. Wer schon einen EU-Auftrag in Aussicht hat, gibt den Fragebogen daher früh ab.</p>
<h3>Später: Online-Formular des BZSt</h3>
<p>Haben Sie schon eine Steuernummer, beantragen Sie die Nummer über das Online-Formular des BZSt. Sie brauchen Name und Anschrift des Unternehmens, das für die Umsatzsteuer zuständige Finanzamt und Ihre Steuernummer. Nach dem Absenden erhalten Sie sofort eine Rückmeldung zum Stand. Auch ein schriftlicher Antrag ist möglich. Die Nummer selbst teilt das BZSt nur per Post mit, nicht per E-Mail und nicht telefonisch.</p>
<p>Eine feste Bearbeitungsdauer nennt das BZSt nicht. Hängt der Antrag, liegt es meist daran, dass die Erfassungsdaten des Finanzamts noch nicht übermittelt sind. Dann hilft eine Nachfrage beim Finanzamt.</p>
<h2>Steuernummer, USt-IdNr und Wirtschafts-Identifikationsnummer</h2>
${H.table(['Nummer', 'Vergibt', 'Wofür'], [
  ['Steuernummer', 'Finanzamt', 'Erklärungen, Bescheide, Rechnungen im Inland'],
  ['Umsatzsteuer-Identifikationsnummer', 'BZSt', 'Geschäfte mit Unternehmen in anderen EU-Staaten, Zusammenfassende Meldung'],
  ['Wirtschafts-Identifikationsnummer', 'BZSt (§ 139c AO)', 'Bundeseinheitliches Merkmal für wirtschaftlich Tätige'],
  ['Steuerliche Identifikationsnummer', 'BZSt', 'Persönliche Nummer jeder natürlichen Person'],
], 'Die Nummern im Überblick', ['l', 'l', 'l'])}
<p>Die Steuernummer ändert sich, wenn Sie umziehen und ein anderes Finanzamt zuständig wird. Die USt-IdNr bleibt. Die Wirtschafts-Identifikationsnummer nach § 139c AO beginnt ebenfalls mit DE. Jede wirtschaftliche Tätigkeit und jede Betriebsstätte erhält ein fünfstelliges Unterscheidungsmerkmal. Für Rechnungen nennt § 34a UStDV weiterhin Steuernummer oder USt-IdNr. Was sich mit der Wirtschafts-IdNr in Ihrer Praxis ändert, entnehmen Sie dem Schreiben des BZSt, wenn es Ihnen zugeht.</p>
<h2>USt-IdNr von Kunden prüfen</h2>
<p>Bevor Sie einem EU-Kunden ohne Umsatzsteuer berechnen, prüfen Sie seine Nummer. Das BZSt bestätigt nach § 18e UStG auf Anfrage, ob eine ausländische USt-IdNr gültig ist und auf welchen Namen und welche Anschrift sie lautet.</p>
<ul>
<li><strong>Einfache Bestätigungsanfrage:</strong> Ergebnis ist nur gültig oder ungültig.</li>
<li><strong>Qualifizierte Bestätigungsanfrage:</strong> Zusätzlich vergleicht das BZSt die von Ihnen eingegebenen Daten mit dem Register des anderen Staates: Firmenname mit Rechtsform, Ort, Postleitzahl, Straße und Hausnummer.</li>
</ul>
<p>Die Abfrage läuft online über das Formular des BZSt oder für größere Mengen über eine Schnittstelle. Bewahren Sie das Ergebnis der qualifizierten Abfrage auf. Es ist Ihr Nachweis, dass Sie sorgfältig gehandelt haben. Prüfen Sie bei Stammkunden in regelmäßigen Abständen erneut, denn Nummern können erlöschen.</p>
<p>Der Rechner auf dieser Seite prüft deutsche Nummern nur auf ihren Aufbau: DE, neun Ziffern, gültige Prüfziffer. Ob die Nummer tatsächlich vergeben ist, weiß allein das BZSt.</p>
<h2>Die USt-IdNr bei Reverse Charge und EU-Leistungen</h2>
<p>Am häufigsten brauchen Selbstständige die Nummer für Leistungen über die Grenze. Zwei Richtungen:</p>
<h3>Sie kaufen ein</h3>
<p>Ein Softwareanbieter aus Irland stellt Ihnen ${H.eur(ABO)} netto in Rechnung. Mit Ihrer USt-IdNr berechnet er keine irische Steuer. Sie schulden stattdessen die deutsche Steuer von ${H.eur(r0.ust, 2)} nach § 13b UStG und melden sie in der Voranmeldung an. Als regelbesteuertes Unternehmen ziehen Sie denselben Betrag als Vorsteuer ab, unterm Strich ${H.eur(r0.zahllast, 2)}. Als Kleinunternehmer zahlen Sie die ${H.eur(r1.zahllast, 2)} ohne Abzug. Mehr dazu unter ${H.a('reverse-charge', 'Reverse Charge')}.</p>
<h3>Sie verkaufen</h3>
<p>Als regelbesteuertes Unternehmen stellen Sie einem Geschäftskunden in einem anderen EU-Staat Ihre Beratungs- oder Designleistung netto in Rechnung. Auf die Rechnung gehören Ihre USt-IdNr, die des Kunden und der Hinweis „Steuerschuldnerschaft des Leistungsempfängers“. Den Umsatz melden Sie in der ${H.a('umsatzsteuervoranmeldung', 'Umsatzsteuervoranmeldung')} und zusätzlich in der Zusammenfassenden Meldung.</p>
<h2>Zusammenfassende Meldung</h2>
<p>Die Zusammenfassende Meldung (ZM) nach § 18a UStG geht elektronisch an das BZSt. Sie listet je Kunde dessen USt-IdNr und die Summe der Umsätze. Pflicht ist sie für Unternehmer, die innergemeinschaftliche Warenlieferungen ausführen oder Dienstleistungen an EU-Unternehmen erbringen, für die der Kunde die Steuer schuldet.</p>
<ul>
<li>Frist: bis zum 25. Tag nach Ablauf des Meldezeitraums.</li>
<li>Dienstleistungen meldet man grundsätzlich vierteljährlich.</li>
<li>Warenlieferungen meldet man monatlich, bei geringem Volumen ist das Quartal möglich.</li>
</ul>
<p>Kleinunternehmer sind ausdrücklich ausgenommen (§ 18a Abs. 4 UStG). Für sie entfällt die ZM, auch wenn sie Kunden im EU-Ausland haben.</p>
<h2>Kleinunternehmer und die Umsatzsteuer-ID</h2>
<p>Auch als ${H.a('kleinunternehmerregelung', 'Kleinunternehmer')} können Sie eine USt-IdNr beantragen. Sinnvoll ist das vor allem beim Einkauf: Ohne Nummer berechnen Ihnen manche EU-Anbieter die Steuer ihres Landes. Mit Nummer rechnen sie netto ab, und Sie melden die deutsche Steuer nach § 13b UStG. Beachten Sie, dass Sie damit für diese Zeiträume Voranmeldungen abgeben müssen.</p>
<p>Einige Regeln gelten für Kleinunternehmer nicht. Die Steuerbefreiung für innergemeinschaftliche Lieferungen ist für sie ausgeschlossen, ihre Umsätze sind schon nach § 19 UStG befreit. Auch die Pflicht, auf bestimmten Rechnungen beide USt-IdNrn anzugeben, entfällt (${H.src('ustg19', '§ 19 Abs. 1 UStG')}). Auf Ihren Rechnungen dürfen Sie statt der Steuernummer die USt-IdNr nennen (${H.src('ustdv34a', '§ 34a UStDV')}). Viele tun das, damit ihre Steuernummer nicht auf jeder Rechnung steht. Ein Muster finden Sie unter ${H.a('rechnung-kleinunternehmer', 'Rechnung als Kleinunternehmer')}.</p>`;
    },
    faqs: (H) => [
      { q: 'Wie lange dauert es, bis die USt-IdNr da ist?', a: 'Eine feste Frist gibt es nicht. Die Nummer kann erst vergeben werden, wenn Ihr Finanzamt die Erfassungsdaten an das BZSt übermittelt hat, und das kann laut BZSt einige Wochen dauern. Danach kommt die Nummer per Post. Wer einen EU-Auftrag erwartet, kreuzt den Antrag deshalb gleich im Fragebogen zur steuerlichen Erfassung an.' },
      { q: 'Kann ich die USt-IdNr telefonisch oder per E-Mail erfragen?', a: 'Nein. Das BZSt teilt die USt-IdNr ausschließlich per Post mit. Ist der Brief verloren gegangen, stellen Sie über das Online-Formular eine erneute Anfrage. Die Nummer geht dann wieder an die beim Finanzamt hinterlegte Anschrift. Prüfen Sie daher, ob Ihre Geschäftsanschrift beim Finanzamt aktuell ist, bevor Sie den Antrag stellen.' },
      { q: 'Muss ich als Kleinunternehmer eine Zusammenfassende Meldung abgeben?', a: 'Nein. § 18a Abs. 4 UStG nimmt Kleinunternehmer ausdrücklich aus. Das gilt auch, wenn Sie eine USt-IdNr haben und Kunden in anderen EU-Staaten betreuen. Die ZM betrifft regelbesteuerte Unternehmer mit innergemeinschaftlichen Warenlieferungen oder mit Dienstleistungen an EU-Unternehmen, bei denen der Kunde die Steuer schuldet.' },
      { q: 'Was bringt die qualifizierte Bestätigungsanfrage gegenüber der einfachen?', a: 'Die einfache Anfrage sagt nur, ob eine Nummer gültig ist. Die qualifizierte vergleicht zusätzlich Firmenname, Ort, Postleitzahl und Straße mit dem Register des anderen Staates. So erkennen Sie, ob die Nummer wirklich zu Ihrem Kunden gehört. Das Ergebnis dient als Nachweis, wenn Sie steuerfrei oder ohne Umsatzsteuer abgerechnet haben. Bewahren Sie es zur Rechnung auf.' },
      { q: 'Ersetzt die USt-IdNr die Steuernummer?', a: 'Nein. Ihre Erklärungen beim Finanzamt laufen weiter unter der Steuernummer. Die USt-IdNr ist eine zusätzliche Nummer für den Handel in der EU und für die Zusammenfassende Meldung. Auf Rechnungen dürfen Sie wahlweise die eine oder die andere angeben. Bei einem Umzug in den Bezirk eines anderen Finanzamts ändert sich die Steuernummer, die USt-IdNr bleibt.' },
    ],
  },
  en: {
    slug: 'vat-id-number-germany',
    nav: 'VAT ID number',
    card: 'When you need a German VAT ID, how to apply to the BZSt and how to check a client’s number.',
    title: 'VAT ID number in Germany 2026: apply, check and use it',
    description: 'German VAT ID number 2026: applying via the BZSt or the registration form, timing, tax number vs VAT ID, EU number checks, reverse charge, small firms.',
    h1: 'German VAT ID number: applying, checking and using it',
    intro: 'A German VAT ID number (Umsatzsteuer-Identifikationsnummer, USt-IdNr) is issued by the Federal Central Tax Office. This guide explains when you need one, the quickest way to apply and how to check the numbers of EU clients.',
    resume: (H) => `The German VAT ID number (USt-IdNr) is issued by the Federal Central Tax Office (Bundeszentralamt für Steuern, BZSt) under s. 27a of the VAT Act. It consists of DE followed by nine digits and is used for business with companies in other EU countries: services to EU business clients, purchases from EU suppliers without their VAT, and cross-border supplies of goods. If you are just registering, tick the VAT ID box on the tax registration questionnaire and your tax office (Finanzamt) forwards the request automatically. If you already have a tax number, apply online with the BZSt. The number is sent by post only, and it can take several weeks before the tax office passes on your data. It does not replace the tax number you use for returns. You can check EU clients' numbers through the BZSt confirmation service, ideally the qualified version that also matches name and address. Small businesses can get a VAT ID too, but they never file an EC Sales List.`,
    body: (H) => {
      const r0 = rc(H, false), r1 = rc(H, true);
      return `${lienRc(H, `Calculator: what does a ${H.eur(ABO)} invoice from another EU country cost you? →`)}
<h2>When you need a German VAT ID number</h2>
<p>For purely domestic business your tax number (<em>Steuernummer</em>) is enough. The VAT ID becomes necessary once you deal with businesses in other EU countries (${H.src('bzstUstid', 'BZSt, VAT identification number')}):</p>
<ul>
<li><strong>You provide services to EU business clients.</strong> A web designer in Cologne builds a site for an agency in Lyon. The place of supply is normally France, and the agency accounts for the VAT there. The invoice needs both your number and the client's.</li>
<li><strong>You buy services from EU suppliers.</strong> Software, advertising, hosting. With your number the supplier bills you net, and you declare the German VAT yourself (${H.src('ustg13b', 's. 13b UStG')}).</li>
<li><strong>You ship goods to businesses in other EU countries or buy goods from there.</strong> The VAT-free intra-Community supply requires, among other things, valid numbers on both sides.</li>
</ul>
<p>If you only sell to private customers in Germany, you do not need one. Having one does no harm, and some clients ask for it.</p>
<h2>How to apply to the BZSt</h2>
<p>Only the Federal Central Tax Office issues VAT IDs, not your local tax office (${H.src('ustg27a', 's. 27a UStG')}). You must first be registered for VAT with your tax office, and that data must have reached the BZSt. There are two routes.</p>
<h3>When registering: tick the box</h3>
<p>The tax registration questionnaire (<em>Fragebogen zur steuerlichen Erfassung</em>), filed through the ELSTER portal, has a field for the VAT ID. Tick it and the tax office forwards the request automatically. This is the simplest route. Allow for several weeks between the tax office receiving your form and passing it on. If you already have an EU client lined up, file the questionnaire early.</p>
<h3>Later: the BZSt online form</h3>
<p>Once you have a tax number, use the BZSt online form. You need your business name and address, the tax office responsible for your VAT and your tax number. You get an immediate status reply after submitting. A written application is also possible. The number itself is sent by post only, never by email or phone.</p>
<p>The BZSt does not publish a fixed processing time. When an application stalls, it is usually because the tax office has not yet transmitted your registration data. A call to the tax office then helps.</p>
<h2>Tax number, VAT ID and business ID</h2>
${H.table(['Number', 'Issued by', 'Used for'], [
  ['Tax number (Steuernummer)', 'Tax office', 'Returns, assessments, domestic invoices'],
  ['VAT ID (USt-IdNr)', 'BZSt', 'Trade with businesses in other EU countries, EC Sales List'],
  ['Business ID (Wirtschafts-IdNr)', 'BZSt (s. 139c AO)', 'Nationwide identifier for economic activity'],
  ['Personal tax ID (Steuer-ID)', 'BZSt', 'Personal number of every individual'],
], 'The numbers at a glance', ['l', 'l', 'l'])}
<p>Your tax number changes if you move and a different tax office becomes responsible. The VAT ID stays the same. The business ID under s. 139c of the Fiscal Code (AO) also starts with DE, and each activity and each business location gets a five-digit suffix. The invoicing rules in s. 34a UStDV still refer to the tax number or VAT ID. What the business ID changes for you in practice will be set out in the BZSt letter when you receive it.</p>
<h2>Checking a client's VAT ID</h2>
<p>Before you bill an EU client without VAT, check their number. Under s. 18e UStG the BZSt confirms on request whether a foreign VAT ID is valid and to which name and address it was issued.</p>
<ul>
<li><strong>Simple request:</strong> the answer is just valid or invalid.</li>
<li><strong>Qualified request (<em>qualifizierte Bestätigungsanfrage</em>):</strong> the BZSt also compares the details you enter with the other country's register: company name with legal form, town, postcode, street and house number.</li>
</ul>
<p>Requests run through the BZSt online form, or through an interface for larger volumes. Keep the result of the qualified request. It is your evidence that you acted with due care. Re-check regular clients from time to time, since numbers can be cancelled.</p>
<p>The calculator on this page only checks the structure of a German number: DE, nine digits, valid check digit. Whether the number has actually been issued is something only the BZSt knows.</p>
<h2>Using the VAT ID for reverse charge and EU services</h2>
<p>Most freelancers need the number for cross-border services. There are two directions.</p>
<h3>You buy</h3>
<p>A software provider in Ireland bills you ${H.eur(ABO)} net. With your VAT ID it charges no Irish VAT. Instead you owe German VAT of ${H.eur(r0.ust, 2)} under s. 13b UStG and declare it in your advance return. As a VAT-registered business you deduct the same amount as input VAT, a net cost of ${H.eur(r0.zahllast, 2)}. As a small business you pay the ${H.eur(r1.zahllast, 2)} with no deduction. More under ${H.a('reverse-charge', 'reverse charge')}.</p>
<h3>You sell</h3>
<p>As a VAT-registered business you bill a business client in another EU country net for consulting or design work. The invoice shows your VAT ID, the client's VAT ID and the note <em>Steuerschuldnerschaft des Leistungsempfängers</em> (reverse charge). You report the sale in your ${H.a('umsatzsteuervoranmeldung', 'advance VAT return')} and also in the EC Sales List.</p>
<h2>EC Sales List (Zusammenfassende Meldung)</h2>
<p>The EC Sales List (<em>Zusammenfassende Meldung</em>, ZM) under s. 18a UStG is filed electronically with the BZSt. It lists each client's VAT ID and the total sales to that client. It is required from businesses that make intra-Community supplies of goods or provide services to EU businesses where the client owes the VAT.</p>
<ul>
<li>Deadline: the 25th day after the end of the reporting period.</li>
<li>Services are generally reported quarterly.</li>
<li>Goods are reported monthly, or quarterly when volumes are low.</li>
</ul>
<p>Small businesses are expressly exempt (s. 18a(4) UStG). They file no ZM, even with clients elsewhere in the EU.</p>
<h2>Small businesses and the VAT ID</h2>
<p>As a ${H.a('kleinunternehmerregelung', 'small business (Kleinunternehmer)')} you can still apply for a VAT ID. It mostly helps when buying: without one, some EU suppliers charge you their own country's VAT. With one they bill net and you declare the German VAT under s. 13b UStG. Note that this means filing advance returns for those periods.</p>
<p>Some rules do not apply to small businesses. The exemption for intra-Community supplies is excluded for them, because their sales are already exempt under s. 19 UStG. The duty to show both VAT IDs on certain invoices does not apply either (${H.src('ustg19', 's. 19(1) UStG')}). On your invoices you may show your VAT ID instead of your tax number (${H.src('ustdv34a', 's. 34a UStDV')}). Many do this so their tax number does not appear on every invoice. A sample is on the page about the ${H.a('rechnung-kleinunternehmer', 'small business invoice')}.</p>`;
    },
    faqs: (H) => [
      { q: 'How long does it take to receive a German VAT ID?', a: 'There is no fixed time. The number can only be issued once your tax office has sent your registration data to the BZSt, which the BZSt says can take several weeks. The number then arrives by post. If you expect EU work soon, tick the VAT ID box directly on the tax registration questionnaire.' },
      { q: 'Can I get my VAT ID by phone or email?', a: 'No. The BZSt only communicates VAT IDs by post. If the letter went missing, submit a new request through the online form, and the number is sent again to the address the tax office holds for you. So check that your business address with the tax office is up to date before you apply.' },
      { q: 'Do small businesses have to file an EC Sales List?', a: 'No. Section 18a(4) UStG expressly excludes small businesses, even if they hold a VAT ID and serve clients in other EU countries. The EC Sales List is for VAT-registered businesses making intra-Community supplies of goods, or providing services to EU businesses where the client owes the VAT.' },
      { q: 'What does the qualified confirmation request add?', a: 'A simple request only tells you whether a number is valid. The qualified request also matches company name, town, postcode and street against the other country\'s register, so you know the number really belongs to your client. The result serves as evidence when you have billed without VAT. Keep it with the invoice.' },
      { q: 'Does the VAT ID replace my tax number?', a: 'No. Your returns to the tax office still run under your tax number. The VAT ID is an additional number for EU trade and for the EC Sales List. On invoices you may show either one. If you move to an area covered by a different tax office, your tax number changes, while your VAT ID stays the same.' },
    ],
  },
});
