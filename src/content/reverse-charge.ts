import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'reverse-charge',
  group: 'ust',
  order: 80,
  mini: 'rc',
  related: ['umsatzsteuer-id', 'vorsteuerabzug', 'kleinunternehmerregelung', 'umsatzsteuervoranmeldung'],
  sources: ['ustg13b', 'ustg15', 'ustg18', 'ustg27a', 'bzstUstid', 'elster'],
  de: {
    slug: 'reverse-charge',
    nav: 'Kunden im Ausland (Reverse Charge)',
    card: 'Wann Sie als Kunde die Umsatzsteuer schulden und was auf Ihre EU-Rechnungen gehört.',
    title: 'Reverse Charge 2026: § 13b UStG, Rechnung und Voranmeldung',
    description: 'Reverse Charge nach § 13b UStG für Selbstständige: ausländische Anbieter, Bauleistungen, Rechnungshinweis, Voranmeldung, Kleinunternehmer und EU-Kunden.',
    h1: 'Reverse Charge: wenn Sie die Umsatzsteuer des Lieferanten schulden',
    intro: 'Beim Reverse Charge schuldet nicht der Lieferant, sondern Sie als Kunde die Umsatzsteuer. Das betrifft Selbstständige vor allem bei Software, Werbung und Plattformen aus dem Ausland.',
    resume: (H) => {
      const r = H.M.J(2026).ust.regel;
      return `Reverse Charge heißt im Gesetz Steuerschuldnerschaft des Leistungsempfängers und steht in § 13b UStG. Erbringt ein Unternehmen aus dem Ausland Ihnen als Unternehmer eine Dienstleistung, die in Deutschland steuerbar ist, stellt es keine deutsche Umsatzsteuer in Rechnung. Sie berechnen die Steuer selbst, ${H.pct(r, 0)} auf den Nettobetrag, und melden sie in Ihrer Voranmeldung an. Sind Sie regelbesteuert, ziehen Sie denselben Betrag im selben Zeitraum als Vorsteuer ab. Unterm Strich zahlen Sie nichts. Als Kleinunternehmer schulden Sie die Steuer ebenfalls, dürfen sie aber nicht abziehen. Bei einer Rechnung über ${H.eur(1500)} netto zahlen Sie dann ${H.eur(H.M.reverseCharge(1500, true, r).kleinunternehmerZahlt, 2)} an das Finanzamt und müssen dafür eine Voranmeldung abgeben. Typische Fälle sind Online-Werbung, Software-Abos, Provisionen von Plattformen und Subunternehmer aus anderen EU-Staaten. Unter Bauunternehmen gilt das Verfahren auch im Inland. Umgekehrt stellen Sie EU-Firmenkunden Rechnungen ohne deutsche Umsatzsteuer aus.`;
    },
    faqs: (H) => [
      { q: 'Warum zeigt meine Rechnung von einer irischen Werbeplattform keine Umsatzsteuer?', a: 'Die Werbeleistung gilt bei Unternehmern als dort erbracht, wo der Kunde sein Unternehmen betreibt, also in Deutschland. Der Anbieter sitzt im übrigen Gemeinschaftsgebiet, deshalb verlagert § 13b Abs. 1 UStG die Steuerschuld auf Sie. Die Plattform weist nur den Nettobetrag und den Hinweis auf die Steuerschuldnerschaft des Leistungsempfängers aus. Sie rechnen die deutsche Steuer aus und melden sie selbst an.' },
      { q: 'In welchem Monat melde ich die Steuer aus einer EU-Dienstleistung an?', a: 'Bei Dienstleistungen eines Unternehmers aus einem anderen EU-Staat entsteht die Steuer mit Ablauf des Voranmeldungszeitraums, in dem die Leistung ausgeführt wurde. Wann die Rechnung kommt oder wann Sie zahlen, spielt dafür keine Rolle. Ein Werbeabo für März gehört also in die Voranmeldung für März oder für das erste Quartal. Für Anbieter außerhalb der EU gilt dagegen der Rechnungszeitpunkt.' },
      { q: 'Muss ich als Kleinunternehmer wegen einer einzigen Rechnung eine Voranmeldung abgeben?', a: `Ja. Nach § 18 Abs. 4a UStG müssen auch Unternehmer, die nur Steuer nach § 13b schulden, Voranmeldungen abgeben. Das gilt aber nur für die Zeiträume, in denen tatsächlich solche Steuer anfällt. In Monaten oder Quartalen ohne Reverse-Charge-Einkauf melden Sie nichts. Die Steuer erscheint zusätzlich in der Jahreserklärung. Die Befreiung als Kleinunternehmer für Ihre eigenen Umsätze bleibt davon unberührt.` },
      { q: 'Gilt Reverse Charge, wenn ich als Grafikerin einen Handwerker beauftrage?', a: 'Nein. Bei Bauleistungen geht die Steuerschuld nach § 13b Abs. 5 UStG nur auf Kunden über, die selbst nachhaltig Bauleistungen erbringen. Eine Grafikerin, die ihr Büro renovieren lässt, bekommt eine normale Rechnung mit Umsatzsteuer und zieht diese als regelbesteuerte Unternehmerin als Vorsteuer ab. Der Handwerker prüft das anhand einer Bescheinigung des Finanzamts, die der Kunde vorlegt.' },
      { q: 'Was passiert, wenn ich den Reverse Charge vergesse?', a: 'Die Steuer ist trotzdem entstanden. Als regelbesteuerter Unternehmer korrigieren Sie die betroffene Voranmeldung und tragen Steuer und Vorsteuer nach. Weil sich beide Beträge aufheben, entsteht meist keine Nachzahlung. Als Kleinunternehmer schulden Sie die Steuer dagegen tatsächlich, und für verspätete Zahlungen können Säumniszuschläge oder Zinsen anfallen. Melden Sie die Korrektur von sich aus.' },
      { q: 'Brauche ich für Reverse Charge eine Umsatzsteuer-Identifikationsnummer?', a: `Für Ihre Steuerschuld als Empfänger nicht zwingend, denn die Steuer entsteht auch ohne Nummer. In der Praxis erkennen ausländische Anbieter Sie aber über die USt-IdNr. als Unternehmer und rechnen nur dann ohne eigene Steuer ab. Für Rechnungen an EU-Firmenkunden brauchen Sie sie in jedem Fall, weil beide Nummern auf die Rechnung gehören. Wie Sie die Nummer bekommen, steht auf der Seite ${H.a('umsatzsteuer-id', 'zur USt-IdNr.')}.` },
    ],
    body: (H) => {
      const r = H.M.J(2026).ust.regel;
      return `
<h2>Reverse Charge: das Prinzip</h2>
<p>Normalerweise schuldet der Unternehmer die Umsatzsteuer, der leistet. Er stellt sie in Rechnung und führt sie ab. ${H.src('ustg13b')} dreht das in bestimmten Fällen um: Der Kunde schuldet die Steuer. Der Gesetzgeber nennt das Steuerschuldnerschaft des Leistungsempfängers. Im Alltag heißt es Reverse Charge.</p>
<p>Der Grund ist praktisch. Ein Anbieter aus Dublin oder San Francisco soll sich nicht für jeden deutschen Kunden beim Finanzamt registrieren. Stattdessen meldet der deutsche Kunde die Steuer an. Ist er regelbesteuert, zieht er sie gleichzeitig als Vorsteuer ab. Für ihn ist der Vorgang dann ein Nullsummenspiel, das nur auf dem Papier stattfindet.</p>
<p>Voraussetzung ist, dass Sie als Kunde Unternehmer sind. Das sind Sie als Selbstständiger auch dann, wenn Sie die Kleinunternehmerregelung anwenden. Privatpersonen schulden nie Steuer nach § 13b.</p>

<h2>Typische Fälle für Selbstständige</h2>
<h3>Dienstleistungen von Unternehmen aus anderen EU-Staaten</h3>
<p>Kaufen Sie als Unternehmer eine Dienstleistung ein, gilt sie in der Regel dort als erbracht, wo Sie Ihr Unternehmen betreiben. Sitzt der Anbieter in einem anderen EU-Staat, schulden Sie die deutsche Steuer nach § 13b Abs. 1 UStG. Beispiele:</p>
<ul>
<li>Online-Werbung bei einer Plattform mit europäischem Sitz in Irland,</li>
<li>Provisionen und Gebühren von Marktplätzen und Vermittlungsplattformen mit Sitz in einem anderen EU-Staat,</li>
<li>Cloud-Speicher, Hosting oder Design-Software eines EU-Anbieters,</li>
<li>eine freie Übersetzerin in Spanien oder ein Entwickler in Polen, den Sie als Subunternehmer beauftragen.</li>
</ul>
<p>Die Steuer entsteht hier mit Ablauf des Voranmeldungszeitraums, in dem die Leistung ausgeführt wurde.</p>

<h3>Leistungen von Unternehmen außerhalb der EU</h3>
<p>Für Werklieferungen und Dienstleistungen eines im Ausland ansässigen Unternehmers, die nicht unter Abs. 1 fallen, gilt § 13b Abs. 2 Nr. 1 UStG. Das betrifft etwa ein Software-Abo eines Anbieters aus den USA oder eine Beratung durch eine Firma aus der Schweiz. Hier entsteht die Steuer mit Ausstellung der Rechnung, spätestens mit Ablauf des Monats nach der Leistung.</p>
<p>Ein Tipp aus der Praxis: Manche große Anbieter haben eine deutsche Gesellschaft oder sind in Deutschland registriert und berechnen deutsche Umsatzsteuer. Dann liegt kein Reverse Charge vor. Sie ziehen die ausgewiesene Steuer ganz normal als ${H.a('vorsteuerabzug', 'Vorsteuer')} ab. Maßgeblich ist, was auf der Rechnung steht und wer sie ausstellt.</p>

<h3>Bauleistungen unter Bauunternehmen</h3>
<p>Im Inland gilt Reverse Charge vor allem bei Bauleistungen nach § 13b Abs. 2 Nr. 4 UStG, also Herstellung, Instandsetzung, Änderung oder Beseitigung von Bauwerken. Die Steuer schuldet der Kunde aber nur, wenn er selbst nachhaltig Bauleistungen erbringt. Das weist er mit einer Bescheinigung des Finanzamts nach, die höchstens drei Jahre gilt. Ein selbstständiger Fliesenleger, der für einen Generalunternehmer arbeitet, schreibt also eine Rechnung ohne Steuer. Für Gebäudereinigung gilt eine ähnliche Regel. Planungs- und Überwachungsleistungen, etwa von Architekten, fallen nicht darunter.</p>

<h2>Was der Lieferant auf die Rechnung schreibt</h2>
<p>Der leistende Unternehmer weist keine deutsche Umsatzsteuer aus. Er schreibt den Nettobetrag und den Hinweis „Steuerschuldnerschaft des Leistungsempfängers“ auf die Rechnung. Bei grenzüberschreitenden Dienstleistungen innerhalb der EU gehören außerdem seine USt-IdNr. und Ihre USt-IdNr. darauf. Ausländische Anbieter schreiben oft die englische Fassung „reverse charge“. Fehlt der Hinweis, ändert das nichts an Ihrer Steuerschuld. Sie entsteht kraft Gesetzes.</p>
<p>Weist ein ausländischer Anbieter trotzdem deutsche Steuer aus, obwohl Sie sie nach § 13b schulden, dürfen Sie diese nicht als Vorsteuer abziehen. Lassen Sie die Rechnung berichtigen.</p>

<h2>Was Sie in der Voranmeldung eintragen</h2>
<p>Als Empfänger rechnen Sie die Steuer auf den Nettobetrag aus und tragen beides in Ihre ${H.a('umsatzsteuervoranmeldung', 'Umsatzsteuervoranmeldung')} ein. Der amtliche Vordruck in ${H.src('elster', 'ELSTER')} hat dafür einen eigenen Abschnitt „Leistungsempfänger als Steuerschuldner (§ 13b UStG)“. Dort trennen Sie zwei Gruppen:</p>
<ul>
<li>Dienstleistungen eines im übrigen Gemeinschaftsgebiet ansässigen Unternehmers nach § 13b Abs. 1,</li>
<li>andere Leistungen nach § 13b Abs. 2, etwa von Anbietern außerhalb der EU oder Bauleistungen.</li>
</ul>
<p>Sie geben jeweils die Bemessungsgrundlage an, die Steuer berechnet ELSTER mit. Sind Sie regelbesteuert, tragen Sie denselben Steuerbetrag zusätzlich bei den Vorsteuerbeträgen aus Leistungen im Sinne des § 13b UStG ein. Das erlaubt ${H.src('ustg15', '§ 15 Abs. 1 Satz 1 Nr. 4 UStG')}. Die genauen Kennzahlen entnehmen Sie dem Formular des jeweiligen Jahres.</p>
<p>Rechnungen in fremder Währung rechnen Sie in Euro um. Bewahren Sie die Rechnung auf, auch wenn sie keine Steuer ausweist: Sie belegt die Bemessungsgrundlage.</p>

<h2>Reverse Charge als Kleinunternehmer</h2>
<p>Hier liegt die häufigste Falle. Auch wenn Sie die ${H.a('kleinunternehmerregelung', 'Kleinunternehmerregelung')} nutzen, schulden Sie die Steuer nach § 13b. Den Vorsteuerabzug haben Sie aber nicht. Die Steuer wird für Sie zu echten Kosten. Zudem müssen Sie nach § 18 Abs. 4a UStG für jeden Zeitraum, in dem solche Steuer anfällt, eine Voranmeldung abgeben.</p>
${H.table(
  ['', 'Regelbesteuert', 'Kleinunternehmer'],
  [
    ['Rechnung des Anbieters, netto', H.eur(1500, 2), H.eur(1500, 2)],
    ['Umsatzsteuer, die Sie anmelden', H.eur(H.M.reverseCharge(1500, false, r).ust, 2), H.eur(H.M.reverseCharge(1500, true, r).ust, 2)],
    ['Gleichzeitig als Vorsteuer abziehbar', H.eur(H.M.reverseCharge(1500, false, r).vorsteuer, 2), H.eur(H.M.reverseCharge(1500, true, r).vorsteuer, 2)],
    ['<strong>Zahlung an das Finanzamt</strong>', '<strong>' + H.eur(H.M.reverseCharge(1500, false, r).zahllast, 2) + '</strong>', '<strong>' + H.eur(H.M.reverseCharge(1500, true, r).zahllast, 2) + '</strong>'],
    ['Gesamtkosten des Einkaufs', H.eur(1500 + H.M.reverseCharge(1500, false, r).zahllast, 2), H.eur(1500 + H.M.reverseCharge(1500, true, r).zahllast, 2)],
  ],
  'Werbeleistung einer EU-Plattform, Steuersatz ' + H.pct(r, 0),
  ['l', 'r', 'r'],
)}
<p>Der Kleinunternehmer zahlt also denselben Preis wie ein Privatkunde, der die Steuer im Bruttopreis trägt. Er muss sie nur selbst anmelden. Wer viel im Ausland einkauft, sollte das bei der Entscheidung für oder gegen die Kleinunternehmerregelung einrechnen. Auch bei Bauleistungen gilt die Steuerschuld für Kleinunternehmer, das stellt § 13b Abs. 5 UStG ausdrücklich klar.</p>

<h2>Wenn Sie selbst einen EU-Firmenkunden beliefern</h2>
<p>Der umgekehrte Fall betrifft viele Freelancer: Sie programmieren, texten oder beraten für ein Unternehmen in Frankreich oder den Niederlanden. Ihre Dienstleistung gilt dann in der Regel im Land des Kunden als erbracht. In Deutschland ist sie nicht steuerbar, der Kunde schuldet die Steuer in seinem Land.</p>
<ul>
<li><strong>Rechnung ohne deutsche Umsatzsteuer</strong>, mit dem Hinweis „Steuerschuldnerschaft des Leistungsempfängers“ und Ihrer USt-IdNr. sowie der des Kunden. So verlangt es § 14a Abs. 1 UStG.</li>
<li><strong>Frist:</strong> Die Rechnung ist bis zum 15. Tag des Monats auszustellen, der auf den Monat der Leistung folgt.</li>
<li><strong>USt-IdNr. des Kunden prüfen:</strong> Das geht online beim ${H.src('bzstUstid', 'Bundeszentralamt für Steuern')}. Speichern Sie das Ergebnis.</li>
<li><strong>Voranmeldung:</strong> Tragen Sie den Umsatz als nicht steuerbare Leistung im übrigen Gemeinschaftsgebiet ein.</li>
<li><strong>Zusammenfassende Meldung:</strong> Nach § 18a UStG melden Sie diese Umsätze vierteljährlich elektronisch an das Bundeszentralamt für Steuern, bis zum 25. Tag nach Ablauf des Quartals.</li>
</ul>
<p>Als Kleinunternehmer müssen Sie keine Zusammenfassende Meldung abgeben. § 18a Abs. 4 UStG nimmt Unternehmer aus, die § 19 Abs. 1 anwenden. Eine USt-IdNr. nach ${H.src('ustg27a')} brauchen Sie für EU-Geschäfte trotzdem.</p>

<h2>Häufige Fehler</h2>
<ul>
<li>Die Rechnung einer EU-Plattform wird nur als Betriebsausgabe gebucht, die Steuer nach § 13b fehlt in der Voranmeldung.</li>
<li>Der Kleinunternehmer glaubt, er sei von allem befreit, und meldet nichts an.</li>
<li>Die Steuer wird im Monat der Zahlung statt im Monat der Leistung angemeldet.</li>
<li>Steuer und Vorsteuer stehen in verschiedenen Zeiträumen, sodass eine scheinbare Nachzahlung entsteht.</li>
<li>Eine Rechnung an einen EU-Kunden enthält deutsche Steuer, obwohl die Leistung im Ausland steuerbar ist.</li>
<li>Die Zusammenfassende Meldung wird vergessen, obwohl die Voranmeldung den EU-Umsatz zeigt.</li>
</ul>
<p>Bei Bauleistungen, Lieferungen von Waren statt Dienstleistungen oder Anbietern mit deutscher Niederlassung wird die Abgrenzung schnell technisch. In solchen Fällen gibt ein Steuerberater oder das Finanzamt Sicherheit.</p>`;
    },
  },
  en: {
    slug: 'reverse-charge-germany',
    nav: 'Reverse charge',
    card: 'When you as the customer owe the VAT, and how to invoice business clients elsewhere in the EU.',
    title: 'Reverse Charge 2026: Invoices, VAT Return, Small Business',
    description: 'Reverse charge under s. 13b UStG for the self-employed: foreign suppliers, construction, invoice wording, the VAT return, small businesses and EU clients.',
    h1: 'Reverse Charge in Germany: when you owe your supplier’s VAT',
    intro: 'Under the reverse charge, you as the customer owe the VAT instead of your supplier. For freelancers in Germany it mostly applies to software, advertising and platform fees from abroad.',
    resume: (H) => {
      const r = H.M.J(2026).ust.regel;
      return `The reverse charge is called Steuerschuldnerschaft des Leistungsempfängers in German law and is set out in s. 13b of the VAT Act (UStG). When a foreign business supplies you, as a business, with a service that is taxable in Germany, it charges no German VAT. You work out the VAT yourself, ${H.pct(r, 0)} of the net amount, and declare it in your VAT advance return (Umsatzsteuer-Voranmeldung). If you charge VAT normally, you deduct the same amount as input VAT in the same period, so the net effect is zero. If you use the small-business exemption (Kleinunternehmerregelung), you still owe the VAT but cannot deduct it. On a ${H.eur(1500)} net invoice that means paying ${H.eur(H.M.reverseCharge(1500, true, r).kleinunternehmerZahlt, 2)} to the tax office and filing a return for that period. Typical cases are online ads, software subscriptions, platform commissions and subcontractors elsewhere in the EU. Between construction firms it applies domestically too. In the other direction, you invoice business clients in other EU countries without German VAT.`;
    },
    faqs: (H) => [
      { q: 'Why does my invoice from an Irish ad platform show no VAT?', a: 'For business customers, advertising is supplied where the customer runs the business, so in Germany. Because the platform is established in another EU country, s. 13b(1) UStG shifts the VAT liability to you. The platform invoices the net amount with a note such as "reverse charge". You calculate the German VAT and declare it yourself in your advance return.' },
      { q: 'In which month do I declare VAT on a service from an EU supplier?', a: 'For services from a business in another EU country, the VAT arises at the end of the return period in which the service was performed. The invoice date and the payment date do not matter. An ad subscription for March belongs in the March return or the first-quarter return. For suppliers outside the EU the invoice date decides instead, at the latest the end of the following month.' },
      { q: 'As a small business, must I file a VAT return because of one invoice?', a: 'Yes. Section 18(4a) UStG requires anyone who owes VAT only under s. 13b to file advance returns, but only for the periods in which such VAT actually arises. Months or quarters without a reverse charge purchase need no return. The amount also goes into your annual VAT return. Your exemption for your own sales is not affected by this.' },
      { q: 'Does the reverse charge apply when I hire a builder for my office?', a: 'No. For construction work, s. 13b(5) UStG shifts the liability only to customers who themselves provide construction services on a regular basis. A designer renovating an office gets a normal invoice with German VAT and, if she charges VAT herself, reclaims it as input VAT. The builder checks the status against a certificate from the tax office that the customer hands over.' },
      { q: 'What happens if I forget a reverse charge invoice?', a: 'The VAT is still due. If you charge VAT normally, you amend the return for that period and add both the VAT and the matching input VAT. As they cancel out, there is usually nothing extra to pay. As a small business you really do owe the money, and late payment can trigger late-payment surcharges or interest. Correct it on your own initiative.' },
      { q: 'Do I need a VAT ID number for the reverse charge?', a: `Not for the liability itself, which arises with or without a number. In practice, foreign suppliers identify you as a business through your VAT ID (USt-IdNr.) and only then invoice without their own VAT. For invoices to EU business clients you need it in any case, because both numbers must appear on the invoice. How to get one is explained on the ${H.a('umsatzsteuer-id', 'VAT ID number')} page.` },
    ],
    body: (H) => {
      const r = H.M.J(2026).ust.regel;
      return `
<h2>Reverse charge: the principle</h2>
<p>Normally the supplier owes the VAT: it charges the tax on the invoice and pays it to the tax office (<em>Finanzamt</em>). ${H.src('ustg13b')} turns this around in certain cases so that the customer owes the VAT. German law calls it <em>Steuerschuldnerschaft des Leistungsempfängers</em>, most people just say reverse charge.</p>
<p>The idea is practical. A supplier in Dublin or San Francisco should not have to register with a German tax office for every German customer. The German customer declares the VAT instead. If that customer charges VAT normally, it deducts the same amount as input VAT at once, so the whole exercise happens on paper only.</p>
<p>It applies only if you, the customer, are a business. As a self-employed person you are one, even if you use the small-business exemption (<em>Kleinunternehmerregelung</em>). Private individuals never owe VAT under s. 13b.</p>

<h2>Typical cases for freelancers</h2>
<h3>Services from businesses in other EU countries</h3>
<p>When you buy a service as a business, it is generally treated as supplied where you run your business. If the supplier is established in another EU country, you owe German VAT under s. 13b(1) UStG. Examples:</p>
<ul>
<li>online advertising bought from a platform with its European base in Ireland,</li>
<li>commissions and fees charged by marketplaces and booking platforms established in another EU country,</li>
<li>cloud storage, hosting or design software from an EU provider,</li>
<li>a freelance translator in Spain or a developer in Poland you hire as a subcontractor.</li>
</ul>
<p>In these cases the VAT arises at the end of the return period in which the service was performed.</p>

<h3>Services from businesses outside the EU</h3>
<p>Work and services by a business established abroad that do not fall under paragraph 1 are covered by s. 13b(2) no. 1 UStG. Think of a software subscription from a US company or consulting from a Swiss firm. Here the VAT arises when the invoice is issued, at the latest at the end of the month after the service.</p>
<p>One practical point: some large providers have a German company or a German VAT registration and charge German VAT. Then there is no reverse charge, and you reclaim the VAT shown as ordinary ${H.a('vorsteuerabzug', 'input VAT')}. What counts is what the invoice says and who issues it.</p>

<h3>Construction work between construction businesses</h3>
<p>Domestically, the main case is construction work under s. 13b(2) no. 4 UStG: building, repairing, altering or demolishing structures. The customer owes the VAT only if it provides construction services itself on a regular basis, proven by a certificate from the Finanzamt valid for no more than three years. A self-employed tiler working for a general contractor therefore invoices without VAT. Building cleaning follows a similar rule. Planning and supervision, such as an architect’s work, are excluded.</p>

<h2>What the supplier writes on the invoice</h2>
<p>The supplier shows no German VAT. It states the net amount and the note <em>Steuerschuldnerschaft des Leistungsempfängers</em>, or "reverse charge" on foreign invoices. For cross-border services within the EU, both its own VAT ID and yours belong on the invoice. A missing note does not change your liability, which arises by law.</p>
<p>If a foreign supplier shows German VAT although you owe it under s. 13b, you cannot reclaim that amount as input VAT. Ask for a corrected invoice.</p>

<h2>What you enter in the VAT advance return</h2>
<p>As the customer, you calculate the VAT on the net amount and report both in your ${H.a('umsatzsteuervoranmeldung', 'VAT advance return')}. The official form in ${H.src('elster', 'ELSTER')} has a separate section for the customer as the person liable for VAT under s. 13b UStG. It distinguishes two groups:</p>
<ul>
<li>services from a business established elsewhere in the EU under s. 13b(1),</li>
<li>other supplies under s. 13b(2), for instance from non-EU suppliers or construction work.</li>
</ul>
<p>You enter the net amount and ELSTER computes the VAT. If you charge VAT normally, you enter the same VAT again under input VAT from supplies within the meaning of s. 13b UStG, as allowed by ${H.src('ustg15', 's. 15(1) no. 4 UStG')}. Take the exact box numbers from that year’s form.</p>
<p>Convert invoices in a foreign currency into euros. Keep the invoice even though it shows no VAT, since it proves the amount you declared.</p>

<h2>Reverse charge as a small business</h2>
<p>This is the classic trap for expats who chose the ${H.a('kleinunternehmerregelung', 'small-business exemption')}. You still owe VAT under s. 13b, but you have no input VAT deduction, so the VAT becomes a real cost. On top of that, s. 18(4a) UStG requires an advance return for every period in which such VAT arises.</p>
${H.table(
  ['', 'Standard VAT payer', 'Small business'],
  [
    ['Supplier invoice, net', H.eur(1500, 2), H.eur(1500, 2)],
    ['VAT you declare', H.eur(H.M.reverseCharge(1500, false, r).ust, 2), H.eur(H.M.reverseCharge(1500, true, r).ust, 2)],
    ['Reclaimable as input VAT at the same time', H.eur(H.M.reverseCharge(1500, false, r).vorsteuer, 2), H.eur(H.M.reverseCharge(1500, true, r).vorsteuer, 2)],
    ['<strong>Payment to the Finanzamt</strong>', '<strong>' + H.eur(H.M.reverseCharge(1500, false, r).zahllast, 2) + '</strong>', '<strong>' + H.eur(H.M.reverseCharge(1500, true, r).zahllast, 2) + '</strong>'],
    ['Total cost of the purchase', H.eur(1500 + H.M.reverseCharge(1500, false, r).zahllast, 2), H.eur(1500 + H.M.reverseCharge(1500, true, r).zahllast, 2)],
  ],
  'Advertising from an EU platform, VAT rate ' + H.pct(r, 0),
  ['l', 'r', 'r'],
)}
<p>So a small business ends up paying what a private customer pays in a gross price, only it has to declare the VAT itself. If you buy a lot of services from abroad, factor this into the choice for or against the exemption. For construction work, s. 13b(5) UStG states expressly that small businesses are liable too.</p>

<h2>Invoicing a business client in another EU country</h2>
<p>The reverse situation is common for freelancers: you code, write or consult for a company in France or the Netherlands. Your service is then generally supplied in the client’s country. It is not taxable in Germany, and the client accounts for VAT at home.</p>
<ul>
<li><strong>Invoice without German VAT</strong>, with the note <em>Steuerschuldnerschaft des Leistungsempfängers</em> and both your VAT ID and the client’s, as s. 14a(1) UStG requires.</li>
<li><strong>Deadline:</strong> issue the invoice by the 15th day of the month after the month of the service.</li>
<li><strong>Check the client’s VAT ID</strong> online with the ${H.src('bzstUstid', 'Federal Central Tax Office (BZSt)')} and keep the result.</li>
<li><strong>Advance return:</strong> report the amount as a non-taxable service supplied elsewhere in the EU.</li>
<li><strong>EC sales list</strong> (<em>Zusammenfassende Meldung</em>): under s. 18a UStG you report these sales electronically to the BZSt each quarter, by the 25th day after the quarter ends.</li>
</ul>
<p>Small businesses do not file an EC sales list, as s. 18a(4) UStG excludes anyone applying s. 19(1). You still need a VAT ID under ${H.src('ustg27a')} for EU business.</p>

<h2>Common mistakes</h2>
<ul>
<li>Booking an EU platform invoice only as an expense and leaving the s. 13b VAT out of the return.</li>
<li>Assuming the small-business exemption covers everything and declaring nothing.</li>
<li>Declaring in the month of payment instead of the month of the service.</li>
<li>Putting the VAT and the input VAT in different periods, which creates an apparent payment.</li>
<li>Charging German VAT to an EU business client although the service is taxable abroad.</li>
<li>Forgetting the EC sales list even though the advance return shows EU sales.</li>
</ul>
<p>With construction work, goods rather than services, or suppliers with a German branch, the line gets technical quickly. In those cases a tax adviser (<em>Steuerberater</em>) or the Finanzamt gives you certainty.</p>`;
    },
  },
});
