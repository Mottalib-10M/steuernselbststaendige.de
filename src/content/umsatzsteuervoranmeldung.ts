import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Beispielquartal (Annahmen des Beispiels, keine Gesetzeswerte).
const U19 = 15_000, U7 = 0, VST = 9.5e2, VJ_VORAUSZ = 13_200;
const bsp = (H: Helpers) => H.M.zahllast(U19, U7, VST);

export default defineGuide({
  id: 'umsatzsteuervoranmeldung',
  group: 'ust',
  order: 40,
  mini: 'zahllast',
  tool: 'mini',
  related: ['umsatzsteuererklaerung', 'ist-versteuerung', 'vorsteuerabzug', 'home'],
  sources: ['ustg18', 'ustdv47', 'ao108', 'elster'],
  de: {
    slug: 'umsatzsteuervoranmeldung',
    nav: 'Umsatzsteuervoranmeldung',
    card: 'Zahllast ausrechnen, Rhythmus prüfen, Frist am 10. halten.',
    title: 'Umsatzsteuervoranmeldung 2026: Zahllast, Fristen, Rhythmus',
    description: 'Umsatzsteuervoranmeldung 2026: Zahllast aus Umsatzsteuer minus Vorsteuer, Kennzahlen 81, 86 und 66, monatlich oder vierteljährlich, Frist am 10. und Dauerfrist.',
    h1: 'Umsatzsteuervoranmeldung: Zahllast und Fristen',
    intro: 'Mit der Umsatzsteuervoranmeldung melden Sie dem Finanzamt die Umsatzsteuer eines Monats oder Quartals und ziehen die Vorsteuer ab. Der Rechner zeigt, was Sie überweisen.',
    resume: (H) => {
      const z = bsp(H);
      return `<p>Die Umsatzsteuervoranmeldung übermitteln Sie über ELSTER bis zum 10. Tag nach Ablauf des Zeitraums, und bis dahin ist auch die Zahlung fällig (§ 18 Abs. 1 UStG). Die Zahllast ist die Umsatzsteuer auf Ihre Umsätze minus Vorsteuer aus Eingangsrechnungen: bei ${H.eur(U19)} netto zu ${H.pct(H.M.J(2026).ust.regel, 0)} und ${H.eur(U7)} zu ${H.pct(H.M.J(2026).ust.ermaessigt, 0)} ergibt das ${H.eur(z.ust, 2)} Umsatzsteuer, nach ${H.eur(VST)} Vorsteuer bleiben ${H.eur(z.zahllast, 2)}. Regelfall ist das Quartal. Lag die Steuer des Vorjahres über ${H.eur(H.M.J(2026).ustva.monatlich_ab)}, melden Sie monatlich, bis ${H.eur(H.M.J(2026).ustva.befreiung_bis)} kann das Finanzamt ganz befreien. Gründer richten sich 2026 nach der voraussichtlichen Steuer, ab 2027 melden sie im Gründungs- und Folgejahr monatlich. Die Dauerfristverlängerung verschiebt jede Frist um einen Monat, Monatszahler leisten dafür eine Sondervorauszahlung von einem Elftel. Wer die Steuer zu spät überweist, zahlt je angefangenen Monat 1 % Säumniszuschlag.</p>`;
    },
    body: (H) => {
      const z = bsp(H); const j26 = H.M.J(2026).ustva;
      return `<h2>So rechnen Sie die Zahllast der Umsatzsteuervoranmeldung</h2>
<p>Im ELSTER-Formular tragen Sie Nettobeträge ein, die Steuer rechnet das Programm. Die wichtigsten Felder:</p>
${H.table(['Kennzahl', 'Inhalt', 'Beispiel'], [
  ['81', `Umsätze zum Satz von ${H.pct(H.M.J(2026).ust.regel, 0)}, netto`, H.eur(U19)],
  ['86', `Umsätze zum Satz von ${H.pct(H.M.J(2026).ust.ermaessigt, 0)}, netto`, H.eur(U7)],
  ['66', 'Vorsteuer aus Rechnungen anderer Unternehmer', H.eur(VST, 2)],
  ['', 'Zahllast', H.eur(z.zahllast, 2)],
], 'Beispielquartal', ['l', 'l', 'r'])}
<p>Ist die Vorsteuer höher als die Umsatzsteuer, ergibt sich ein Überschuss, den das Finanzamt erstattet. Vorsteuer zählt nur mit ordnungsgemäßer Rechnung, siehe ${H.a('vorsteuerabzug', 'Vorsteuerabzug')}. Wer die ${H.a('ist-versteuerung', 'Ist-Versteuerung')} hat, meldet Umsätze erst im Zeitraum des Zahlungseingangs.</p>
<h2>Monatlich oder vierteljährlich</h2>
<p>Maßgeblich ist die Umsatzsteuer des Vorjahres. Über ${H.eur(j26.monatlich_ab)} ist der Monat Pflicht, bis ${H.eur(j26.befreiung_bis)} kann das Finanzamt von Voranmeldungen befreien, dazwischen gilt das Quartal. Bei einem Erstattungsüberschuss von mehr als ${H.eur(j26.monatlich_ab)} dürfen Sie den Monat wählen (Abs. 2a).</p>
<p>Gründer melden nach dem Gesetz im Gründungsjahr und im Folgejahr monatlich. Für die Jahre 2021 bis 2026 setzt § 18 Abs. 2 Satz 6 UStG das aus: Im Gründungsjahr zählt die voraussichtliche Steuer, im Folgejahr die auf ein volles Jahr hochgerechnete Steuer. Diese Ausnahme endet nach heutigem Gesetzestext mit 2026. Wer 2026 oder 2027 gründet, meldet 2027 daher monatlich.</p>
<p>${H.a('umsatzsteuererklaerung', 'Rechner: monatlich oder vierteljährlich? →')}</p>
<h2>Dauerfristverlängerung und Sondervorauszahlung</h2>
<p>Auf Antrag verlängert das Finanzamt Abgabe- und Zahlungsfrist um einen Monat (§ 46 UStDV). Quartalszahler bekommen das ohne Gegenleistung. Monatszahler leisten jedes Jahr eine Sondervorauszahlung von einem Elftel der Vorauszahlungen des Vorjahres (§ 47 UStDV): bei ${H.eur(VJ_VORAUSZ)} sind das ${H.eur(H.M.sondervorauszahlung(VJ_VORAUSZ))}. Sie wird mit der Voranmeldung für Dezember verrechnet (§ 48 Abs. 4 UStDV). Der Antrag läuft über ${H.src('elster', 'ELSTER')} bis zur Frist der ersten Voranmeldung, für die er gelten soll.</p>
<h2>Zahlung und Säumniszuschlag</h2>
<p>Zahlen Sie zu spät, fällt für jeden angefangenen Monat ein Säumniszuschlag von 1 % des auf volle ${H.eur(50)} abgerundeten Rückstands an (§ 240 AO). Bis zu drei Tage Verspätung bleiben ohne Zuschlag, außer bei Zahlung per Scheck. Ein SEPA-Lastschriftmandat nimmt Ihnen den Termin ab.</p>`;
    },
    faqs: (H) => [
      { q: 'Muss ich eine Voranmeldung abgeben, wenn ich im Quartal nichts umgesetzt habe?', a: 'Ja. Solange das Finanzamt Sie zu Voranmeldungen verpflichtet hat, übermitteln Sie auch eine Nullmeldung. Sie tragen in den Kennzahlen keine Umsätze ein, eventuell aber Vorsteuer aus Einkäufen. Ergibt sich so ein Überschuss, erstattet das Finanzamt ihn. Fehlt die Meldung, kann das Finanzamt die Steuer selbst festsetzen.' },
      { q: 'Welche Kennzahl gilt für Vorsteuer aus meinen Einkäufen?', a: 'Vorsteuer aus Rechnungen anderer Unternehmer gehört in Kennzahl 66. Sie tragen dort den Steuerbetrag ein, nicht den Bruttobetrag der Rechnung. Ihre eigenen Nettoumsätze stehen dagegen in Kennzahl 81 für den Regelsatz und in Kennzahl 86 für den ermäßigten Satz. Die Steuer darauf berechnet ELSTER selbst.' },
      { q: 'Wann ist die Voranmeldung für Dezember fällig?', a: `Ohne Dauerfristverlängerung am 10. Januar, mit Verlängerung am 10. Februar. Fällt der Tag auf ein Wochenende oder einen Feiertag, verschiebt sich die Frist auf den nächsten Werktag (${H.src('ao108', '§ 108 AO')}). In der Dezembermeldung verrechnen Monatszahler mit Dauerfrist die Sondervorauszahlung, die sie zu Jahresbeginn geleistet haben.` },
      { q: 'Bekomme ich die Sondervorauszahlung zurück?', a: 'Sie ist keine zusätzliche Steuer, sondern eine Vorauszahlung. Sie mindert die Zahllast der Voranmeldung für Dezember, Sie tragen sie dort in einem eigenen Feld ein. Bleibt danach ein Guthaben, rechnet das Finanzamt es mit anderen Steuerschulden auf und erstattet den Rest (§ 48 Abs. 4 UStDV).' },
      { q: 'Was passiert, wenn ich die Voranmeldung zu spät übermittle?', a: 'Der Säumniszuschlag nach § 240 AO setzt erst ein, wenn die Steuer angemeldet ist und danach nicht gezahlt wird. Eine fehlende Meldung hat trotzdem Folgen: Das Finanzamt kann die Steuer selbst festsetzen, und der Unterschied ist dann einen Monat nach dem Bescheid fällig (§ 18 Abs. 4 UStG). Erscheint der Steueranspruch gefährdet, darf es eine Dauerfristverlängerung widerrufen. Melden Sie pünktlich und berichtigen Sie später.' },
    ],
  },
  en: {
    slug: 'vat-advance-return',
    nav: 'VAT advance return',
    card: 'Work out the VAT due, check your filing frequency, meet the 10th.',
    title: 'VAT advance return 2026: amount due, deadlines, frequency',
    description: 'German VAT advance return 2026 (Umsatzsteuervoranmeldung): VAT due after input VAT, boxes 81, 86 and 66, monthly or quarterly, deadline on the 10th, extension.',
    h1: 'VAT advance return: amount due and deadlines',
    intro: 'The VAT advance return (Umsatzsteuervoranmeldung) reports the VAT of one month or quarter to the tax office (Finanzamt), less input VAT. The calculator shows what you pay.',
    resume: (H) => {
      const z = bsp(H);
      return `<p>In Germany a VAT-registered freelancer files a VAT advance return (Umsatzsteuervoranmeldung) through ELSTER by the 10th day after the period ends, and pays by the same day (s. 18(1) VAT Act). The amount due (Zahllast) is VAT charged on your sales minus input VAT (Vorsteuer) on purchase invoices. With ${H.eur(U19)} of net sales at ${H.pct(H.M.J(2026).ust.regel, 0)} and ${H.eur(U7)} at ${H.pct(H.M.J(2026).ust.ermaessigt, 0)}, VAT comes to ${H.eur(z.ust, 2)}, and after ${H.eur(VST)} of input VAT you pay ${H.eur(z.zahllast, 2)}. Quarterly filing is the default. If last year's VAT exceeded ${H.eur(H.M.J(2026).ustva.monatlich_ab)}, you file monthly, and up to ${H.eur(H.M.J(2026).ustva.befreiung_bis)} the office may waive advance returns. In 2026 new businesses follow their expected VAT, from 2027 they file monthly in the start year and the next. A permanent extension (Dauerfristverlängerung) adds one month, and monthly filers pay one eleventh in advance for it.</p>`;
    },
    body: (H) => {
      const z = bsp(H); const j26 = H.M.J(2026).ustva;
      return `<h2>How to work out the amount on your VAT advance return</h2>
<p>On the ELSTER form you enter net amounts. The key boxes (Kennzahlen):</p>
${H.table(['Box', 'Content', 'Example'], [
  ['81', `Net sales at ${H.pct(H.M.J(2026).ust.regel, 0)}`, H.eur(U19)],
  ['86', `Net sales at ${H.pct(H.M.J(2026).ust.ermaessigt, 0)}`, H.eur(U7)],
  ['66', 'Input VAT from other businesses’ invoices', H.eur(VST, 2)],
  ['', 'Amount due', H.eur(z.zahllast, 2)],
], 'Example quarter', ['l', 'l', 'r'])}
<p>A surplus of input VAT is refunded. Input VAT needs a proper invoice, see ${H.a('vorsteuerabzug', 'input VAT deduction')}. With ${H.a('ist-versteuerung', 'cash accounting')}, sales go into the period in which the client pays.</p>
<h2>Monthly or quarterly</h2>
<p>Last year's VAT decides. Above ${H.eur(j26.monatlich_ab)} you must file monthly, up to ${H.eur(j26.befreiung_bis)} the office may release you from advance returns, in between the quarter applies. A refund surplus above ${H.eur(j26.monatlich_ab)} lets you opt for monthly returns.</p>
<p>By statute new businesses file monthly in their first two calendar years. For 2021 to 2026, s. 18(2) sentence 6 suspends this: the start year follows expected VAT, the second year actual VAT scaled to a full year. On the current wording that ends with 2026, so a business started in 2026 or 2027 files monthly in 2027.</p>
<p>${H.a('umsatzsteuererklaerung', 'Calculator: monthly or quarterly? →')}</p>
<h2>Permanent extension and special prepayment</h2>
<p>On request the office extends both filing and payment by one month (s. 46 VAT Implementing Ordinance). Monthly filers pay a special prepayment (Sondervorauszahlung) each year of one eleventh of last year's advance payments (s. 47): on ${H.eur(VJ_VORAUSZ)} that is ${H.eur(H.M.sondervorauszahlung(VJ_VORAUSZ))}. It is credited in the December return (s. 48(4)). You apply via ${H.src('elster', 'ELSTER')} by the deadline of the first return it should cover.</p>
<h2>Payment and late-payment surcharge</h2>
<p>Pay late and a surcharge (Säumniszuschlag) of 1% of the arrears, rounded down to the nearest ${H.eur(50)}, applies for each month started (§ 240 Fiscal Code). Up to three days late costs nothing, except when you pay by cheque.</p>`;
    },
    faqs: (H) => [
      { q: 'Do I file a return for a quarter with no sales?', a: 'Yes. As long as the tax office expects advance returns from you, you send a nil return. Sales boxes stay empty, but you may still claim input VAT, and any surplus is refunded. If the return is missing, the Finanzamt can set the tax itself.' },
      { q: 'Which box takes the input VAT from my purchases?', a: 'Input VAT from other businesses’ invoices goes into box 66. You enter the VAT amount itself, not the gross invoice total. Your own net sales go into box 81 for the standard rate and box 86 for the reduced rate, and ELSTER calculates the VAT on them for you.' },
      { q: 'When is the December return due?', a: `Without an extension on 10 January, with the permanent extension on 10 February. If the date falls on a weekend or public holiday, it moves to the next working day (${H.src('ao108', '§ 108 Fiscal Code')}). Monthly filers with an extension offset the special prepayment made at the start of the year in their December return.` },
      { q: 'Do I get the special prepayment back?', a: 'It is not an extra tax but a prepayment. It reduces the amount due on your December return. If a credit remains, the tax office sets it off against other tax debts and refunds the rest (s. 48(4) VAT Implementing Ordinance).' },
      { q: 'What happens if I file the return late?', a: 'The late-payment surcharge under § 240 Fiscal Code only starts once the tax has been declared and then not paid. A missing return still has consequences: the office can set the tax itself, and the difference is due one month after the assessment (s. 18(4) VAT Act). If the tax claim looks at risk, it may revoke a permanent extension.' },
    ],
  },
});
