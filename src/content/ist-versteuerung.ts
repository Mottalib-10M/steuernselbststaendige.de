import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Beispielrechnung (Annahme des Beispiels, kein Gesetzeswert).
const RECHNUNG = 10_000;
const g = (H: Helpers) => H.M.J(2026).ist_grenze;
const satz = (H: Helpers) => H.M.J(2026).ust.regel;

export default defineGuide({
  id: 'ist-versteuerung',
  group: 'ust',
  order: 60,
  mini: 'ist',
  tool: 'mini',
  related: ['umsatzsteuervoranmeldung', 'vorsteuerabzug', 'freiberufler', 'home'],
  sources: ['ustg20', 'ustg15', 'ustg19'],
  de: {
    slug: 'ist-versteuerung',
    nav: 'Umsatzsteuer erst bei Zahlung (Ist)',
    card: 'Umsatzsteuer erst zahlen, wenn der Kunde gezahlt hat.',
    title: 'Ist-Versteuerung 2026: Grenze, Antrag und Liquiditätsvorteil',
    description: 'Ist-Versteuerung 2026 nach § 20 UStG: Umsatzsteuer erst bei Zahlungseingang, Umsatzgrenze, Freiberufler, Antrag, Vorsteuer, Wechsel von der Soll-Versteuerung.',
    h1: 'Ist-Versteuerung: Umsatzsteuer nach Zahlungseingang',
    intro: 'Bei der Ist-Versteuerung schulden Sie die Umsatzsteuer erst, wenn Ihr Kunde bezahlt hat. Der Rechner prüft, ob Sie sie beantragen können, und zeigt den Vorteil für Ihre Kasse.',
    resume: (H) => `Ohne Antrag berechnen Unternehmer die Umsatzsteuer nach vereinbarten Entgelten (Soll-Versteuerung, § 16 Abs. 1 UStG): Die Steuer entsteht mit Ablauf des Voranmeldungszeitraums, in dem die Leistung ausgeführt wurde, auch wenn die Rechnung noch offen ist. Bei der Ist-Versteuerung nach § 20 UStG entsteht sie erst mit Ablauf des Zeitraums, in dem das Geld eingeht (§ 13 Abs. 1 Nr. 1 Buchst. b UStG). Das Finanzamt gestattet sie auf Antrag, wenn der Gesamtumsatz des Vorjahres höchstens ${H.eur(g(H))} betrug, wenn Sie von der Buchführungspflicht befreit sind oder soweit Sie Umsätze als Freiberufler ausführen. Der Vorteil: Bei ${H.eur(RECHNUNG)} offenen Nettorechnungen strecken Sie ${H.eur(H.M.istVorteil(RECHNUNG, satz(H)))} Umsatzsteuer nicht vor. Die Vorsteuer ändert sich nicht: Sie ziehen sie weiter ab, sobald die Leistung erbracht ist und die Rechnung vorliegt, unabhängig von Ihrer Zahlung.`,
    body: (H) => `<h2>Ist-Versteuerung und Soll-Versteuerung im Vergleich</h2>
<p>Der Unterschied betrifft nur den Zeitpunkt. Die Höhe der Umsatzsteuer bleibt gleich.</p>
${H.table(['', 'Soll-Versteuerung', 'Ist-Versteuerung'], [
  ['Steuer entsteht', 'mit Ablauf des Zeitraums der Leistung', 'mit Ablauf des Zeitraums der Zahlung'],
  ['Offene Rechnungen', 'Steuer schon fällig', 'noch keine Steuer'],
  ['Forderungsausfall', 'Steuer wird später berichtigt', 'nie gezahlt'],
  ['Vorsteuer', 'bei Leistung und Rechnung', 'bei Leistung und Rechnung'],
], undefined, ['l', 'l', 'l'])}
<h2>Wer die Ist-Versteuerung beantragen kann</h2>
<p>${H.src('ustg20', '§ 20 UStG')} nennt drei Wege für Selbstständige: ein Gesamtumsatz im Vorjahr bis ${H.eur(g(H))}, eine Befreiung von der Buchführungspflicht nach § 148 AO oder Umsätze aus einem freien Beruf im Sinne des § 18 Abs. 1 Nr. 1 EStG. Für ${H.a('freiberufler', 'Freiberufler')} gilt also keine Umsatzgrenze, aber nur für die freiberuflichen Umsätze. Kleinunternehmer brauchen die Ist-Versteuerung nicht, weil sie keine Umsatzsteuer abführen.</p>
<p>Den Antrag stellen Sie formlos beim Finanzamt, bei der Anmeldung meist gleich im Fragebogen zur steuerlichen Erfassung.</p>
<h2>Beispiel: der Liquiditätsvorteil</h2>
<p>Sie stellen im März eine Rechnung über ${H.eur(RECHNUNG)} netto plus ${H.eur(H.M.istVorteil(RECHNUNG, satz(H)))} Umsatzsteuer, der Kunde zahlt im Mai. Bei Soll-Versteuerung gehört die Steuer in die Voranmeldung für das erste Quartal, fällig am 10. April. Bei Ist-Versteuerung erscheint sie erst in der Meldung für das zweite Quartal, fällig am 10. Juli. Zahlt der Kunde nie, zahlen Sie die Steuer gar nicht.</p>
<h2>Vorsteuer bleibt an Rechnung und Leistung gebunden</h2>
<p>${H.src('ustg15', '§ 15 Abs. 1 UStG')} verlangt eine Leistung für Ihr Unternehmen und eine ordnungsgemäße Rechnung. Ob Sie selbst schon bezahlt haben, spielt keine Rolle, außer bei Anzahlungen: Dort braucht es Rechnung und Zahlung. Mehr dazu unter ${H.a('vorsteuerabzug', 'Vorsteuerabzug')}.</p>
<h2>Wechsel zwischen den Verfahren</h2>
<p>Beim Wechsel dürfen Umsätze weder doppelt erfasst werden noch unversteuert bleiben (§ 20 Satz 3 UStG). Wer von Soll zu Ist wechselt, versteuert bereits gemeldete Rechnungen bei Zahlung nicht noch einmal. Wer zurück zur Soll-Versteuerung muss, meldet die offenen Rechnungen. Wie sich der Wechsel auf Ihre ${H.a('umsatzsteuervoranmeldung', 'Umsatzsteuervoranmeldung')} auswirkt, klären Sie im Zweifel mit dem Finanzamt.</p>`,
    faqs: (H) => [
      { q: 'Gilt die Ist-Versteuerung automatisch, wenn ich eine EÜR mache?', a: 'Nein. Die Einnahmenüberschussrechnung folgt zwar dem Zahlungsprinzip, für die Umsatzsteuer gilt aber ohne Antrag die Soll-Versteuerung. Erst wenn das Finanzamt die Berechnung nach vereinnahmten Entgelten gestattet hat, melden Sie Umsätze nach Zahlungseingang. Prüfen Sie dazu Ihren Bescheid über die steuerliche Erfassung.' },
      { q: `Was passiert, wenn mein Umsatz über ${H.eur(g(H))} steigt?`, a: `Die Grenze bezieht sich auf den Gesamtumsatz des Vorjahres. Lagen Sie darüber und sind Sie weder Freiberufler noch von der Buchführungspflicht befreit, fehlt die Voraussetzung nach § 20 Satz 1 Nr. 1 UStG. Dann kehren Sie zur Soll-Versteuerung zurück und melden offene Rechnungen. Den Zeitpunkt stimmen Sie mit dem Finanzamt ab.` },
      { q: 'Muss ich bei der Ist-Versteuerung auch Anzahlungen versteuern?', a: 'Ja. Bei der Ist-Versteuerung entsteht die Steuer mit Ablauf des Zeitraums, in dem Geld eingeht, und dazu zählen auch Anzahlungen und Abschläge. Selbst bei der Soll-Versteuerung entsteht die Steuer auf eine Anzahlung schon mit Ablauf des Zeitraums, in dem sie eingeht. Der Unterschied zur Soll-Versteuerung zeigt sich deshalb vor allem bei Rechnungen, die nach der Leistung bezahlt werden.' },
      { q: 'Lohnt sich die Ist-Versteuerung, wenn meine Kunden sofort zahlen?', a: 'Kaum. Zahlen Kunden im selben Voranmeldungszeitraum, in dem Sie leisten, landet die Steuer in beiden Verfahren in derselben Meldung. Der Vorteil wächst mit langen Zahlungszielen, Rechnungen zum Quartalsende und Kunden, die spät oder gar nicht zahlen. Nachteile hat der Antrag kaum, er verlangt nur eine saubere Erfassung der Zahlungseingänge.' },
    ],
  },
  en: {
    slug: 'cash-accounting-vat',
    nav: 'Cash accounting (Ist)',
    card: 'Pay VAT only once your client has paid you.',
    title: 'Cash accounting VAT 2026: limit, application, cash flow',
    description: 'Cash accounting for VAT in Germany 2026 (Ist-Versteuerung, s. 20 VAT Act): VAT due on payment, turnover limit, liberal professions, input VAT and switching.',
    h1: 'Cash accounting VAT: pay when your client pays',
    intro: 'Under cash accounting VAT (Ist-Versteuerung) you owe VAT only once your client has paid. The calculator checks whether you can apply and shows what it does for your cash flow.',
    resume: (H) => `Unless you apply for something else, German VAT is computed on agreed amounts (Soll-Versteuerung, s. 16(1) VAT Act): the tax arises at the end of the return period in which you performed the service, even if the invoice is still unpaid. With cash accounting (Ist-Versteuerung, s. 20 VAT Act) it arises only at the end of the period in which the money comes in (s. 13(1) no. 1(b)). The tax office (Finanzamt) grants it on application if your total turnover last year was no more than ${H.eur(g(H))}, if you are exempt from double-entry bookkeeping, or for sales from a liberal profession (freier Beruf). The benefit: with ${H.eur(RECHNUNG)} of unpaid net invoices, you do not advance ${H.eur(H.M.istVorteil(RECHNUNG, satz(H)))} of VAT. Input VAT (Vorsteuer) is unaffected: you still deduct it once the service is supplied and you hold the invoice, whether or not you have paid.`,
    body: (H) => `<h2>Cash accounting VAT versus accrual basis</h2>
<p>Only the timing differs. The amount of VAT stays the same.</p>
${H.table(['', 'Accrual (Soll)', 'Cash (Ist)'], [
  ['Tax arises', 'end of period of supply', 'end of period of payment'],
  ['Unpaid invoices', 'VAT already due', 'no VAT yet'],
  ['Bad debt', 'VAT corrected later', 'never paid'],
  ['Input VAT', 'on supply and invoice', 'on supply and invoice'],
], undefined, ['l', 'l', 'l'])}
<h2>Who can apply</h2>
<p>${H.src('ustg20', 'Section 20 VAT Act')} offers three routes for the self-employed: total turnover last year up to ${H.eur(g(H))}, an exemption from bookkeeping under § 148 Fiscal Code, or sales from a liberal profession under s. 18(1) no. 1 Income Tax Act. ${H.a('freiberufler', 'Freelancers in liberal professions')} therefore face no turnover limit, but only for those sales. Small businesses under the exemption (Kleinunternehmer) do not need it, as they charge no VAT.</p>
<p>You apply informally to the Finanzamt, usually straight away in the registration questionnaire (Fragebogen zur steuerlichen Erfassung).</p>
<h2>Example: the cash-flow gain</h2>
<p>You invoice ${H.eur(RECHNUNG)} net plus ${H.eur(H.M.istVorteil(RECHNUNG, satz(H)))} VAT in March and the client pays in May. On the accrual basis the VAT belongs in the first-quarter return, due 10 April. With cash accounting it goes into the second-quarter return, due 10 July. If the client never pays, you never pay the VAT.</p>
<h2>Input VAT still follows invoice and supply</h2>
<p>${H.src('ustg15', 'Section 15(1) VAT Act')} requires a supply for your business and a proper invoice. Whether you have paid does not matter, except for advance payments, where you need both invoice and payment. See ${H.a('vorsteuerabzug', 'input VAT deduction')}.</p>
<h2>Switching method</h2>
<p>When you switch, no sale may be taxed twice or escape tax (s. 20 sentence 3). Moving from accrual to cash, invoices already declared are not taxed again on payment. Moving back, you declare the open invoices. If in doubt about the effect on your ${H.a('umsatzsteuervoranmeldung', 'VAT advance return')}, ask the Finanzamt.</p>`,
    faqs: (H) => [
      { q: 'Does cash-basis profit accounting (EÜR) give me cash accounting for VAT?', a: 'No. The EÜR follows payments for income tax, but VAT uses the accrual basis unless you apply. Only once the Finanzamt has allowed calculation on amounts received do you report sales on payment. Check the letter confirming your tax registration to see which method applies to you.' },
      { q: `What if my turnover rises above ${H.eur(g(H))}?`, a: 'The limit looks at total turnover of the previous year. If you exceeded it and are neither in a liberal profession nor exempt from bookkeeping, the condition in s. 20 sentence 1 no. 1 is no longer met. You then return to the accrual basis and declare open invoices, with timing agreed with the Finanzamt.' },
      { q: 'Are advance payments taxed under cash accounting?', a: 'Yes. Under cash accounting the tax arises at the end of the period in which money arrives, and that includes advances and instalments. Even on the accrual basis, an advance payment is taxed at the end of the period in which it is received. The difference between the two methods therefore shows mainly on invoices paid after the work is done.' },
      { q: 'Is it worth it if my clients pay straight away?', a: 'Hardly. If clients pay in the same return period in which you deliver, the VAT lands in the same return under both methods. The gain grows with long payment terms, invoices at quarter end and clients who pay late or not at all. The downside is small: you just need a clean record of payments received.' },
    ],
  },
});
