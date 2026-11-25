import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Annahmen der Beispiele (keine Gesetzeswerte).
const VJ = 21_000, BIS_OKT = 94_000, AUFTRAG = 9_000; // Überschreiten im laufenden Jahr
const GRUENDUNG = 18_000; // Umsatz im Gründungsjahr
const LAPTOP = 2_400; // Nettopreis einer größeren Anschaffung
const STUNDE = 80, PREIS_B2C = 1_000; // Preisumstellung

const g = (H: Helpers) => H.M.J(2026).kleinunternehmer;
const satz = (H: Helpers) => H.pct(H.M.J(2026).ust.regel, 0);
const vorher = (H: Helpers) => H.M.kleinunternehmer(VJ, BIS_OKT, false, 2026);
const nachher = (H: Helpers) => H.M.kleinunternehmer(VJ, BIS_OKT + AUFTRAG, false, 2026);

export default defineGuide({
  id: 'kleinunternehmerregelung',
  group: 'ust',
  order: 10,
  mini: 'ku',
  related: ['rechnung-kleinunternehmer', 'umsatzsteuer-id', 'vorsteuerabzug', 'reverse-charge', 'home'],
  sources: ['ustg19', 'ustdv34a', 'ustg18', 'ustg13b', 'ustg15', 'ustg14'],
  de: {
    slug: 'kleinunternehmerregelung',
    nav: 'Kleinunternehmerregelung',
    card: 'Beide Umsatzgrenzen, Gründungsjahr, Überschreiten, Verzicht und Wechsel in die Regelbesteuerung.',
    title: 'Kleinunternehmerregelung 2026: Grenzen, Verzicht, Wechsel',
    description: 'Kleinunternehmerregelung 2026: Vorjahres- und laufende Umsatzgrenze, Gründungsjahr, Überschreiten im Jahr, Verzicht für fünf Jahre und was Sie noch melden.',
    h1: 'Kleinunternehmerregelung: Grenzen, Pflichten und Wechsel',
    intro: 'Die Kleinunternehmerregelung nach § 19 UStG befreit kleine Unternehmen von der Umsatzsteuer. Hier lesen Sie, welche Grenzen seit 2025 gelten, was beim Überschreiten passiert und wann sich der Verzicht lohnt.',
    resume: (H) => `Die Kleinunternehmerregelung (§ 19 UStG) gilt, wenn Ihr Gesamtumsatz im Vorjahr höchstens ${H.eur(g(H).vorjahr)} betrug und im laufenden Jahr ${H.eur(g(H).laufend)} nicht übersteigt. Beide Werte gelten 2026 und 2027 unverändert und werden ohne Umsatzsteuer gerechnet. Sie weisen dann keine Umsatzsteuer aus, dürfen aber auch keine Vorsteuer abziehen. Im Gründungsjahr zählt nur die Grenze von ${H.eur(g(H).vorjahr)}, hochgerechnet wird nicht. Seit 2025 gibt es keinen Schutz bis zum Jahresende mehr: Schon der Umsatz, mit dem Sie die laufende Grenze überschreiten, ist steuerpflichtig, ebenso alle folgenden. Sie können auf die Regelung verzichten, etwa wenn Ihre Kunden Unternehmen sind oder Sie viel investieren. Der Verzicht bindet Sie mindestens fünf Kalenderjahre. Voranmeldungen und Jahreserklärung zur Umsatzsteuer entfallen grundsätzlich, außer Sie schulden Steuer nach § 13b UStG oder das Finanzamt fordert eine Erklärung an. Einkommensteuererklärung und Einnahmenüberschussrechnung bleiben Pflicht.`,
    body: (H) => {
      const v = vorher(H), n = nachher(H);
      const ustAuftrag = H.M.steuerAusBrutto(AUFTRAG, H.M.J(2026).ust.regel);
      const gr = H.M.kleinunternehmer(0, GRUENDUNG, true, 2026);
      const vst = H.M.ustErspart(LAPTOP, H.M.J(2026).ust.regel);
      return `<h2>Die zwei Grenzen der Kleinunternehmerregelung seit 2025</h2>
<p>Seit dem 1. Januar 2025 prüft das Finanzamt zwei Werte. Der Gesamtumsatz des Vorjahres darf ${H.eur(g(H).vorjahr)} nicht überschritten haben. Der Gesamtumsatz des laufenden Jahres darf ${H.eur(g(H).laufend)} nicht übersteigen. Beide Bedingungen müssen zugleich erfüllt sein. Gerechnet wird mit Nettobeträgen, also ohne Umsatzsteuer, und nach dem Zufluss der Entgelte. Verkäufe von Anlagevermögen, etwa Ihr altes Firmenauto, zählen nicht mit (${H.src('ustg19', '§ 19 Abs. 2 UStG')}).</p>
${H.table(['Prüfung', 'Grenze', 'Folge beim Überschreiten'], [
  ['Gesamtumsatz Vorjahr', H.eur(g(H).vorjahr), 'Ab 1. Januar regelbesteuert'],
  ['Gesamtumsatz laufendes Jahr', H.eur(g(H).laufend), 'Ab dem Umsatz, der die Grenze überschreitet'],
  ['Gründungsjahr', H.eur(g(H).vorjahr), 'Ab dem Umsatz, der die Grenze überschreitet'],
], 'Grenzen nach § 19 UStG, gültig 2026 und 2027', ['l', 'r', 'l'])}
<p>In den Gesamtumsatz gehören nur steuerbare Umsätze. Leistungen, deren Ort im Ausland liegt, etwa viele Beratungsleistungen an Unternehmen in anderen EU-Staaten, sind in Deutschland nicht steuerbar und zählen daher nicht mit. Ob eine Leistung im Inland ausgeführt wird, ist im Einzelfall zu prüfen.</p>
<h2>Gründungsjahr: nur eine Grenze, keine Hochrechnung</h2>
<p>Wer im laufenden Jahr startet, hat keinen Vorjahresumsatz. Dann gilt allein die Grenze von ${H.eur(g(H).vorjahr)} für das Gründungsjahr selbst. Eine Hochrechnung auf zwölf Monate findet nicht statt, maßgeblich ist der tatsächliche Umsatz. Beispiel: Sie beginnen im Mai und nehmen bis Dezember ${H.eur(GRUENDUNG)} ein. Damit bleiben Sie Kleinunternehmer, Spielraum ${H.eur(gr.spielraum)}. Übersteigen Sie die ${H.eur(g(H).vorjahr)} schon im Gründungsjahr, ist der Umsatz, mit dem das geschieht, bereits steuerpflichtig.</p>
<h2>Überschreiten mitten im Jahr: ein Rechenbeispiel</h2>
<p>Im Vorjahr hatten Sie ${H.eur(VJ)} Umsatz. Bis Oktober haben Sie ${H.eur(BIS_OKT)} vereinnahmt. Sie sind Kleinunternehmer, bis zur Grenze bleiben ${H.eur(v.spielraum)}. Im November kommt ein Auftrag über ${H.eur(AUFTRAG)}. Der laufende Umsatz steigt auf ${H.eur(BIS_OKT + AUFTRAG)} und liegt über ${H.eur(n.grenze)}.</p>
<ul>
<li>Schon dieser Auftrag unterliegt der Umsatzsteuer, nicht erst der nächste und nicht erst das kommende Jahr.</li>
<li>Haben Sie ${H.eur(AUFTRAG)} als Endpreis vereinbart, steckt die Steuer darin: ${H.eur(ustAuftrag, 2)} bei ${satz(H)}. Ihr Erlös sinkt entsprechend.</li>
<li>Die Rechnung muss jetzt eine vollständige Rechnung mit Steuerausweis sein, und Sie geben Voranmeldungen ab.</li>
<li>Im Folgejahr sind Sie ohnehin regelbesteuert, weil der Vorjahresumsatz über ${H.eur(g(H).vorjahr)} liegt.</li>
</ul>
<p>Wer absehen kann, dass ein großer Auftrag die Grenze reißt, vereinbart Nettopreise zuzüglich gesetzlicher Umsatzsteuer. Das schützt den eigenen Erlös. Den Stand prüfen Sie mit dem Rechner oben.</p>
<p>Zwischen den beiden Grenzen liegt ein häufiger Fall: Sie bleiben im laufenden Jahr unter ${H.eur(g(H).laufend)}, aber über ${H.eur(g(H).vorjahr)}. Dann ändert sich in diesem Jahr nichts (außer im Gründungsjahr: dort gilt nur die Grenze von ${H.eur(g(H).vorjahr)}). Ab dem 1. Januar des Folgejahres berechnen Sie jedoch Umsatzsteuer, weil die Vorjahresgrenze nicht mehr eingehalten ist.</p>
<h2>Der Verzicht auf die Kleinunternehmerregelung und die fünf Jahre</h2>
<p>Die Befreiung ist ein Angebot, keine Pflicht. Sie können gegenüber dem Finanzamt erklären, dass Sie darauf verzichten. Die Erklärung ist bis zum letzten Februartag des zweiten Kalenderjahres nach dem betroffenen Jahr möglich und wirkt ab Beginn dieses Jahres. Danach sind Sie mindestens fünf Kalenderjahre gebunden. Erst dann können Sie den Verzicht mit Wirkung ab Beginn eines Kalenderjahres widerrufen (${H.src('ustg19', '§ 19 Abs. 3 UStG')}).</p>
<h3>Wann der Verzicht sich rechnen kann</h3>
<ul>
<li><strong>Ihre Kunden sind Unternehmen.</strong> Sie ziehen die Umsatzsteuer auf Ihrer Rechnung als Vorsteuer ab. Für sie ist Ihr Preis netto gleich teuer, Sie selbst gewinnen den Vorsteuerabzug.</li>
<li><strong>Sie investieren viel.</strong> Ein Laptop für ${H.eur(LAPTOP)} netto enthält ${H.eur(vst, 2)} Umsatzsteuer. Als Kleinunternehmer bleiben das Kosten, regelbesteuert holen Sie den Betrag als ${H.a('vorsteuerabzug', 'Vorsteuer')} zurück. Bei Fahrzeug, Werkstatt oder Ausstattung zur Gründung summiert sich das.</li>
<li><strong>Sie wirken größer.</strong> Manche Auftraggeber erwarten Rechnungen mit Umsatzsteuer. Das ist ein weicher Grund, aber in der Praxis häufig.</li>
</ul>
<p>Gegen den Verzicht spricht ein Kundenstamm aus Privatleuten. Diese können keine Vorsteuer ziehen, für sie wird Ihr Angebot um ${satz(H)} teurer oder Ihre Marge schrumpft. Hinzu kommen Voranmeldungen und mehr Aufwand in der Buchhaltung. Wegen der fünfjährigen Bindung lohnt es sich, die Zahlen vorher mit dem Steuerberater durchzugehen.</p>
<h2>Was Kleinunternehmer weiterhin melden</h2>
<p>Seit 2025 sind die Pflichten aus § 18 Abs. 1 bis 4 UStG für Kleinunternehmer ausgeschlossen. Das heißt: grundsätzlich keine ${H.a('umsatzsteuervoranmeldung', 'Umsatzsteuervoranmeldung')} und keine ${H.a('umsatzsteuererklaerung', 'Umsatzsteuer-Jahreserklärung')}. Zwei Ausnahmen bleiben ausdrücklich bestehen. Das Finanzamt kann Sie zur Abgabe einer Erklärung auffordern. Und wer selbst Steuer schuldet, etwa als Leistungsempfänger nach § 13b UStG oder für einen innergemeinschaftlichen Erwerb, meldet diese an (§ 18 Abs. 4a UStG).</p>
<p>Unberührt bleibt die Ertragsteuer. Sie geben die ${H.a('steuererklaerung', 'Einkommensteuererklärung')} mit ${H.a('einnahmenueberschussrechnung', 'Einnahmenüberschussrechnung')} ab. Als Kleinunternehmer buchen Sie dort Bruttobeträge: Die gezahlte Umsatzsteuer auf Einkäufe ist Teil Ihrer Betriebsausgaben.</p>
<h2>Reverse Charge und Einkäufe aus der EU</h2>
<p>Die Befreiung gilt nur für Ihre eigenen Umsätze. Kaufen Sie Leistungen bei einem Unternehmer aus dem Ausland ein, etwa Software-Abos, Werbung oder Grafikarbeiten, schulden oft Sie als Empfänger die deutsche Umsatzsteuer (${H.src('ustg13b', '§ 13b UStG')}). Das gilt auch für Kleinunternehmer. Anders als regelbesteuerte Unternehmer dürfen Sie diese Steuer nicht als Vorsteuer abziehen, sie ist also echte Mehrkosten. Mehr dazu auf der Seite ${H.a('reverse-charge', 'Reverse Charge')}.</p>
<p>Damit Ihr Lieferant aus einem anderen EU-Staat korrekt netto abrechnet, braucht er meist Ihre ${H.a('umsatzsteuer-id', 'Umsatzsteuer-Identifikationsnummer')}. Auch Kleinunternehmer können eine beantragen. Bei Warenkäufen aus anderen EU-Staaten gelten eigene Regeln zum innergemeinschaftlichen Erwerb. Wer dort größere Mengen bezieht, lässt das prüfen.</p>
<h2>Wechsel in die Regelbesteuerung: Preise und Rechnungen</h2>
<p>Ob durch Überschreiten oder Verzicht: Ab dem Wechsel rechnen Sie anders.</p>
<ol>
<li><strong>Preise.</strong> Bei Geschäftskunden schlagen Sie die Umsatzsteuer auf. Aus ${H.eur(STUNDE)} Stundensatz werden ${H.eur(STUNDE * (1 + H.M.J(2026).ust.regel), 2)} brutto, für den Kunden bleibt es nach Vorsteuerabzug bei ${H.eur(STUNDE)}. Bei Privatkunden müssen Sie entscheiden: Hält ein Angebot den Endpreis von ${H.eur(PREIS_B2C)}, bleiben Ihnen nach Abzug von ${H.eur(H.M.steuerAusBrutto(PREIS_B2C, H.M.J(2026).ust.regel), 2)} Umsatzsteuer nur ${H.eur(PREIS_B2C - H.M.steuerAusBrutto(PREIS_B2C, H.M.J(2026).ust.regel), 2)}.</li>
<li><strong>Rechnungen.</strong> Der Hinweis auf § 19 UStG entfällt. Ihre Rechnungen brauchen alle Angaben nach ${H.src('ustg14', '§ 14 Abs. 4 UStG')}, also unter anderem fortlaufende Rechnungsnummer, Leistungszeitpunkt, Nettobetrag, Steuersatz und Steuerbetrag. Die Muster für Kleinunternehmer finden Sie unter ${H.a('rechnung-kleinunternehmer', 'Rechnung als Kleinunternehmer')}.</li>
<li><strong>Laufende Verträge.</strong> Prüfen Sie Daueraufträge und Abos. Steht dort ein Preis ohne Zusatz, gilt er im Zweifel als Endpreis.</li>
<li><strong>Anlagegüter.</strong> Für Wirtschaftsgüter, die Sie als Kleinunternehmer gekauft haben und weiter nutzen, kann eine nachträgliche Berichtigung des Vorsteuerabzugs nach § 15a UStG in Betracht kommen. Das ist ein Punkt für die Beratung.</li>
</ol>
<p>Ab dem Wechsel melden Sie Umsatzsteuer und Vorsteuer in Voranmeldungen. Wie oft, richtet sich nach der zu erwartenden Steuer.</p>`;
    },
    faqs: (H) => [
      { q: `Zählt die Grenze von ${H.eur(g(H).laufend)} brutto oder netto?`, a: `Netto. Der Gesamtumsatz nach § 19 Abs. 2 UStG wird ohne Umsatzsteuer berechnet, und zwar nach den tatsächlich vereinnahmten Entgelten. Die Grenze von ${H.eur(g(H).laufend)} bezieht sich also auf das, was Ihnen im laufenden Jahr zufließt. Verkäufe von Anlagevermögen bleiben außen vor. Umsätze, deren Leistungsort im Ausland liegt, sind in Deutschland nicht steuerbar und zählen ebenfalls nicht mit.` },
      { q: 'Muss ich nach dem Überschreiten alte Rechnungen des Jahres korrigieren?', a: `Nein. Die Umsätze vor dem Überschreiten bleiben steuerfrei, ihre Rechnungen mit dem Hinweis auf § 19 UStG sind richtig. Steuerpflichtig ist der Umsatz, mit dem Sie über ${H.eur(g(H).laufend)} kommen, und alle danach. Für diese stellen Sie vollständige Rechnungen mit Steuerausweis aus und melden sie in der Voranmeldung. Eine rückwirkende Besteuerung des ganzen Jahres gibt es seit 2025 nicht mehr.` },
      { q: 'Kann ich nach dem Verzicht vor Ablauf von fünf Jahren zurück?', a: 'Nein. Der Verzicht nach § 19 Abs. 3 UStG bindet mindestens fünf Kalenderjahre, auch wenn sich das Geschäft ändert. Danach widerrufen Sie ihn mit Wirkung ab Beginn eines Kalenderjahres. Wer also im Gründungsjahr wegen einer großen Anschaffung verzichtet, rechnet fünf Jahre mit Umsatzsteuer, auch gegenüber Privatkunden. Diese Rechnung sollten Sie vor dem Verzicht machen.' },
      { q: 'Welche Grenze gilt, wenn ich im Herbst gründe?', a: `Nur die Grenze von ${H.eur(g(H).vorjahr)} für das Gründungsjahr selbst, ohne Hochrechnung auf ein volles Jahr. Ein Gründer mit drei Monaten und hohem Monatsumsatz bleibt Kleinunternehmer, solange der tatsächliche Umsatz bis Jahresende unter dieser Grenze liegt. Im ersten vollen Jahr gelten dann beide Grenzen, mit dem Gründungsjahr als Vorjahr.` },
      { q: 'Muss ich als Kleinunternehmer Reverse-Charge-Steuer zahlen?', a: `Ja. Beziehen Sie Leistungen, für die nach § 13b UStG der Empfänger die Steuer schuldet, etwa von einem Anbieter aus dem EU-Ausland, melden Sie die Steuer an und zahlen sie. Einen Vorsteuerabzug haben Sie als Kleinunternehmer nicht. Bei einer Rechnung über ${H.eur(PREIS_B2C)} netto sind das ${H.eur(H.M.reverseCharge(PREIS_B2C, true, H.M.J(2026).ust.regel).zahllast, 2)}.` },
    ],
  },
  en: {
    slug: 'small-business-vat-exemption',
    nav: 'Small business exemption',
    card: 'Both turnover limits, the start-up year, crossing the line, opting out and switching to standard VAT.',
    title: 'Kleinunternehmerregelung 2026: small business VAT exemption',
    description: 'Kleinunternehmerregelung 2026 in English: both turnover limits, the start-up year, crossing a limit mid-year, opting out for 5 years, what you still file.',
    h1: 'Kleinunternehmerregelung: the German small business VAT exemption',
    intro: 'The Kleinunternehmerregelung, the small business rule in s. 19 of the German VAT Act (UStG), lets small businesses invoice without VAT. This guide covers the two limits in force since 2025, crossing them, and when opting out pays.',
    resume: (H) => `Under the Kleinunternehmerregelung (s. 19 UStG) you charge no German VAT if your total turnover was no more than ${H.eur(g(H).vorjahr)} last year and stays at or below ${H.eur(g(H).laufend)} this year. Both limits apply unchanged in 2026 and 2027 and are measured net of VAT. In exchange you cannot reclaim input VAT on your purchases. In the year you start, only the ${H.eur(g(H).vorjahr)} limit counts and turnover is not annualised. Since 2025 there is no grace period until year end: the sale that takes you over the current-year limit is already taxable, and so is every sale after it. You may opt out, which makes sense when your clients are businesses or you buy expensive equipment, but the choice binds you for at least five calendar years. As a rule you no longer file VAT returns, unless you owe reverse-charge VAT or the tax office (Finanzamt) asks for one. Your income tax return and cash-basis accounts stay compulsory.`,
    body: (H) => {
      const v = vorher(H), n = nachher(H);
      const ustAuftrag = H.M.steuerAusBrutto(AUFTRAG, H.M.J(2026).ust.regel);
      const gr = H.M.kleinunternehmer(0, GRUENDUNG, true, 2026);
      const vst = H.M.ustErspart(LAPTOP, H.M.J(2026).ust.regel);
      return `<h2>The two limits of the Kleinunternehmerregelung since 2025</h2>
<p>Since 1 January 2025 the tax office looks at two figures at once. Your total turnover (<em>Gesamtumsatz</em>) for the previous calendar year must not have exceeded ${H.eur(g(H).vorjahr)}. Your turnover for the current year must not exceed ${H.eur(g(H).laufend)}. You need to meet both. Amounts are net of VAT and counted when the money comes in. Selling a business asset, such as your old company car, is left out (${H.src('ustg19', 's. 19(2) UStG')}).</p>
${H.table(['Test', 'Limit', 'What happens if you go over'], [
  ['Turnover last year', H.eur(g(H).vorjahr), 'Standard VAT from 1 January'],
  ['Turnover this year', H.eur(g(H).laufend), 'VAT from the sale that crosses the limit'],
  ['Start-up year', H.eur(g(H).vorjahr), 'VAT from the sale that crosses the limit'],
], 'Limits under s. 19 UStG, valid for 2026 and 2027', ['l', 'r', 'l'])}
<p>Only sales that are taxable in Germany count. Many services to business clients in other EU countries are treated as supplied where the client is based. They are outside the scope of German VAT and do not count towards the limits. Where a service is supplied depends on the facts, so check unusual cases.</p>
<h2>The start-up year: one limit, no annualising</h2>
<p>If you start trading during the year, there is no previous-year figure. The ${H.eur(g(H).vorjahr)} limit then applies to the start-up year itself. Your turnover is not scaled up to twelve months. Say you register in May and take ${H.eur(GRUENDUNG)} by December: you remain a small business with ${H.eur(gr.spielraum)} to spare. If you pass ${H.eur(g(H).vorjahr)} in your first year, the sale that pushes you over is already subject to VAT.</p>
<h2>Crossing the limit mid-year: a worked example</h2>
<p>Last year you made ${H.eur(VJ)}. By the end of October you have received ${H.eur(BIS_OKT)}. You are still exempt, with ${H.eur(v.spielraum)} of headroom. In November a client pays ${H.eur(AUFTRAG)} for a project. Your turnover for the year rises to ${H.eur(BIS_OKT + AUFTRAG)}, above the ${H.eur(n.grenze)} limit.</p>
<ul>
<li>This very project is taxable. Not the next one, and not only from next year.</li>
<li>If ${H.eur(AUFTRAG)} was agreed as the final price, the VAT is inside it: ${H.eur(ustAuftrag, 2)} at ${satz(H)}. Your income from the job falls by that amount.</li>
<li>You now need a full VAT invoice and you start filing advance VAT returns.</li>
<li>Next year you are on standard VAT anyway, because last year's turnover is above ${H.eur(g(H).vorjahr)}.</li>
</ul>
<p>If a large order may push you over, quote prices as "plus VAT at the statutory rate". That protects your margin. You can check where you stand with the calculator above.</p>
<p>A common middle case: you stay under ${H.eur(g(H).laufend)} this year but go above ${H.eur(g(H).vorjahr)}. Nothing changes for the rest of the year. From 1 January of the following year, however, you charge VAT, because the previous-year test is no longer met.</p>
<h2>Opting out and the five-year lock-in</h2>
<p>The exemption is optional. You can tell the tax office that you waive it (<em>Verzicht</em>). The waiver can be declared up to the last day of February of the second calendar year after the year concerned and takes effect from the start of that year. It then binds you for at least five calendar years. After that you can revoke it from the start of a calendar year (${H.src('ustg19', 's. 19(3) UStG')}).</p>
<h3>When opting out can pay off</h3>
<ul>
<li><strong>Your clients are businesses.</strong> They deduct the VAT on your invoice. Your net price costs them the same, and you gain the right to reclaim input VAT.</li>
<li><strong>You are buying equipment.</strong> A laptop at ${H.eur(LAPTOP)} net carries ${H.eur(vst, 2)} VAT. As a small business that is a cost. On standard VAT you reclaim it as ${H.a('vorsteuerabzug', 'input VAT')}. With a vehicle, a workshop or a full office set-up, the amounts add up.</li>
<li><strong>Perception.</strong> Some corporate clients expect invoices with VAT. A soft reason, but a real one.</li>
</ul>
<p>The case against: private customers cannot reclaim VAT, so your offer becomes ${satz(H)} dearer or your margin shrinks. You also take on regular returns and heavier bookkeeping. Given the five-year lock-in, run the numbers with a tax adviser (<em>Steuerberater</em>) first.</p>
<h2>What small businesses still have to file</h2>
<p>Since 2025, s. 19 UStG switches off the filing duties of s. 18(1) to (4) for small businesses. In practice that means no ${H.a('umsatzsteuervoranmeldung', 'advance VAT returns')} and, as a rule, no ${H.a('umsatzsteuererklaerung', 'annual VAT return')}. Two exceptions remain by law. The tax office can ask you to file a return. And if you owe VAT yourself, for instance as a recipient under the reverse-charge rules of s. 13b UStG or on an intra-Community acquisition of goods, you must declare it (s. 18(4a) UStG).</p>
<p>Income tax is a separate matter. You still file your ${H.a('steuererklaerung', 'income tax return')} with ${H.a('einnahmenueberschussrechnung', 'cash-basis accounts (EÜR)')}. As a small business you book gross figures there: VAT you pay on purchases is simply part of your business expenses.</p>
<h2>Reverse charge and buying from other EU countries</h2>
<p>The exemption covers only your own sales. When you buy services from a foreign business, such as software subscriptions, online advertising or design work, you as the recipient often owe the German VAT (${H.src('ustg13b', 's. 13b UStG')}). Small businesses are no exception. Unlike VAT-registered businesses, you cannot deduct that VAT, so it is a real extra cost. See ${H.a('reverse-charge', 'reverse charge')} for details.</p>
<p>For a supplier in another EU country to invoice you without its own VAT, it usually needs your ${H.a('umsatzsteuer-id', 'VAT identification number')}. Small businesses can apply for one. Buying goods from other EU countries follows separate rules on intra-Community acquisitions, so have larger volumes checked.</p>
<h2>Switching to standard VAT: prices and invoices</h2>
<p>Whether you cross the limit or opt out, several things change from the switch date.</p>
<ol>
<li><strong>Prices.</strong> For business clients you add VAT on top. An hourly rate of ${H.eur(STUNDE)} becomes ${H.eur(STUNDE * (1 + H.M.J(2026).ust.regel), 2)} gross, and still costs the client ${H.eur(STUNDE)} after its input VAT deduction. For consumers you must choose. Keep a final price of ${H.eur(PREIS_B2C)} and you hand over ${H.eur(H.M.steuerAusBrutto(PREIS_B2C, H.M.J(2026).ust.regel), 2)} in VAT, leaving you ${H.eur(PREIS_B2C - H.M.steuerAusBrutto(PREIS_B2C, H.M.J(2026).ust.regel), 2)}.</li>
<li><strong>Invoices.</strong> The s. 19 note goes. Invoices need every item listed in ${H.src('ustg14', 's. 14(4) UStG')}, including a sequential invoice number, the date of supply, the net amount, the rate and the VAT amount. The small-business format is covered in ${H.a('rechnung-kleinunternehmer', 'small business invoices')}.</li>
<li><strong>Running contracts.</strong> Check retainers and subscriptions. A price stated without "plus VAT" is generally read as the final price.</li>
<li><strong>Assets.</strong> For equipment bought while exempt and still in use, a later adjustment of input VAT under s. 15a UStG may be possible. Worth raising with your adviser.</li>
</ol>
<p>From the switch you declare output and input VAT in advance returns. How often depends on the tax you expect to owe.</p>`;
    },
    faqs: (H) => [
      { q: `Is the ${H.eur(g(H).laufend)} limit gross or net?`, a: `Net. Total turnover under s. 19(2) UStG excludes VAT and is based on payments actually received. The ${H.eur(g(H).laufend)} limit therefore refers to the money that comes in during the current year. Sales of business assets are left out. Services supplied abroad under the place-of-supply rules are outside German VAT and do not count either.` },
      { q: 'Do I have to correct earlier invoices once I cross the limit?', a: `No. Sales made before you crossed the line stay exempt, and their invoices with the s. 19 note are correct. VAT applies to the sale that takes you over ${H.eur(g(H).laufend)} and to every sale after it. For those you issue full VAT invoices and report them in advance returns. Since 2025 the whole year is no longer taxed retroactively.` },
      { q: 'Can I go back to the exemption before five years are up?', a: 'No. A waiver under s. 19(3) UStG binds you for at least five calendar years, even if your business changes. After that you can revoke it from the start of a calendar year. If you opt out in your first year because of one big purchase, you charge VAT for five years, including to private customers. Work that out before you sign.' },
      { q: 'Which limit applies if I start in the autumn?', a: `Only the ${H.eur(g(H).vorjahr)} limit, applied to the start-up year itself and not scaled up to a full year. A founder with three strong months stays exempt as long as actual turnover to 31 December remains below that figure. In the first full year both limits apply, with the start-up year as the previous year.` },
      { q: 'Do small businesses pay reverse-charge VAT?', a: `Yes. If you receive a service for which the recipient owes the VAT under s. 13b UStG, for instance from a supplier in another EU country, you declare and pay that VAT. As a small business you cannot deduct it. On a ${H.eur(PREIS_B2C)} net invoice that is ${H.eur(H.M.reverseCharge(PREIS_B2C, true, H.M.J(2026).ust.regel).zahllast, 2)}.` },
    ],
  },
});
