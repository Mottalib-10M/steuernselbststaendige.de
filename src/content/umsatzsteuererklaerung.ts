import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Beispieljahr eines Quartalszahlers (Annahmen des Beispiels, keine Gesetzeswerte):
// Nettoumsätze zu 19 % und Vorsteuer je Quartal, dazu zwei Korrekturen, die erst beim Jahresabschluss auffallen.
const Q = [[12_000, 7e2], [14_000, 9e2], [11_000, 6.5e2], [16_000, 1.1e3]] as const;
const NACH_UMSATZ = 2_000, NACH_VST = 1.9e2;

function bsp(H: Helpers) {
  const quartale = Q.map(([u, v]) => H.M.zahllast(u, 0, v));
  const summeVa = quartale.reduce((s, z) => s + z.zahllast, 0);
  const umsatz = Q.reduce((s, [u]) => s + u, 0) + NACH_UMSATZ;
  const vst = Q.reduce((s, [, v]) => s + v, 0) + NACH_VST;
  const jahr = H.M.zahllast(umsatz, 0, vst);
  return { quartale, summeVa, jahr, umsatz, vst, diff: +(jahr.zahllast - summeVa).toFixed(2) };
}

export default defineGuide({
  id: 'umsatzsteuererklaerung',
  group: 'ust',
  order: 50,
  mini: 'va',
  related: ['umsatzsteuervoranmeldung', 'kleinunternehmerregelung', 'steuererklaerung', 'home'],
  sources: ['ustg18', 'ustg19', 'ao149', 'ao152', 'elster'],
  de: {
    slug: 'umsatzsteuererklaerung',
    nav: 'Umsatzsteuererklärung',
    card: 'Jahreserklärung, Abgleich mit den Voranmeldungen und Abschlusszahlung.',
    title: 'Umsatzsteuererklärung 2026: Pflicht, Frist und Abgleich',
    description: 'Umsatzsteuererklärung 2026: wer abgeben muss, Regeln für Kleinunternehmer, Fristen wie bei der Einkommensteuer, Abgleich mit Voranmeldungen, Abschlusszahlung.',
    h1: 'Umsatzsteuererklärung für Selbstständige',
    intro: 'Die Umsatzsteuererklärung fasst das ganze Kalenderjahr zusammen und gleicht es mit Ihren Voranmeldungen ab. Der Rechner zeigt, in welchem Rhythmus Sie danach voranmelden.',
    resume: (H) => {
      const f26 = H.M.J(2026).fristen, f27 = H.M.J(2027).fristen;
      return `<p>Die Umsatzsteuererklärung ist nach § 18 Abs. 3 UStG eine Steueranmeldung für das Kalenderjahr: Sie berechnen die Jahressteuer oder den Überschuss selbst und übermitteln die Erklärung elektronisch über ELSTER. Pflichtig ist jeder Unternehmer, der Umsatzsteuer abführt, auch wer von Voranmeldungen befreit ist. Kleinunternehmer sind seit der Reform des § 19 UStG ab 2025 von den Erklärungspflichten des § 18 Abs. 1 bis 4 ausgenommen. Sie geben eine Jahreserklärung nur ab, wenn das Finanzamt sie dazu auffordert oder wenn sie etwa als Empfänger einer Reverse-Charge-Leistung Steuer schulden. Die Frist entspricht der Einkommensteuer: für ${f26.veranlagungsjahr} der ${H.date(f26.ohne_berater)}, für ${f27.veranlagungsjahr} der ${H.date(f27.ohne_berater)}, mit Steuerberater später. Weicht die Jahressteuer von der Summe der Vorauszahlungen ab, ist die Nachzahlung einen Monat nach Eingang der Erklärung fällig. Ein Überschuss zu Ihren Gunsten wird erstattet.</p>`;
    },
    body: (H) => {
      const b = bsp(H); const f26 = H.M.J(2026).fristen, f27 = H.M.J(2027).fristen;
      return `<h2>Was die Umsatzsteuererklärung ist</h2>
<p>Während des Jahres melden Sie die Umsatzsteuer monatlich oder vierteljährlich in der ${H.a('umsatzsteuervoranmeldung', 'Umsatzsteuervoranmeldung')} an. Diese Beträge sind Vorauszahlungen. Erst die Jahreserklärung legt die Steuer des Kalenderjahres fest, das nach § 16 Abs. 1 UStG der Besteuerungszeitraum ist. ${H.src('ustg18', '§ 18 Abs. 3 UStG')} nennt sie eine Steueranmeldung: Sie rechnen die Steuer selbst aus, das Finanzamt erlässt in der Regel keinen eigenen Bescheid, solange es Ihrer Rechnung folgt.</p>
<p>Die Erklärung geht als Datensatz über ${H.src('elster', 'ELSTER')} an das Finanzamt. Papier ist nur auf Antrag in Härtefällen erlaubt und muss dann eigenhändig unterschrieben sein. Die Jahressteuer bestimmt zugleich, ob Sie im Folgejahr monatlich oder vierteljährlich voranmelden. Der Rechner oben zeigt das Ergebnis für Ihre Zahl.</p>

<h2>Wer die Umsatzsteuererklärung abgeben muss</h2>
<p>Jeder Unternehmer, dessen Umsätze der Regelbesteuerung unterliegen, gibt sie ab. Das gilt auch, wenn das Finanzamt Sie wegen einer Jahressteuer bis ${H.eur(H.M.J(2026).ustva.befreiung_bis)} von den Voranmeldungen befreit hat, und auch in einem Jahr mit Überschuss zu Ihren Gunsten.</p>
<p>Für ${H.a('kleinunternehmerregelung', 'Kleinunternehmer')} gilt seit 2025 etwas anderes. ${H.src('ustg19', '§ 19 Abs. 1 Satz 2 UStG')} erklärt die Erklärungspflichten des § 18 Abs. 1 bis 4 für nicht anwendbar. Wer die Kleinunternehmerregelung nutzt, gibt also grundsätzlich weder Voranmeldungen noch eine Jahreserklärung ab. Zwei Ausnahmen nennt das Gesetz:</p>
<ul>
<li>Das Finanzamt fordert Sie zur Abgabe auf (§ 149 Abs. 1 Satz 2 AO).</li>
<li>Sie schulden Steuer nach § 18 Abs. 4a UStG, etwa als Leistungsempfänger im Reverse-Charge-Verfahren (§ 13b Abs. 5) oder für einen innergemeinschaftlichen Erwerb. Dann melden Sie diese Steuer in den betroffenen Zeiträumen an und geben auch die Jahreserklärung ab.</li>
</ul>
<p>Haben Sie die Grenzen des § 19 überschritten oder auf die Regelung verzichtet, sind Sie ab diesem Zeitpunkt regulär erklärungspflichtig.</p>

<h2>Fristen der Umsatzsteuererklärung</h2>
<p>Es gelten dieselben Fristen wie für die Einkommensteuer (${H.src('ao149', '§ 149 AO')}):</p>
${H.table(['Kalenderjahr', 'ohne Steuerberater', 'mit Steuerberater'], [
  [String(f26.veranlagungsjahr), H.date(f26.ohne_berater), H.date(f26.mit_berater)],
  [String(f27.veranlagungsjahr), H.date(f27.ohne_berater), H.date(f27.mit_berater)],
], undefined, ['l', 'r', 'r'])}
<p>Endet Ihre Tätigkeit im Laufe des Jahres, tritt dieser Teil des Jahres an die Stelle des Kalenderjahres (§ 16 Abs. 3 UStG). Die Erklärung ist dann nach § 18 Abs. 3 Satz 2 UStG binnen einem Monat nach Ablauf dieses kürzeren Zeitraums zu übermitteln. Wer zu spät abgibt, riskiert einen ${H.src('ao152', 'Verspätungszuschlag')}, berechnet auf die Steuer abzüglich der Vorauszahlungen. Einzelheiten finden Sie bei der ${H.a('steuererklaerung', 'Steuererklärung für Selbstständige')}.</p>

<h2>So bereiten Sie die Erklärung vor</h2>
<ol>
<li>Summieren Sie die Nettoumsätze des Jahres getrennt nach Steuersatz. Steuerfreie Umsätze und Leistungen ins Ausland stehen in eigenen Zeilen.</li>
<li>Prüfen Sie jede Eingangsrechnung, aus der Sie Vorsteuer ziehen: Pflichtangaben, Leistung im richtigen Jahr, betriebliche Veranlassung.</li>
<li>Erfassen Sie Leistungen, für die Sie selbst Steuer schulden, etwa aus dem EU-Ausland, auf beiden Seiten.</li>
<li>Stellen Sie die Summe der angemeldeten Vorauszahlungen gegenüber. ELSTER zeigt die verbleibende Nachzahlung oder Erstattung an.</li>
<li>Planen Sie die Nachzahlung ein: Sie wird einen Monat nach Abgabe fällig, nicht erst mit einem Bescheid.</li>
</ol>
<p>Wer das Jahr laufend sauber gebucht hat, braucht dafür selten mehr als einen Nachmittag. Aufwendig wird es meist nur, wenn Rechnungen fehlen oder Zeiträume vertauscht wurden.</p>

<h2>Abgleich mit den Voranmeldungen: ein Beispiel</h2>
<p>Ein Quartalszahler hat vier Voranmeldungen abgegeben. Beim Jahresabschluss fallen zwei Dinge auf: Eine Dezemberrechnung über ${H.eur(NACH_UMSATZ)} netto wurde erst im Januar gebucht, gehört bei Soll-Versteuerung aber ins alte Jahr. Und eine Eingangsrechnung mit ${H.eur(NACH_VST)} Vorsteuer wurde nie erfasst.</p>
${H.table(['Zeitraum', 'Umsatzsteuer', 'Vorsteuer', 'Zahllast'], [
  ...b.quartale.map((z, i) => [`Quartal ${i + 1}`, H.eur(z.ust, 2), H.eur(z.vorsteuer, 2), H.eur(z.zahllast, 2)]),
  ['Summe Voranmeldungen', '', '', H.eur(b.summeVa, 2)],
  ['Jahreserklärung', H.eur(b.jahr.ust, 2), H.eur(b.jahr.vorsteuer, 2), H.eur(b.jahr.zahllast, 2)],
  ['Abschlusszahlung', '', '', H.eur(b.diff, 2)],
], `Umsatzsteuer zu ${H.pct(H.M.J(2026).ust.regel, 0)}, Beispielwerte`, ['l', 'r', 'r', 'r'])}
<p>Die nachgeholte Rechnung erhöht die Umsatzsteuer um ${H.eur(H.M.zahllast(NACH_UMSATZ, 0, 0).ust, 2)}, die vergessene Vorsteuer mindert sie um ${H.eur(NACH_VST, 2)}. Übrig bleiben ${H.eur(b.diff, 2)}, die Sie mit der Jahreserklärung nachzahlen. Solche Nachträge sind der eigentliche Zweck der Jahreserklärung: Sie fasst das Jahr mit allen Belegen zusammen, auch mit denen, die bei den Voranmeldungen noch fehlten. Hatten Sie eine Dauerfristverlängerung als Monatszahler, ist die Sondervorauszahlung schon in der Dezembermeldung verrechnet und taucht im Abgleich nicht noch einmal auf.</p>

<h2>Abschlusszahlung und Erstattung</h2>
<p>Ergibt die Jahreserklärung mehr als die Summe der Vorauszahlungen, ist der Unterschied einen Monat nach Eingang der Erklärung beim Finanzamt fällig (§ 18 Abs. 4 Satz 1 UStG). Ein Bescheid ist dafür nicht nötig. Setzt das Finanzamt die Steuer abweichend fest, etwa weil es Vorsteuer streicht, wird der Unterschied einen Monat nach Bekanntgabe des Bescheids fällig. Ergibt sich weniger, erstattet das Finanzamt den Unterschied.</p>

<h2>Typische Fehler</h2>
<ul>
<li>Umsätze im falschen Jahr: Bei Soll-Versteuerung zählt der Monat der Leistung, bei ${H.a('ist-versteuerung', 'Ist-Versteuerung')} der Zahlungseingang. Rechnungen rund um den Jahreswechsel sind die häufigste Quelle für Abweichungen.</li>
<li>Vorsteuer ohne ordnungsgemäße Rechnung oder aus privaten Ausgaben.</li>
<li>Reverse-Charge-Leistungen nur einseitig erfasst: Die geschuldete Steuer und die gleich hohe Vorsteuer gehören beide in die Erklärung.</li>
<li>Erklärte Umsätze passen nicht zu den Betriebseinnahmen der EÜR. Unterschiede sind möglich, etwa durch Ist-Zahlungen um den Jahreswechsel, sollten sich aber erklären lassen.</li>
<li>Der Wechsel aus der Kleinunternehmerregelung wird übersehen, weil die Umsatzgrenze unterjährig überschritten wurde.</li>
</ul>`;
    },
    faqs: (H) => [
      { q: 'Muss ich als Kleinunternehmer eine Umsatzsteuererklärung abgeben?', a: 'Grundsätzlich nicht mehr. Seit 2025 nimmt § 19 Abs. 1 Satz 2 UStG Kleinunternehmer von den Erklärungspflichten des § 18 Abs. 1 bis 4 aus. Eine Jahreserklärung wird nur fällig, wenn das Finanzamt Sie auffordert oder wenn Sie Steuer nach § 18 Abs. 4a schulden, zum Beispiel als Empfänger einer Leistung im Reverse-Charge-Verfahren.' },
      { q: 'Warum weicht meine Jahreserklärung von der Summe der Voranmeldungen ab?', a: 'Meist wegen Nachbuchungen: Rechnungen, die dem falschen Zeitraum zugeordnet wurden, nachträglich erhaltene Eingangsrechnungen, Gutschriften oder Forderungsausfälle. Die Jahreserklärung rechnet das ganze Jahr neu und ersetzt die Vorauszahlungen. Kleine Abweichungen sind normal, größere sollten Sie mit Ihrer Buchhaltung belegen können, falls das Finanzamt nachfragt.' },
      { q: 'Wann muss ich die Abschlusszahlung leisten?', a: 'Einen Monat nach Eingang der Erklärung beim Finanzamt, ohne dass ein Bescheid abgewartet wird (§ 18 Abs. 4 Satz 1 UStG). Übermitteln Sie die Erklärung am 15. Mai, ist der Betrag am 15. Juni fällig. Weicht das Finanzamt später von Ihrer Berechnung ab, gilt für den weiteren Unterschied ein Monat nach Bekanntgabe des Bescheids.' },
      { q: 'Gilt für die Umsatzsteuererklärung die längere Frist mit Steuerberater?', a: `Ja. Die Fristen aus § 149 AO gelten für alle Jahressteuererklärungen, also auch für die Umsatzsteuer. Erstellt ein Steuerberater die Erklärung, gilt die längere Frist, für das Jahr ${H.M.J(2027).fristen.veranlagungsjahr} also der ${H.date(H.M.J(2027).fristen.mit_berater)}. Die Voranmeldungen bleiben davon unberührt, sie laufen ohne Verlängerung weiter.` },
      { q: 'Was gilt, wenn ich meine Tätigkeit im Laufe des Jahres aufgebe?', a: 'Dann ist nur der Teil des Jahres bis zur Aufgabe der Besteuerungszeitraum. Für diesen kürzeren Zeitraum verlangt § 18 Abs. 3 Satz 2 UStG die Erklärung binnen einem Monat nach seinem Ende, also deutlich früher als die normale Frist. Planen Sie die Abgabe deshalb zusammen mit der Abmeldung des Gewerbes oder der Tätigkeit.' },
      { q: 'Kann ich eine abgegebene Umsatzsteuererklärung noch korrigieren?', a: 'Ja, über ELSTER übermitteln Sie eine berichtigte Erklärung für dasselbe Jahr. Sie ersetzt die frühere vollständig, tragen Sie also alle Werte erneut ein, nicht nur die Änderung. Stellen Sie nachträglich fest, dass zu wenig Steuer erklärt wurde, korrigieren Sie das zügig. Zu Ihren Gunsten geht das, solange die Festsetzung noch änderbar ist.' },
    ],
  },
  en: {
    slug: 'annual-vat-return',
    nav: 'Annual VAT return',
    card: 'Annual return, reconciliation with advance returns and final payment.',
    title: 'Annual VAT return 2026: who files, deadlines, balancing',
    description: 'Annual VAT return 2026 in Germany (Umsatzsteuererklärung): who must file, the small-business rule, deadlines, reconciling advance returns and the final payment.',
    h1: 'Annual VAT return for the self-employed',
    intro: 'The annual VAT return (Umsatzsteuererklärung) covers the whole calendar year and squares it with your advance returns. The calculator shows how often you file afterwards.',
    resume: (H) => {
      const f26 = H.M.J(2026).fristen, f27 = H.M.J(2027).fristen;
      return `<p>Under s. 18(3) of the German VAT Act the annual VAT return (Umsatzsteuererklärung) is a self-assessment for the calendar year: you calculate the VAT for the year, or the refund due to you, and file it electronically through ELSTER. Every business that charges VAT must file it, including those released from advance returns. Since the reform of s. 19 that took effect in 2025, small businesses using the exemption (Kleinunternehmer) are outside the filing duties of s. 18(1) to (4). They file an annual return only if the tax office (Finanzamt) asks for one, or if they owe VAT themselves, for example as recipients of a reverse-charge service. The deadline matches income tax: ${H.date(f26.ohne_berater)} for ${f26.veranlagungsjahr} and ${H.date(f27.ohne_berater)} for ${f27.veranlagungsjahr}, later with a tax adviser. If the annual figure exceeds your advance payments, the balance is due one month after the return reaches the office. A surplus in your favour is refunded.</p>`;
    },
    body: (H) => {
      const b = bsp(H); const f26 = H.M.J(2026).fristen, f27 = H.M.J(2027).fristen;
      return `<h2>What the annual VAT return is</h2>
<p>During the year you declare VAT monthly or quarterly on the ${H.a('umsatzsteuervoranmeldung', 'VAT advance return')}. Those amounts are only prepayments. The annual return fixes the VAT for the calendar year, which s. 16(1) of the VAT Act makes the tax period. ${H.src('ustg18', 'Section 18(3) VAT Act')} treats it as a self-assessment (Steueranmeldung): you work out the figure, and as long as the Finanzamt agrees with it, it normally issues no separate assessment.</p>
<p>The return goes to the tax office as a data record through ${H.src('elster', 'ELSTER')}. Paper is only allowed on request in cases of hardship and must then be signed by hand. The annual VAT also decides whether you file monthly or quarterly next year, which is what the calculator above works out from your figure.</p>

<h2>Who has to file</h2>
<p>Every business whose sales are taxed under the normal rules files one. That includes businesses the office has released from advance returns because their annual VAT was ${H.eur(H.M.J(2026).ustva.befreiung_bis)} or less, and years that end with a refund in your favour.</p>
<p>${H.a('kleinunternehmerregelung', 'Small businesses under the exemption')} are treated differently since 2025. ${H.src('ustg19', 'Section 19(1) sentence 2 VAT Act')} switches off the filing duties of s. 18(1) to (4) for them. As a rule, a Kleinunternehmer files neither advance returns nor an annual return. The Act keeps two exceptions:</p>
<ul>
<li>The Finanzamt asks you to file (§ 149(1) sentence 2 Fiscal Code).</li>
<li>You owe VAT under s. 18(4a), for instance as the recipient of a reverse-charge service (s. 13b(5)) or on an intra-EU acquisition. You then declare that VAT for the periods concerned and also file the annual return.</li>
</ul>
<p>Once you exceed the s. 19 thresholds or waive the exemption, the normal filing duties apply from that point.</p>

<h2>Deadlines for the annual VAT return</h2>
<p>The deadlines are the same as for income tax (${H.src('ao149', '§ 149 Fiscal Code')}):</p>
${H.table(['Calendar year', 'without adviser', 'with tax adviser'], [
  [String(f26.veranlagungsjahr), H.date(f26.ohne_berater), H.date(f26.mit_berater)],
  [String(f27.veranlagungsjahr), H.date(f27.ohne_berater), H.date(f27.mit_berater)],
], undefined, ['l', 'r', 'r'])}
<p>If you stop trading during the year, that part of the year replaces the calendar year (s. 16(3) VAT Act). Section 18(3) sentence 2 then requires the return within one month after that shorter period ends. Filing late can trigger a ${H.src('ao152', 'late-filing surcharge')}, based on the VAT minus your prepayments. More on that under ${H.a('steuererklaerung', 'tax return for the self-employed')}.</p>

<h2>Preparing the return</h2>
<ol>
<li>Add up the year's net sales separately for each VAT rate. Exempt sales and services supplied abroad go on their own lines.</li>
<li>Check every purchase invoice you claim input VAT on: mandatory details, supply in the right year, business purpose.</li>
<li>Record services on which you owe the VAT yourself, for example from other EU countries, on both sides.</li>
<li>Compare with the total of the prepayments you declared. ELSTER shows the remaining balance to pay or the refund.</li>
<li>Set money aside: the balance falls due one month after filing, not when an assessment arrives.</li>
</ol>
<p>If your books were kept up during the year, this rarely takes more than an afternoon. It gets laborious mostly when invoices are missing or periods were mixed up.</p>

<h2>Reconciling with the advance returns: an example</h2>
<p>A quarterly filer has sent four advance returns. While closing the year, two things come up: a December invoice for ${H.eur(NACH_UMSATZ)} net was only booked in January, but on the accrual basis it belongs to the old year. And a purchase invoice carrying ${H.eur(NACH_VST)} of input VAT was never recorded.</p>
${H.table(['Period', 'Output VAT', 'Input VAT', 'Amount due'], [
  ...b.quartale.map((z, i) => [`Quarter ${i + 1}`, H.eur(z.ust, 2), H.eur(z.vorsteuer, 2), H.eur(z.zahllast, 2)]),
  ['Total advance returns', '', '', H.eur(b.summeVa, 2)],
  ['Annual return', H.eur(b.jahr.ust, 2), H.eur(b.jahr.vorsteuer, 2), H.eur(b.jahr.zahllast, 2)],
  ['Balance to pay', '', '', H.eur(b.diff, 2)],
], `VAT at ${H.pct(H.M.J(2026).ust.regel, 0)}, example figures`, ['l', 'r', 'r', 'r'])}
<p>The late invoice adds ${H.eur(H.M.zahllast(NACH_UMSATZ, 0, 0).ust, 2)} of VAT, the forgotten input VAT takes off ${H.eur(NACH_VST, 2)}. That leaves ${H.eur(b.diff, 2)} to pay with the annual return. If you are a monthly filer with a permanent extension, the special prepayment has already been offset in the December return and does not appear again here.</p>

<h2>Final payment or refund</h2>
<p>If the annual return shows more than the total of your prepayments, the difference is due one month after the return reaches the Finanzamt (s. 18(4) sentence 1 VAT Act). You do not wait for an assessment. If the office sets a different figure, for example by disallowing input VAT, the extra amount is due one month after the assessment is issued. If the return shows less, the office refunds the difference.</p>

<h2>Common mistakes</h2>
<ul>
<li>Sales in the wrong year: on the accrual basis the month of supply counts, under ${H.a('ist-versteuerung', 'cash accounting')} the date of payment. Invoices around New Year cause most mismatches.</li>
<li>Input VAT claimed without a proper invoice, or on private spending.</li>
<li>Reverse-charge services recorded on one side only: the VAT you owe and the equal input VAT both belong on the return.</li>
<li>Declared sales that do not match the business income in your cash-basis accounts (EÜR). Differences can be legitimate, for example payments around year end, but you should be able to explain them.</li>
<li>Missing the switch out of the small-business exemption after crossing the turnover limit during the year.</li>
</ul>`;
    },
    faqs: (H) => [
      { q: 'Do I file an annual VAT return as a Kleinunternehmer?', a: 'As a rule, no longer. Since 2025, s. 19(1) sentence 2 VAT Act takes small businesses out of the filing duties in s. 18(1) to (4). You only file an annual return if the Finanzamt asks you to, or if you owe VAT under s. 18(4a), for example as the recipient of a reverse-charge service.' },
      { q: 'Why does my annual return differ from the total of my advance returns?', a: 'Usually because of late entries: invoices placed in the wrong period, purchase invoices received afterwards, credit notes or bad debts. The annual return recalculates the full year and replaces the prepayments. Small differences are normal. Larger ones should be traceable in your books in case the tax office asks.' },
      { q: 'When is the final payment due?', a: 'One month after the return reaches the Finanzamt, without waiting for an assessment (s. 18(4) sentence 1 VAT Act). File on 15 May and the balance is due on 15 June. If the office later departs from your figures, any further difference is due one month after its assessment is issued.' },
      { q: 'Does the longer deadline with a tax adviser apply to the VAT return?', a: `Yes. The deadlines in § 149 Fiscal Code apply to all annual tax returns, VAT included. If a tax adviser prepares the return, the later date applies, which for ${H.M.J(2027).fristen.veranlagungsjahr} is ${H.date(H.M.J(2027).fristen.mit_berater)}. Advance returns are not affected and keep their usual deadlines.` },
      { q: 'What if I stop trading part-way through the year?', a: 'Then only the part of the year up to the end of your business is the tax period. For that shorter period, s. 18(3) sentence 2 VAT Act requires the return within one month after it ends, which is much earlier than the normal deadline. Plan the filing together with deregistering your business.' },
      { q: 'Can I correct an annual VAT return I have already filed?', a: 'Yes, you send a corrected return for the same year through ELSTER. It replaces the earlier one in full, so enter every figure again, not just the change. If you find that too little VAT was declared, correct it promptly. Corrections in your favour work as long as the assessment can still be changed.' },
    ],
  },
});
