import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'vorsteuerabzug',
  group: 'ust',
  order: 70,
  mini: 'vorsteuer',
  related: ['umsatzsteuervoranmeldung', 'reverse-charge', 'kleinunternehmerregelung', 'fahrtenbuch', 'home'],
  sources: ['ustg15', 'ustg14', 'ustdv33', 'estg4'],
  de: {
    slug: 'vorsteuerabzug',
    nav: 'Umsatzsteuer zurückholen (Vorsteuer)',
    card: 'Wann Sie die Umsatzsteuer aus Eingangsrechnungen zurückholen und wann nicht.',
    title: 'Vorsteuerabzug 2026: Voraussetzungen, Rechnung, Beispiele',
    description: 'Vorsteuerabzug für Selbstständige: Rechnung nach § 14 UStG, Zeitpunkt, gemischte Nutzung, Bewirtung, Kleinbetragsrechnung, Auto und ein Rechenbeispiel.',
    h1: 'Vorsteuerabzug für Selbstständige: was Sie zurückbekommen',
    intro: 'Der Vorsteuerabzug holt die Umsatzsteuer aus Ihren betrieblichen Einkäufen vom Finanzamt zurück. Er setzt drei Dinge voraus: Sie sind regelbesteuert, die Leistung dient Ihrem Unternehmen und Sie haben eine ordnungsgemäße Rechnung.',
    resume: (H) => {
      const r = H.M.J(2026).ust.regel;
      return `Den Vorsteuerabzug nach § 15 UStG nutzen alle Unternehmer, die nicht die Kleinunternehmerregelung anwenden. Abziehbar ist die gesetzlich geschuldete Umsatzsteuer auf Lieferungen und Leistungen, die ein anderer Unternehmer für Ihr Unternehmen erbracht hat. Sie brauchen dafür eine Rechnung nach §§ 14, 14a UStG. Bis ${H.eur(H.M.J(2026).kleinbetrag)} brutto genügt eine Kleinbetragsrechnung mit Gesamtbetrag und Steuersatz. Der Abzug gehört in den Voranmeldungszeitraum, in dem die Leistung erbracht ist und die Rechnung vorliegt. Die Zahlung spielt nur bei Anzahlungen eine Rolle. Gegenstände, die Sie zu weniger als 10 % betrieblich nutzen, gelten nicht als für das Unternehmen bezogen. Ausgeschlossen ist die Vorsteuer auf Aufwendungen mit einkommensteuerlichem Abzugsverbot, etwa teure Geschenke. Bei angemessenen Bewirtungen bleibt sie voll abziehbar. Beispiel: Ein Laptop für ${H.eur(1428)} brutto enthält ${H.eur(H.M.steuerAusBrutto(1428, r), 2)} Vorsteuer bei ${H.pct(r, 0)}. Diesen Betrag ziehen Sie in der Voranmeldung von Ihrer Umsatzsteuer ab.`;
    },
    faqs: (H) => [
      { q: 'Darf ich Vorsteuer abziehen, wenn die Rechnung noch nicht bezahlt ist?', a: `Ja. Für eine bereits ausgeführte Leistung kommt es nach § 15 Abs. 1 Satz 1 Nr. 1 UStG auf die Rechnung an, nicht auf die Zahlung. Liegen Leistung und Rechnung im selben Voranmeldungszeitraum vor, ziehen Sie die Vorsteuer dort ab, auch wenn Sie erst im Folgemonat überweisen. Anders ist es bei Anzahlungen vor der Leistung: Dann brauchen Sie die Rechnung und die geleistete Zahlung. Das gilt auch, wenn Sie selbst Ihre Umsätze nach vereinnahmten Entgelten versteuern.` },
      { q: 'Was passiert mit der Vorsteuer, wenn auf der Rechnung meine Adresse fehlt?', a: 'Eine Rechnung ohne vollständigen Namen und Anschrift des Leistungsempfängers erfüllt § 14 Abs. 4 UStG nicht. Bei einer Prüfung kann das Finanzamt den Abzug versagen. Bitten Sie den Lieferanten um eine berichtigte Rechnung. Eine Berichtigung kann den Mangel heilen, wenn die ursprüngliche Rechnung die Kernangaben enthielt. Ausnahme ist die Kleinbetragsrechnung: Dort ist Ihr Name gar nicht vorgeschrieben.' },
      { q: 'Bekomme ich die Vorsteuer auf ein Geschäftsessen ganz zurück?', a: `Ja, wenn die Bewirtung angemessen und nachgewiesen ist. § 15 Abs. 1a UStG nimmt Bewirtungsaufwendungen ausdrücklich vom Abzugsverbot aus, soweit § 4 Abs. 5 Satz 1 Nr. 2 EStG nur den Betriebsausgabenabzug auf 70 Prozent begrenzt. Die Umsatzsteuer bleibt also vollständig abziehbar, beim Gewinn zählen dagegen nur 70 Prozent des Nettobetrags. Voraussetzung bleibt eine ordnungsgemäße Rechnung des Restaurants mit Anlass und Teilnehmern im Eigenbeleg.` },
      { q: 'Kann ich als Kleinunternehmer Vorsteuer ziehen, wenn ich später wechsle?', a: `Nein, nicht rückwirkend für die Zeit als Kleinunternehmer. Wer § 19 UStG anwendet, hat keinen Vorsteuerabzug. Erst ab dem Zeitpunkt, ab dem Sie regelbesteuert sind, ziehen Sie Vorsteuer ab. Für ein Wirtschaftsgut, das Sie noch als Kleinunternehmer gekauft haben und danach weiter nutzen, kann eine Berichtigung nach § 15a UStG in Betracht kommen. Ob sich das lohnt, klärt im Einzelfall Ihr Steuerberater. Wann Sie wechseln, steht auf der Seite ${H.a('kleinunternehmerregelung', 'zur Kleinunternehmerregelung')}.` },
      { q: 'Gilt die 10-Prozent-Grenze auch für Software-Abos oder Beratung?', a: 'Nein. § 15 Abs. 1 Satz 2 UStG spricht von der Lieferung, der Einfuhr oder dem innergemeinschaftlichen Erwerb eines Gegenstands. Die Grenze betrifft also körperliche Gegenstände wie Laptop, Möbel oder Auto. Bei Dienstleistungen wie einem Software-Abo, einem Handyvertrag oder einer Beratung teilen Sie die Vorsteuer nach dem tatsächlichen betrieblichen Anteil auf. Ist die Leistung rein privat, gibt es keinen Abzug.' },
      { q: 'Wie lange muss ich Eingangsrechnungen aufbewahren?', a: 'Rechnungen sind Buchungsbelege. Bewahren Sie sie so lange auf, wie das Finanzamt Ihre Voranmeldungen und Ihre Jahreserklärung prüfen kann, und in der Form, in der sie eingegangen sind. Eine elektronische Rechnung bleibt elektronisch, ein Ausdruck ersetzt sie nicht. Fehlt der Beleg bei einer Prüfung, fehlt der Nachweis für den Abzug. Die genauen Fristen richten sich nach der Abgabenordnung und dem Umsatzsteuergesetz.' },
    ],
    body: (H) => {
      const j = H.M.J(2026);
      const r = j.ust.regel;
      const e = j.ust.ermaessigt;
      return `
<h2>Vorsteuerabzug: die vier Voraussetzungen</h2>
<p>Vorsteuer ist die Umsatzsteuer, die andere Unternehmer Ihnen in Rechnung stellen. Als regelbesteuerter Selbstständiger ziehen Sie sie von der Umsatzsteuer ab, die Sie selbst auf Ihre Rechnungen schlagen. Grundlage ist ${H.src('ustg15')}. Vier Bedingungen müssen zusammen erfüllt sein:</p>
<ol>
<li><strong>Sie sind Unternehmer und nicht Kleinunternehmer.</strong> Wer die Steuerbefreiung nach § 19 UStG nutzt, stellt keine Umsatzsteuer in Rechnung und darf auch keine Vorsteuer abziehen.</li>
<li><strong>Ein anderer Unternehmer hat geleistet.</strong> Eine Privatperson weist keine Umsatzsteuer aus. Auch ein Kleinunternehmer als Lieferant gibt Ihnen keine Vorsteuer.</li>
<li><strong>Die Leistung ist für Ihr Unternehmen bestimmt.</strong> Was Sie privat verbrauchen, bleibt außen vor. Bei gemischter Nutzung zählt nur der betriebliche Teil.</li>
<li><strong>Sie besitzen eine Rechnung nach §§ 14, 14a UStG.</strong> Ohne ordnungsgemäße Rechnung gibt es keinen Abzug, auch wenn Sie die Steuer bezahlt haben.</li>
</ol>
<p>Die Steuer muss außerdem gesetzlich geschuldet sein. Hat ein Lieferant zu Unrecht ${H.pct(r, 0)} statt ${H.pct(e, 0)} ausgewiesen, dürfen Sie nur die richtige Steuer abziehen. Den Rest fordern Sie beim Lieferanten zurück, nicht beim Finanzamt.</p>

<h2>Die Rechnung: Pflichtangaben nach § 14 UStG</h2>
<p>Das Finanzamt prüft den Vorsteuerabzug zuerst an der Rechnung. ${H.src('ustg14')} verlangt unter anderem:</p>
<ul>
<li>vollständigen Namen und Anschrift des Lieferanten und Ihren eigenen Namen mit Anschrift,</li>
<li>die Steuernummer oder die Umsatzsteuer-Identifikationsnummer des Lieferanten,</li>
<li>Ausstellungsdatum und eine fortlaufende Rechnungsnummer,</li>
<li>Menge und Art der Ware oder Umfang und Art der Leistung,</li>
<li>den Zeitpunkt der Lieferung oder Leistung,</li>
<li>das Entgelt nach Steuersätzen aufgeschlüsselt, den Steuersatz und den Steuerbetrag.</li>
</ul>
<p>Prüfen Sie jede Eingangsrechnung, bevor Sie sie buchen. Ein fehlender Leistungszeitraum oder eine falsche Adresse fallen meist erst bei einer Außenprüfung auf. Dann ist der Lieferant oft nicht mehr greifbar.</p>

<h3>Kleinbetragsrechnung bis ${H.eur(j.kleinbetrag)}</h3>
<p>Für kleine Beträge erleichtert ${H.src('ustdv33')} die Anforderungen. Bei einem Gesamtbetrag bis ${H.eur(j.kleinbetrag)} brutto genügen Name und Anschrift des Lieferanten, das Ausstellungsdatum, Menge und Art der Ware oder Leistung sowie Entgelt und Steuer in einer Summe mit dem Steuersatz. Ihr eigener Name, eine Rechnungsnummer und die Steuernummer des Lieferanten sind nicht nötig. Die Vorsteuer rechnen Sie selbst aus dem Bruttobetrag heraus. Ein Kassenbon über ${H.eur(119)} für Büromaterial enthält bei ${H.pct(r, 0)} genau ${H.eur(H.M.steuerAusBrutto(119, r), 2)} Vorsteuer. Ein Fachbuch über ${H.eur(107)} zum ermäßigten Satz von ${H.pct(e, 0)} enthält ${H.eur(H.M.steuerAusBrutto(107, e), 2)}.</p>

<h2>Wann Sie die Vorsteuer abziehen</h2>
<p>Der Abzug gehört in den Voranmeldungszeitraum, in dem beide Bedingungen erfüllt sind: Die Leistung ist erbracht und die Rechnung liegt Ihnen vor. Kommt die Rechnung für eine Dezemberleistung erst im Januar, ziehen Sie die Vorsteuer im Januar ab. Ob Sie schon bezahlt haben, ist für eine ausgeführte Leistung gleichgültig.</p>
<p>Bei Anzahlungen gilt die umgekehrte Reihenfolge. Zahlen Sie vor der Leistung, ist die ausgewiesene Steuer abziehbar, sobald die Rechnung vorliegt und die Zahlung geleistet ist. Auch wer seine eigenen Umsätze nach vereinnahmten Entgelten versteuert, zieht die Vorsteuer nach diesen Regeln ab. Die ${H.a('ist-versteuerung', 'Ist-Versteuerung')} betrifft nur die Umsatzsteuer auf Ihre Ausgangsrechnungen.</p>

<h2>Gemischte Nutzung und die 10-Prozent-Grenze</h2>
<p>Viele Selbstständige nutzen Laptop, Handy oder Auto auch privat. Für Gegenstände gilt eine Untergrenze: Nutzen Sie einen Gegenstand zu weniger als 10 % für Ihr Unternehmen, gilt er nach § 15 Abs. 1 Satz 2 UStG nicht als für das Unternehmen bezogen. Dann gibt es keine Vorsteuer.</p>
<p>Ab 10 % betrieblicher Nutzung haben Sie ein Wahlrecht. Sie können den Gegenstand nur mit dem betrieblichen Anteil dem Unternehmen zuordnen und die Vorsteuer entsprechend aufteilen. Oder Sie ordnen ihn ganz dem Unternehmen zu, ziehen die volle Vorsteuer ab und versteuern die private Nutzung laufend als unentgeltliche Wertabgabe. Für Dienstleistungen wie Telefonverträge teilen Sie die Vorsteuer nach dem tatsächlichen Anteil auf.</p>
<p>Beispiel: Ein Smartphone kostet ${H.eur(714)} brutto. Darin stecken ${H.eur(H.M.steuerAusBrutto(714, r), 2)} Umsatzsteuer. Bei ${H.pct(0.6, 0)} betrieblicher Nutzung und Aufteilung sind ${H.eur(H.M.steuerAusBrutto(714, r) * 0.6, 2)} abziehbar. Den Rest tragen Sie privat.</p>
<p>Für Grundstücke und Gebäude gilt eine eigene Regel in § 15 Abs. 1b UStG: Die Vorsteuer ist dort ausgeschlossen, soweit sie nicht auf die unternehmerische Nutzung entfällt. Das betrifft etwa Handwerkerrechnungen für ein Haus, in dem Sie auch wohnen.</p>

<h2>Was vom Vorsteuerabzug ausgeschlossen ist</h2>
<p>§ 15 Abs. 1a UStG verknüpft die Umsatzsteuer mit dem Einkommensteuerrecht. Die Vorsteuer ist nicht abziehbar, soweit für die Ausgabe ein Abzugsverbot nach ${H.src('estg4', '§ 4 Abs. 5 Satz 1 Nr. 1 bis 4 und 7 EStG')} oder nach § 12 Nr. 1 EStG gilt. Für Selbstständige sind das vor allem:</p>
<ul>
<li><strong>Geschenke an Geschäftspartner</strong>, deren Kosten je Empfänger und Jahr die Grenze von ${H.eur(50)} übersteigen. Dann entfällt der Betriebsausgabenabzug und mit ihm die Vorsteuer.</li>
<li><strong>Unangemessene Aufwendungen</strong>, die die Lebensführung berühren, etwa ein übertrieben teures Büromöbel.</li>
<li><strong>Kosten der privaten Lebensführung</strong> nach § 12 Nr. 1 EStG.</li>
</ul>
<p><strong>Bewirtung ist die wichtige Ausnahme.</strong> Einkommensteuerlich sind Bewirtungen aus geschäftlichem Anlass nur zu 70 Prozent Betriebsausgabe. Die Umsatzsteuer darauf bleibt trotzdem voll abziehbar, wenn die Kosten angemessen und nachgewiesen sind. So steht es im zweiten Satz von § 15 Abs. 1a UStG. Eine Kürzung der Vorsteuer auf 70 Prozent wäre also falsch.</p>
<p>Außerdem schließt § 15 Abs. 2 UStG die Vorsteuer aus, soweit Sie Eingangsleistungen für steuerfreie Umsätze verwenden. Das trifft etwa Dozenten mit befreiten Unterrichtsleistungen oder Heilberufe. Wer nur teilweise steuerfreie Umsätze hat, muss die Vorsteuer aufteilen.</p>

<h2>Vorsteuer beim Auto</h2>
<p>Beim Kauf eines Firmenwagens gelten dieselben Regeln. Liegt die betriebliche Nutzung bei mindestens 10 %, können Sie das Auto ganz dem Unternehmen zuordnen und die volle Vorsteuer aus Kaufpreis, Leasingraten, Werkstatt und Kraftstoff abziehen. Die private Nutzung wird dann als unentgeltliche Wertabgabe der Umsatzsteuer unterworfen. Wie Sie den privaten Anteil ermitteln, ob pauschal oder mit Fahrtenbuch, steht auf der Seite ${H.a('fahrtenbuch', 'zum Fahrtenbuch')}. Kaufen Sie von einer Privatperson, gibt es keine Vorsteuer, weil niemand Umsatzsteuer ausweist.</p>

<h2>Berichtigung nach § 15a UStG</h2>
<p>Ändert sich bei einem Wirtschaftsgut innerhalb des Berichtigungszeitraums die Nutzung, die für den ursprünglichen Abzug maßgeblich war, wird die Vorsteuer nach § 15a UStG anteilig berichtigt, in der Regel über fünf Jahre und bei Grundstücken über zehn Jahre.</p>

<h2>Rechenbeispiel: Vorsteuer in der Voranmeldung</h2>
<p>Eine Designerin ist regelbesteuert und gibt ihre Voranmeldung vierteljährlich ab. Im Quartal schreibt sie Rechnungen über ${H.eur(18000)} netto zu ${H.pct(r, 0)}. Sie kauft einen Laptop für ${H.eur(1428)} brutto, zahlt ein Software-Abo für ${H.eur(595)} brutto und Fachliteratur für ${H.eur(107)} brutto zum ermäßigten Satz.</p>
${H.table(
  ['Posten', 'Betrag'],
  [
    ['Umsatzsteuer auf Ausgangsrechnungen', H.eur(H.M.zahllast(18000, 0, 0).ust, 2)],
    ['Vorsteuer Laptop', H.eur(H.M.steuerAusBrutto(1428, r), 2)],
    ['Vorsteuer Software-Abo', H.eur(H.M.steuerAusBrutto(595, r), 2)],
    ['Vorsteuer Fachliteratur', H.eur(H.M.steuerAusBrutto(107, e), 2)],
    ['<strong>Zahllast an das Finanzamt</strong>', `<strong>${H.eur(H.M.zahllast(18000, 0, H.M.steuerAusBrutto(1428, r) + H.M.steuerAusBrutto(595, r) + H.M.steuerAusBrutto(107, e)).zahllast, 2)}</strong>`],
  ],
  'Quartal mit drei Eingangsrechnungen, Werte aus dem Rechner dieser Seite',
  ['l', 'r'],
)}
<p>Ohne Vorsteuerabzug müsste sie die volle Umsatzsteuer abführen. Die abgezogene Vorsteuer senkt also direkt die Zahllast. Die Nettobeträge der Einkäufe sind zusätzlich Betriebsausgaben in der Gewinnermittlung, der Laptop über die Abschreibung oder als geringwertiges Wirtschaftsgut. Wie Sie die Beträge melden, erklärt die Seite ${H.a('umsatzsteuervoranmeldung', 'zur Umsatzsteuervoranmeldung')}.</p>

<h2>Sonderfall: Sie schulden die Steuer selbst</h2>
<p>Kaufen Sie bei einem Anbieter aus dem Ausland ein, etwa Werbung bei einer Plattform mit Sitz in Irland, stellt er keine deutsche Umsatzsteuer in Rechnung. Sie schulden die Steuer als Empfänger und ziehen sie im selben Zug als Vorsteuer ab, nach § 15 Abs. 1 Satz 1 Nr. 4 UStG. Der Ablauf steht auf der Seite ${H.a('reverse-charge', 'zum Reverse Charge')}.</p>

<h2>Häufige Fehler beim Vorsteuerabzug</h2>
<ul>
<li>Vorsteuer aus einer Rechnung, die auf eine Privatperson oder einen anderen Namen lautet.</li>
<li>Vorsteuer aus einer Kleinunternehmerrechnung, obwohl dort keine Steuer ausgewiesen ist.</li>
<li>Abzug im Monat der Zahlung statt im Monat, in dem Leistung und Rechnung vorliegen.</li>
<li>Bewirtungsvorsteuer auf 70 Prozent gekürzt, obwohl sie voll abziehbar ist.</li>
<li>Volle Vorsteuer auf ein gemischt genutztes Gerät, ohne die private Nutzung zu versteuern.</li>
</ul>
<p>In Grenzfällen, etwa bei teilweise steuerfreien Umsätzen oder einem Gebäude mit Wohnteil, entscheidet das Finanzamt anhand der Umstände. Hier lohnt die Abstimmung mit einem Steuerberater.</p>`;
    },
  },
  en: {
    slug: 'input-vat-deduction',
    nav: 'Input VAT deduction',
    card: 'When you can reclaim the VAT on your business purchases and when you cannot.',
    title: 'Input VAT deduction 2026: conditions, invoices, examples',
    description: 'Input VAT deduction for freelancers in Germany: invoice rules, timing, mixed use and the 10 % floor, business meals, small invoices, cars and a worked example.',
    h1: 'Input VAT deduction for the self-employed in Germany',
    intro: 'Input VAT deduction (Vorsteuerabzug) lets you reclaim the VAT that suppliers charge on your business purchases. It works only if you charge VAT yourself, the purchase serves your business and you hold a proper invoice.',
    resume: (H) => {
      const r = H.M.J(2026).ust.regel;
      return `Under s. 15 of the German VAT Act (UStG), every business owner who does not use the small-business exemption (Kleinunternehmerregelung) can deduct input VAT. You can reclaim the VAT legally due on goods and services that another business supplied for your business, provided you hold an invoice that meets ss. 14 and 14a UStG. For receipts up to ${H.eur(H.M.J(2026).kleinbetrag)} gross, a simplified small-amount invoice showing the total and the VAT rate is enough. You claim the deduction in the return period in which the service was performed and the invoice reached you. Payment matters only for advance payments. Goods used less than 10 % for business count as private, so no deduction. VAT on costs that income tax rules bar, such as expensive gifts, is excluded, but VAT on reasonable business meals stays fully deductible. Example: a laptop at ${H.eur(1428)} gross contains ${H.eur(H.M.steuerAusBrutto(1428, r), 2)} of input VAT at ${H.pct(r, 0)}, which you subtract from the VAT you owe in your advance return.`;
    },
    faqs: (H) => [
      { q: 'Can I reclaim input VAT before I have paid the supplier?', a: 'Yes. For a service already performed, s. 15(1) no. 1 UStG looks at the invoice, not at payment. If the work is done and the invoice arrives in March, you claim the VAT in your March or first-quarter return, even if you pay in April. Advance payments are the exception: there you need both the invoice and the payment. This also applies if you yourself account for VAT on a cash basis.' },
      { q: 'My supplier left my address off the invoice. Is my deduction lost?', a: 'An invoice without your full name and address does not meet s. 14(4) UStG, so the tax office (Finanzamt) can refuse the deduction in an audit. Ask the supplier for a corrected invoice. A correction can cure the defect if the original already contained the core details. Small-amount invoices are different: they do not need your name at all, so the problem does not arise there.' },
      { q: 'Do I get all the VAT back on a business lunch with a client?', a: 'Yes, if the meal is reasonable and documented. Income tax law lets you deduct only 70 per cent of business entertainment as an expense under s. 4(5) no. 2 EStG. Section 15(1a) UStG expressly says that this cap does not touch the VAT. You reclaim the full input VAT, provided you hold a proper restaurant invoice and note the occasion and the guests.' },
      { q: 'I am switching from the small-business exemption. Can I claim past VAT?', a: `Not for the period in which you used the exemption under s. 19 UStG. Input VAT becomes deductible from the date you start charging VAT. For an asset bought earlier and still in use, an adjustment under s. 15a UStG may give back part of the VAT over the remaining adjustment period. A tax adviser (Steuerberater) can tell you whether it is worth it. The switch itself is explained on the page about the ${H.a('kleinunternehmerregelung', 'small-business exemption')}.` },
      { q: 'Does the ten per cent rule apply to software subscriptions or consultancy?', a: 'No. Section 15(1) sentence 2 UStG speaks of the supply, import or intra-EU acquisition of goods, so the floor only concerns physical items such as a laptop, furniture or a car. For services like a software subscription, a phone contract or advice, you split the input VAT by the real business share. A purely private service gives no deduction at all, however small the amount.' },
      { q: 'Does a foreign-language invoice count for the deduction?', a: 'The law lists the details an invoice must contain, not the language it is written in. An invoice in English from a German supplier is fine if it shows all mandatory details, including the German VAT and the supplier tax number. The Finanzamt can ask for a translation in an audit. Invoices from foreign suppliers without German VAT fall under the reverse charge rules instead.' },
    ],
    body: (H) => {
      const j = H.M.J(2026);
      const r = j.ust.regel;
      const e = j.ust.ermaessigt;
      return `
<h2>Input VAT deduction: four conditions</h2>
<p>Input VAT (<em>Vorsteuer</em>) is the VAT other businesses charge you. If you are a standard VAT payer, you subtract it from the VAT you add to your own invoices. The rule sits in ${H.src('ustg15')}. All four of these must be true:</p>
<ol>
<li><strong>You are a business and not a small business.</strong> Under the exemption in s. 19 UStG you charge no VAT and reclaim none.</li>
<li><strong>Another business supplied you.</strong> A private seller shows no VAT, and neither does a supplier who is a <em>Kleinunternehmer</em>.</li>
<li><strong>The purchase is for your business.</strong> Private consumption is out. With mixed use only the business part counts.</li>
<li><strong>You hold an invoice under ss. 14 and 14a UStG.</strong> No proper invoice, no deduction, even if you paid the VAT.</li>
</ol>
<p>The VAT must also be legally due. If a supplier wrongly charged ${H.pct(r, 0)} instead of ${H.pct(e, 0)}, you may deduct only the correct amount. You recover the difference from the supplier, not from the Finanzamt.</p>

<h2>The invoice: what s. 14 UStG requires</h2>
<p>Every audit of your input VAT starts with the invoices. ${H.src('ustg14')} requires, among other things:</p>
<ul>
<li>the full name and address of the supplier and your own name and address,</li>
<li>the supplier's tax number (<em>Steuernummer</em>) or VAT ID (<em>USt-IdNr.</em>),</li>
<li>the date of issue and a sequential invoice number,</li>
<li>the quantity and type of goods or the scope and type of the service,</li>
<li>the date or period of supply,</li>
<li>the net amount broken down by VAT rate, the rate and the VAT amount.</li>
</ul>
<p>Check each purchase invoice when it arrives. A missing service period or a wrong address usually surfaces only in a tax audit years later, when the supplier may be hard to reach.</p>

<h3>Small-amount invoices up to ${H.eur(j.kleinbetrag)}</h3>
<p>For small purchases, ${H.src('ustdv33')} relaxes the rules. If the total does not exceed ${H.eur(j.kleinbetrag)} gross, the receipt needs only the supplier's name and address, the date, what was supplied, and the gross amount with the VAT rate. Your name, an invoice number and the supplier's tax number are not required. You work out the VAT yourself. A till receipt of ${H.eur(119)} for office supplies at ${H.pct(r, 0)} contains ${H.eur(H.M.steuerAusBrutto(119, r), 2)} of input VAT. A specialist book at ${H.eur(107)} under the reduced ${H.pct(e, 0)} rate contains ${H.eur(H.M.steuerAusBrutto(107, e), 2)}.</p>

<h2>When to claim the deduction</h2>
<p>You claim input VAT in the return period in which two things have happened: the supply took place and you hold the invoice. If December work is invoiced in January, the deduction goes into January. Whether you have paid is irrelevant for a completed supply.</p>
<p>Advance payments reverse the order. If you pay before the work is done, the VAT shown is deductible once you hold the invoice and have paid. These timing rules also apply if you account for your own sales VAT on a cash basis. ${H.a('ist-versteuerung', 'Cash accounting')} only changes when you owe VAT on your outgoing invoices.</p>

<h2>Mixed use and the 10 % floor</h2>
<p>Many freelancers use their laptop, phone or car privately too. For goods there is a floor: if business use is below 10 %, s. 15(1) sentence 2 UStG treats the item as not acquired for the business, so there is no deduction at all.</p>
<p>From 10 % business use you can choose. Either you allocate only the business share to the business and split the VAT, or you allocate the whole item, deduct all the VAT and then pay VAT on the private use as you go (as a deemed supply, <em>unentgeltliche Wertabgabe</em>). For services such as phone contracts, you split the VAT by the actual business share.</p>
<p>Example: a smartphone costs ${H.eur(714)} gross and contains ${H.eur(H.M.steuerAusBrutto(714, r), 2)} of VAT. At ${H.pct(0.6, 0)} business use, splitting gives you ${H.eur(H.M.steuerAusBrutto(714, r) * 0.6, 2)} to reclaim. The rest is a private cost.</p>
<p>Land and buildings follow their own rule in s. 15(1b) UStG: input VAT is excluded to the extent it does not relate to business use. That matters for repairs to a house you also live in.</p>

<h2>What is excluded</h2>
<p>Section 15(1a) UStG ties VAT to income tax. Input VAT is not deductible on costs that are barred as expenses under ${H.src('estg4', 's. 4(5) sentence 1 nos. 1 to 4 and 7 EStG')} or under s. 12 no. 1 EStG. For freelancers that mainly means:</p>
<ul>
<li><strong>Gifts to business contacts</strong> costing more than ${H.eur(50)} per recipient and year. The expense deduction falls away and the VAT with it.</li>
<li><strong>Unreasonable costs</strong> that touch your private lifestyle, such as a lavish piece of office furniture.</li>
<li><strong>Private living costs</strong> under s. 12 no. 1 EStG.</li>
</ul>
<p><strong>Business meals are the key exception.</strong> For income tax, entertaining clients counts only 70 per cent as an expense. The VAT on the bill is still fully deductible if the costs are reasonable and documented. The second sentence of s. 15(1a) UStG says so. Cutting the input VAT to 70 per cent is a common but wrong shortcut.</p>
<p>Section 15(2) UStG also bars input VAT on purchases used for VAT-exempt sales. This hits teachers with exempt courses and medical professions. If only part of your sales is exempt, you split the input VAT.</p>

<h2>Input VAT on a car</h2>
<p>A business car follows the same logic. With at least 10 % business use, you can allocate the whole car to the business and reclaim the VAT on the price, lease payments, servicing and fuel. Private use is then subject to VAT as a deemed supply. How to measure private use, by flat rate or by logbook, is covered on the ${H.a('fahrtenbuch', 'company car logbook')} page. A car bought from a private seller carries no VAT to reclaim.</p>

<h2>Adjustment under s. 15a UStG</h2>
<p>If the use that decided your original deduction changes during the adjustment period, the input VAT is corrected pro rata under s. 15a UStG, normally over five years and over ten years for land and buildings.</p>

<h2>Worked example: input VAT in the advance return</h2>
<p>A designer pays standard VAT and files quarterly advance returns (<em>Umsatzsteuer-Voranmeldung</em>). In one quarter she invoices ${H.eur(18000)} net at ${H.pct(r, 0)}. She buys a laptop for ${H.eur(1428)} gross, pays ${H.eur(595)} gross for a software subscription and ${H.eur(107)} gross for books at the reduced rate.</p>
${H.table(
  ['Item', 'Amount'],
  [
    ['VAT on her invoices', H.eur(H.M.zahllast(18000, 0, 0).ust, 2)],
    ['Input VAT laptop', H.eur(H.M.steuerAusBrutto(1428, r), 2)],
    ['Input VAT software', H.eur(H.M.steuerAusBrutto(595, r), 2)],
    ['Input VAT books', H.eur(H.M.steuerAusBrutto(107, e), 2)],
    ['<strong>VAT payable to the Finanzamt</strong>', `<strong>${H.eur(H.M.zahllast(18000, 0, H.M.steuerAusBrutto(1428, r) + H.M.steuerAusBrutto(595, r) + H.M.steuerAusBrutto(107, e)).zahllast, 2)}</strong>`],
  ],
  'One quarter with three purchase invoices, figures from the calculator on this page',
  ['l', 'r'],
)}
<p>Every euro of input VAT lowers the payment one for one. The net purchase prices are also business expenses for income tax, the laptop through depreciation or as a low-value asset. How to report the figures is explained on the ${H.a('umsatzsteuervoranmeldung', 'VAT advance return')} page.</p>

<h2>Special case: you owe the VAT yourself</h2>
<p>Buy from a foreign supplier, for example ads from a platform based in Ireland, and you get an invoice without German VAT. You owe the VAT as the customer and deduct it as input VAT in the same return under s. 15(1) no. 4 UStG. The steps are on the ${H.a('reverse-charge', 'reverse charge')} page.</p>

<h2>Common mistakes</h2>
<ul>
<li>Claiming VAT from an invoice addressed to you privately or to someone else.</li>
<li>Claiming VAT from a small-business invoice that shows no VAT.</li>
<li>Claiming in the month of payment rather than when supply and invoice are both there.</li>
<li>Cutting VAT on business meals to 70 per cent although it is fully deductible.</li>
<li>Full VAT on a mixed-use device without paying VAT on the private use.</li>
</ul>
<p>In borderline cases, such as partly exempt sales or a building with a private flat, the Finanzamt decides on the facts. That is where a Steuerberater earns the fee.</p>`;
    },
  },
});
