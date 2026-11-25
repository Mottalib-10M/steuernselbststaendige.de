import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Zinssatz der Nachzahlungszinsen nach § 238 Abs. 1a AO (seit 2019), am Gesetzestext geprüft; nicht in params.
const ZINS_MONAT = 0.0015;
// Annahmen der Beispiele.
const FAELLE: Array<[number, number, number]> = [[9_000, 6_000, 3], [24_000, 4_000, 5], [3_000, 2_800, 2]];
const ZVE_ERSTJAHR = 36_000;
const NACHZAHLUNG_ZINS = 6_000, ZINS_MONATE = 6;

function beispiele(H: Helpers) {
  const fr26 = H.M.J(2026).fristen, fr27 = H.M.J(2027).fristen;
  const v = H.M.J(2026).verspaetung, vz = H.M.J(2026).vorauszahlung;
  const faelle = FAELLE.map(([st, vo, m]) => ({ st, vo, m, z: H.M.verspaetungszuschlag(st, vo, m) }));
  const e = H.M.est(ZVE_ERSTJAHR, 2026);
  const q = H.M.vorauszahlung(e, 2027).quartal;
  const termine = H.M.vorauszahlungsTermine(2027).map(H.date).join(', ');
  const zins = Math.floor(NACHZAHLUNG_ZINS / 50) * 50 * ZINS_MONAT * ZINS_MONATE;
  return { fr26, fr27, v, vz, faelle, e, q, termine, zins };
}

export default defineGuide({
  id: 'steuererklaerung',
  group: 'steuern',
  order: 20,
  mini: 'verspaetung',
  related: ['einnahmenueberschussrechnung', 'umsatzsteuererklaerung', 'freiberufler', 'umsatzsteuervoranmeldung', 'kleinunternehmerregelung', 'home'],
  sources: ['ao149', 'ao152', 'ao108', 'estg37', 'elster'],
  de: {
    slug: 'steuererklaerung-selbststaendige',
    nav: 'Steuererklärung',
    card: 'Formulare, Abgabefristen 2026 und 2027, Verspätungszuschlag, Vorauszahlungen und Zinsen auf einen Blick.',
    title: 'Steuererklärung Selbstständige 2026: Fristen und Zuschlag',
    description: 'Steuererklärung für Selbstständige: welche Formulare, Fristen 2026 und 2027 mit und ohne Berater, Verspätungszuschlag, Vorauszahlungen, Zinsen und Belege.',
    h1: 'Steuererklärung Selbstständige: Formulare, Fristen und was eine Verspätung kostet',
    intro: 'Die Steuererklärung ist für Selbstständige Pflicht, jedes Jahr und elektronisch. Wer die Formulare kennt und die Fristen hält, vermeidet Zuschläge und überraschende Vorauszahlungen.',
    resume: (H) => {
      const b = beispiele(H);
      return `Selbstständige müssen jedes Jahr eine Einkommensteuererklärung elektronisch über ELSTER abgeben (§ 25 EStG, § 56 EStDV). Dazu gehören der Hauptvordruck, die Anlage S für Freiberufler oder die Anlage G für Gewerbetreibende, die Anlage EÜR mit der Gewinnermittlung und die Anlage Vorsorgeaufwand, dazu in der Regel die Umsatzsteuererklärung. Die Erklärung für ${b.fr26.veranlagungsjahr} ist ohne Berater bis ${H.date(b.fr26.ohne_berater)} fällig, mit Steuerberater bis ${H.date(b.fr26.mit_berater)}. Für ${b.fr27.veranlagungsjahr} gelten ${H.date(b.fr27.ohne_berater)} und ${H.date(b.fr27.mit_berater)}. Wer zu spät abgibt, riskiert einen Verspätungszuschlag von ${H.pct(b.v.satz_monat, 2)} der Nachzahlung je angefangenem Monat, mindestens ${H.eur(b.v.min_monat)} je Monat, nach 14 Monaten automatisch. Aus dem Bescheid setzt das Finanzamt Vorauszahlungen fest, fällig am 10. März, Juni, September und Dezember, sobald sie ${H.eur(b.vz.min_jahr)} im Jahr erreichen. Im ersten Gewinnjahr fallen Nachzahlung und Vorauszahlungen zusammen. Nachzahlungszinsen laufen erst 15 Monate nach Jahresende.`;
    },
    faqs: (H) => {
      const b = beispiele(H);
      return [
        { q: 'Muss ich eine Steuererklärung abgeben, wenn ich im ersten Jahr Verlust gemacht habe?', a: 'Ja. Als Selbstständiger sind Sie unabhängig vom Ergebnis zur Abgabe verpflichtet. Ein Verlust ist zudem nützlich: Er wird mit anderen Einkünften desselben Jahres verrechnet, etwa mit dem Gehalt aus einer früheren Anstellung, oder auf andere Jahre vor- oder zurückgetragen. Ohne Erklärung stellt das Finanzamt keinen Verlust fest und Sie verschenken diesen Vorteil.' },
        { q: 'Kann ich die Abgabefrist auch ohne Steuerberater verlängern lassen?', a: `Ja, auf Antrag nach § 109 AO. Begründen Sie ihn kurz, etwa mit Krankheit oder fehlenden Unterlagen, und stellen Sie ihn vor Ablauf von ${H.date(b.fr27.ohne_berater)} für das Jahr ${b.fr27.veranlagungsjahr}. Das Finanzamt entscheidet nach Ermessen. Eine gewährte Verlängerung schließt den automatischen Verspätungszuschlag aus. Die langen Fristen für Beraterfälle erhalten Sie dadurch allerdings nicht.` },
        { q: 'Kann das Finanzamt den Verspätungszuschlag erlassen?', a: `Vor Ablauf von 14 Monaten nach Jahresende liegt der Zuschlag im Ermessen des Finanzamts. Es setzt ihn nicht fest, wenn Sie glaubhaft machen, dass die Verspätung entschuldbar war, etwa wegen schwerer Krankheit. Danach ist er zwingend, außer bei einer Erstattung, einer Steuer von null oder wenn die Vorauszahlungen die Steuer decken. Der Höchstbetrag liegt bei ${H.eur(b.v.max)}.` },
        { q: 'Wie beantrage ich niedrigere Vorauszahlungen, wenn mein Gewinn sinkt?', a: 'Formlos beim Finanzamt, am einfachsten über die Nachrichtenfunktion in Mein ELSTER. Fügen Sie eine aktuelle Gewinnschätzung bei, etwa eine vorläufige EÜR oder Zahlen aus der Buchhaltung, und begründen Sie den Rückgang mit verlorenen Aufträgen, Elternzeit oder höheren Kosten. Das Finanzamt passt die Vorauszahlungen an die voraussichtliche Steuer an. Zu niedrige Schätzungen holt es später mit der Nachzahlung ein.' },
        { q: 'Warum verlangt das Finanzamt nach dem ersten Bescheid plötzlich so viel Geld?', a: 'Weil im ersten Gewinnjahr meist noch keine Vorauszahlungen festgesetzt waren. Der erste Bescheid bringt deshalb die volle Steuer des Vorjahres als Nachzahlung und gleichzeitig Vorauszahlungen für das laufende Jahr, für schon verstrichene Termine oft rückwirkend. So zahlen Sie in wenigen Monaten Steuer für fast zwei Jahre. Legen Sie vom ersten Gewinn an einen Teil auf ein eigenes Konto.' },
        { q: 'Kostet eine späte Erklärung auch Zinsen?', a: `Möglicherweise. Führt der Bescheid zu einer Nachzahlung, verzinst das Finanzamt sie ab dem 16. Monat nach Jahresende mit ${H.pct(ZINS_MONAT, 2)} je Monat. Wer spät abgibt, bekommt den Bescheid später und zahlt deshalb länger Zinsen. Sie vermeiden das, indem Sie eine absehbare Nachzahlung freiwillig vorab überweisen oder rechtzeitig höhere Vorauszahlungen beantragen.` },
      ];
    },
    body: (H) => {
      const b = beispiele(H);
      return `<h2>Steuererklärung Selbstständige: wer abgeben muss</h2>
<p>Wer selbstständig arbeitet, muss jedes Jahr eine Einkommensteuererklärung abgeben, auch bei Verlust und auch neben einer Anstellung. Die Pflicht folgt aus § 25 EStG und § 56 EStDV. Die Erklärung geht elektronisch an das Finanzamt, über ${H.src('elster', 'Mein ELSTER')} oder eine Software mit ELSTER-Schnittstelle. Papier ist für Gewinneinkünfte nur in Härtefällen erlaubt. Verheiratete können gemeinsam veranlagt werden. Dann trägt jeder Ehegatte seine eigenen Anlagen bei.</p>

<h2>Die Formulare im Überblick</h2>
${H.table(['Formular', 'Wofür', 'Wer'], [
  ['Hauptvordruck (ESt 1 A, Mantelbogen)', 'Persönliche Daten, Bankverbindung, Veranlagungsart', 'alle'],
  ['Anlage S', 'Gewinn aus selbständiger Arbeit (§ 18 EStG)', 'Freiberufler'],
  ['Anlage G', 'Gewinn aus Gewerbebetrieb, Steuerermäßigung für die Gewerbesteuer', 'Gewerbetreibende'],
  ['Anlage EÜR (mit Anlage AVEÜR)', 'Gewinnermittlung, Verzeichnis des Anlagevermögens', 'alle ohne Bilanz'],
  ['Anlage Vorsorgeaufwand', 'Kranken-, Pflege-, Renten- und andere Versicherungsbeiträge', 'fast alle'],
  ['Anlage Sonderausgaben, Kind, Haushaltsnahe Aufwendungen', 'Spenden, Kinder, Handwerkerleistungen', 'je nach Lage'],
  ['Umsatzsteuererklärung', 'Jahresabrechnung der Umsatzsteuer', 'Unternehmer, Kleinunternehmer gesondert prüfen'],
  ['Gewerbesteuererklärung', 'Grundlage des Gewerbesteuermessbetrags', 'Gewerbetreibende'],
], 'Erklärungen und Anlagen eines Selbstständigen', ['l', 'l', 'l'])}
<p>Die Anlage S oder G übernimmt den Gewinn aus der ${H.a('einnahmenueberschussrechnung', 'Einnahmenüberschussrechnung')}. Ob Sie Freiberufler oder Gewerbetreibender sind, entscheidet über die Anlage und über die Gewerbesteuer. Die Abgrenzung erklärt die Seite ${H.a('freiberufler', 'Freiberufler und Steuern')}. Die ${H.a('umsatzsteuererklaerung', 'Umsatzsteuererklärung')} ist eine eigene Erklärung mit derselben Frist. Ob Kleinunternehmer sie abgeben müssen, lesen Sie bei der ${H.a('kleinunternehmerregelung', 'Kleinunternehmerregelung')}.</p>

<h2>Abgabefristen 2026 und 2027</h2>
<p>Die Fristen stehen in ${H.src('ao149', '§ 149 AO')}. Fällt das Ende auf ein Wochenende oder einen Feiertag, verschiebt es sich auf den nächsten Werktag (${H.src('ao108', '§ 108 AO')}).</p>
${H.table(['Erklärung für', 'ohne Steuerberater', 'mit Steuerberater'], [
  [String(b.fr26.veranlagungsjahr), H.date(b.fr26.ohne_berater), H.date(b.fr26.mit_berater)],
  [String(b.fr27.veranlagungsjahr), H.date(b.fr27.ohne_berater), H.date(b.fr27.mit_berater)],
], 'Abgabefristen der Einkommensteuererklärung', ['l', 'r', 'r'])}
<p>Die Frist für ${b.fr26.veranlagungsjahr} ohne Berater ist also abgelaufen. Wer diese Erklärung noch nicht abgegeben hat, sollte das jetzt tun: Bis 14 Monate nach Jahresende, also bis Ende Februar 2027, setzt das Finanzamt einen Zuschlag nur nach Ermessen fest. Die Beraterfrist gilt nur, wenn ein Steuerberater oder Lohnsteuerhilfeverein die Erklärung tatsächlich anfertigt. Das Finanzamt darf die Erklärung in Beraterfällen auch früher anfordern, etwa wenn es bereits im Vorjahr Verspätungen gab.</p>

<h2>Der Verspätungszuschlag</h2>
<p>Nach ${H.src('ao152', '§ 152 AO')} beträgt der Zuschlag je angefangenem Monat ${H.pct(b.v.satz_monat, 2)} der festgesetzten Steuer abzüglich Vorauszahlungen, mindestens ${H.eur(b.v.min_monat)} je Monat und höchstens ${H.eur(b.v.max)}. Bis 14 Monate nach Jahresende kann das Finanzamt ihn festsetzen, danach muss es. Automatisch fällt er nicht an, wenn eine Fristverlängerung gewährt wurde, wenn die Steuer null oder negativ ist oder wenn die Vorauszahlungen die Steuer decken.</p>
${H.table(['Festgesetzte Steuer', 'Vorauszahlungen', 'Monate zu spät', 'Zuschlag'], b.faelle.map((f) => [H.eur(f.st), H.eur(f.vo), String(f.m), H.eur(f.z)]), 'Verspätungszuschlag in drei Fällen, gerechnet', ['r', 'r', 'r', 'r'])}
<p>Bei kleiner Nachzahlung greift der Mindestbetrag, bei großer der Prozentsatz. Ihren eigenen Fall rechnet der Rechner oben.</p>

<h2>Vorauszahlungen nach § 37 EStG</h2>
<p>Mit dem Bescheid setzt das Finanzamt Vorauszahlungen für das laufende und das folgende Jahr fest (${H.src('estg37', '§ 37 EStG')}). Sie richten sich nach der Steuer des letzten Bescheids und sind am 10. März, 10. Juni, 10. September und 10. Dezember fällig. Festgesetzt werden sie nur, wenn sie mindestens ${H.eur(b.vz.min_jahr)} im Jahr und ${H.eur(b.vz.min_termin)} je Termin erreichen. Das Finanzamt kann sie bis zum Ende des 15. Monats nach Ablauf des Jahres anpassen, nach oben wie nach unten.</p>
<h3>Antrag auf Herabsetzung</h3>
<p>Sinkt Ihr Gewinn, beantragen Sie formlos niedrigere Vorauszahlungen. Legen Sie eine aktuelle Gewinnschätzung bei. Steigt er deutlich, lohnt umgekehrt ein Antrag auf Erhöhung, damit später keine hohe Nachzahlung mit Zinsen kommt.</p>
<h3>Die Doppelbelastung im ersten Gewinnjahr</h3>
<p>Im Gründungsjahr setzt das Finanzamt oft keine oder nur geringe Vorauszahlungen fest. Der erste Bescheid fordert dann alles auf einmal. Beispiel: Ein Selbstständiger hat ${b.fr27.veranlagungsjahr} ein zu versteuerndes Einkommen von ${H.eur(ZVE_ERSTJAHR)} ohne Vorauszahlungen. Der Bescheid kommt ${b.fr27.veranlagungsjahr + 1}.</p>
${H.table(['Zahlung', 'Betrag'], [
  [`Einkommensteuer ${b.fr27.veranlagungsjahr} (Nachzahlung, fällig einen Monat nach dem Bescheid)`, H.eur(b.e)],
  [`Vorauszahlungen ${b.fr27.veranlagungsjahr + 1} (je Termin ${H.eur(b.q)})`, H.eur(b.q * 4)],
  ['<strong>Summe innerhalb eines Jahres</strong>', `<strong>${H.eur(b.e + b.q * 4)}</strong>`],
], 'Nachzahlung und Vorauszahlungen im ersten Gewinnjahr, Grundtarif, gerechnet', ['l', 'r'])}
<p>Die Termine ${b.fr27.veranlagungsjahr + 1} sind ${b.termine}. Für bereits verstrichene Termine verlangt das Finanzamt den Betrag in der Regel kurz nach dem Bescheid. Legen Sie deshalb vom ersten Gewinn an einen Teil zurück und melden Sie absehbar höhere Gewinne früh, damit Vorauszahlungen festgesetzt werden.</p>

<h2>Nachzahlungszinsen</h2>
<p>Führt der Bescheid zu einer Nachzahlung, wird sie nach § 233a AO verzinst. Der Zinslauf beginnt 15 Monate nach Ablauf des Jahres, in dem die Steuer entstanden ist, und endet mit der Bekanntgabe des Bescheids. Der Satz beträgt nach § 238 Abs. 1a AO ${H.pct(ZINS_MONAT, 2)} je Monat, also ${H.pct(ZINS_MONAT * 12, 1)} im Jahr, der Betrag wird auf volle ${H.eur(50)} abgerundet. Vorauszahlungen selbst werden nicht verzinst. Beispiel: Eine Nachzahlung von ${H.eur(NACHZAHLUNG_ZINS)}, deren Bescheid ${ZINS_MONATE} Monate nach Beginn des Zinslaufs kommt, kostet ${H.eur(b.zins)} Zinsen. Eine freiwillige Zahlung vor dem Bescheid vermeidet sie. Das Jahressteuergesetz 2026 ist vom Bundestag beschlossen, aber noch nicht in Kraft. Diese Seite rechnet mit dem geltenden Recht.</p>

<h2>Checkliste der Unterlagen</h2>
<ul>
<li>Anlage EÜR mit allen Rechnungen, Quittungen und Kontoauszügen des Geschäftskontos</li>
<li>Verzeichnis der Anschaffungen mit AfA und geringwertigen Wirtschaftsgütern</li>
<li>Fahrtenbuch oder Listenpreis des Firmenwagens, Belege der Fahrtkosten</li>
<li>Umsatzsteuer-Voranmeldungen des Jahres und Zahlungsbelege</li>
<li>Bescheinigungen über Kranken-, Pflege- und Rentenversicherungsbeiträge</li>
<li>Letzter Steuerbescheid und Vorauszahlungsbescheid</li>
<li>Lohnsteuerbescheinigung, falls Sie daneben angestellt waren</li>
<li>Spendenbescheinigungen, Kinderbetreuungskosten, Handwerkerrechnungen</li>
</ul>
<p>In Grenzfällen, etwa bei der Einordnung als Freiberufler oder bei hohen Nachzahlungen, lohnt der Blick eines Steuerberaters.</p>`;
    },
  },
  en: {
    slug: 'tax-return-self-employed',
    nav: 'Tax return',
    card: 'Forms, filing deadlines for 2026 and 2027, late-filing surcharge, prepayments and interest at a glance.',
    title: 'Tax Return for the Self-Employed 2026: Deadlines, Penalties',
    description: 'Tax return for the self-employed in Germany: which forms, 2026 and 2027 deadlines with and without an adviser, late surcharge, prepayments, interest, records.',
    h1: 'Tax return for the self-employed: forms, deadlines and the cost of filing late',
    intro: 'A tax return is compulsory for every self-employed person in Germany, every year and online. Knowing the forms and the deadlines avoids surcharges and surprise prepayment bills.',
    resume: (H) => {
      const b = beispiele(H);
      return `Self-employed people in Germany must file an income tax return every year, electronically through ELSTER (§ 25 EStG, § 56 EStDV). It consists of the main form, Anlage S for liberal professionals or Anlage G for traders, Anlage EÜR with the profit calculation and Anlage Vorsorgeaufwand for insurance contributions, usually alongside an annual VAT return. The ${b.fr26.veranlagungsjahr} return is due by ${H.date(b.fr26.ohne_berater)} without an adviser or ${H.date(b.fr26.mit_berater)} with a tax adviser. For ${b.fr27.veranlagungsjahr} the dates are ${H.date(b.fr27.ohne_berater)} and ${H.date(b.fr27.mit_berater)}. Filing late risks a surcharge of ${H.pct(b.v.satz_monat, 2)} of the balance due for every month started, at least ${H.eur(b.v.min_monat)} a month, and it becomes automatic after 14 months. From the assessment the tax office sets quarterly prepayments due on 10 March, June, September and December once they reach ${H.eur(b.vz.min_jahr)} a year. In the first profitable year the balance and the prepayments arrive together. Interest on balances due starts 15 months after year end.`;
    },
    faqs: (H) => {
      const b = beispiele(H);
      return [
        { q: 'Do I have to file a return if my first year made a loss?', a: 'Yes. As a self-employed person you must file whatever the result. A loss is also worth something: it is set against other income of the same year, such as salary from an earlier job, or carried back or forward to other years. Without a return the tax office records no loss, and you give that benefit away.' },
        { q: 'Can I get more time without a tax adviser?', a: `Yes, by applying under § 109 AO. Give a short reason such as illness or missing documents, and apply before ${H.date(b.fr27.ohne_berater)} for the ${b.fr27.veranlagungsjahr} return. The tax office decides at its discretion. An extension granted rules out the automatic surcharge. It does not give you the long deadline that applies when an adviser prepares the return.` },
        { q: 'Can the tax office waive the late-filing surcharge?', a: `Within 14 months of year end the surcharge is at the tax office's discretion, and it must not be set if you show the delay was excusable, for example serious illness. After that it is compulsory, except where you get a refund, the tax is zero or your prepayments cover the tax. The surcharge is capped at ${H.eur(b.v.max)}.` },
        { q: 'How do I ask for lower prepayments when my profit falls?', a: 'Write to the tax office, most easily through the messaging function in Mein ELSTER. Attach a current profit estimate, such as provisional cash-basis accounts, and explain the drop: lost clients, parental leave or higher costs. The office then adjusts prepayments to the expected tax. If the estimate turns out too low, the difference comes back with the next assessment.' },
        { q: 'Why does my first assessment ask for so much money at once?', a: 'Because no prepayments were usually set in your first profitable year. The first assessment therefore brings the full tax of that year as a balance due and, at the same time, prepayments for the current year, often backdated for dates already passed. You end up paying almost two years of tax within months. Put money aside from your first profit.' },
        { q: 'Does filing late also cost interest?', a: `It can. If the assessment shows a balance due, interest runs from the 16th month after year end at ${H.pct(ZINS_MONAT, 2)} a month. Filing late means a later assessment and therefore more months of interest. You avoid it by paying an expected balance voluntarily in advance or by asking in good time for higher prepayments.` },
      ];
    },
    body: (H) => {
      const b = beispiele(H);
      return `<h2>Tax return for the self-employed: who must file</h2>
<p>If you work for yourself, you must file an income tax return (Einkommensteuererklärung) every year, even with a loss and even alongside a salaried job. The duty comes from § 25 EStG and § 56 EStDV. The return goes to your tax office (Finanzamt) electronically, through ${H.src('elster', 'ELSTER')} or software connected to it. Paper is allowed for business income only in cases of hardship. Married couples can be assessed jointly, each spouse adding their own schedules.</p>

<h2>The forms at a glance</h2>
${H.table(['Form', 'What it covers', 'Who files it'], [
  ['Main form (ESt 1 A, Mantelbogen)', 'Personal details, bank account, type of assessment', 'everyone'],
  ['Anlage S', 'Profit from independent professional work (§ 18 EStG)', 'liberal professionals'],
  ['Anlage G', 'Trading profit, credit for trade tax', 'traders'],
  ['Anlage EÜR (with Anlage AVEÜR)', 'Profit calculation, register of fixed assets', 'everyone without a balance sheet'],
  ['Anlage Vorsorgeaufwand', 'Health, care, pension and other insurance contributions', 'almost everyone'],
  ['Anlage Sonderausgaben, Kind, Haushaltsnahe Aufwendungen', 'Donations, children, household services', 'as applicable'],
  ['Annual VAT return', 'Year-end VAT reconciliation', 'businesses, check separately for small businesses'],
  ['Trade tax return', 'Basis for the trade tax assessment', 'traders'],
], 'Returns and schedules for a self-employed person', ['l', 'l', 'l'])}
<p>Anlage S or G takes the profit from your ${H.a('einnahmenueberschussrechnung', 'cash-basis accounts')}. Whether you are a liberal professional (Freiberufler) or a trader decides which schedule you use and whether trade tax applies. The line is explained under ${H.a('freiberufler', 'freelancer taxes')}. The ${H.a('umsatzsteuererklaerung', 'annual VAT return')} is a separate return with the same deadline. Whether small businesses must file one is covered under the ${H.a('kleinunternehmerregelung', 'small-business VAT exemption')}.</p>

<h2>Filing deadlines for 2026 and 2027</h2>
<p>Deadlines are set in ${H.src('ao149', '§ 149 AO')}. If a deadline falls on a weekend or public holiday it moves to the next working day (${H.src('ao108', '§ 108 AO')}).</p>
${H.table(['Return for', 'without adviser', 'with tax adviser'], [
  [String(b.fr26.veranlagungsjahr), H.date(b.fr26.ohne_berater), H.date(b.fr26.mit_berater)],
  [String(b.fr27.veranlagungsjahr), H.date(b.fr27.ohne_berater), H.date(b.fr27.mit_berater)],
], 'Income tax return deadlines', ['l', 'r', 'r'])}
<p>The deadline for ${b.fr26.veranlagungsjahr} without an adviser has therefore passed. If that return is still outstanding, file it now: until 14 months after year end, so until the end of February 2027, a surcharge is only discretionary. The adviser deadline applies only if a tax adviser (Steuerberater) or an income tax aid society actually prepares the return. In adviser cases the tax office may still call for the return earlier, for example after late filing in the previous year.</p>

<h2>The late-filing surcharge</h2>
<p>Under ${H.src('ao152', '§ 152 AO')} the surcharge (Verspätungszuschlag) is ${H.pct(b.v.satz_monat, 2)} of the tax assessed minus prepayments for every month started, at least ${H.eur(b.v.min_monat)} a month and at most ${H.eur(b.v.max)}. Within 14 months of year end the tax office may charge it, after that it must. It is not automatic where an extension was granted, the tax is zero or negative, or prepayments cover the tax.</p>
${H.table(['Tax assessed', 'Prepayments', 'Months late', 'Surcharge'], b.faelle.map((f) => [H.eur(f.st), H.eur(f.vo), String(f.m), H.eur(f.z)]), 'Late-filing surcharge in three cases, computed', ['r', 'r', 'r', 'r'])}
<p>With a small balance the monthly minimum applies, with a large one the percentage. The calculator above works out your own case.</p>

<h2>Income tax prepayments under § 37 EStG</h2>
<p>With the assessment, the tax office sets prepayments (Vorauszahlungen) for the current and following year (${H.src('estg37', '§ 37 EStG')}). They are based on the tax in your latest assessment and fall due on 10 March, 10 June, 10 September and 10 December. They are only set if they reach ${H.eur(b.vz.min_jahr)} a year and ${H.eur(b.vz.min_termin)} per instalment. The office can adjust them up or down until the end of the 15th month after the year ends.</p>
<h3>Asking for a reduction</h3>
<p>If your profit falls, ask informally for lower prepayments and attach a current profit estimate. If it rises sharply, asking for higher prepayments avoids a large balance plus interest later.</p>
<h3>The double hit in your first profitable year</h3>
<p>In the start-up year the tax office often sets no prepayments or only small ones. The first assessment then asks for everything at once. Example: a freelancer has taxable income of ${H.eur(ZVE_ERSTJAHR)} in ${b.fr27.veranlagungsjahr} and no prepayments. The assessment arrives in ${b.fr27.veranlagungsjahr + 1}.</p>
${H.table(['Payment', 'Amount'], [
  [`Income tax ${b.fr27.veranlagungsjahr} (balance, due one month after the assessment)`, H.eur(b.e)],
  [`Prepayments ${b.fr27.veranlagungsjahr + 1} (${H.eur(b.q)} per instalment)`, H.eur(b.q * 4)],
  ['<strong>Total within one year</strong>', `<strong>${H.eur(b.e + b.q * 4)}</strong>`],
], 'Balance and prepayments in the first profitable year, basic scale, computed', ['l', 'r'])}
<p>The ${b.fr27.veranlagungsjahr + 1} dates are ${b.termine}. For dates already passed, the office usually collects shortly after the notice. Put money aside from your first profit, and report an expected rise early so that prepayments are set in time.</p>

<h2>Interest on balances due</h2>
<p>If the assessment shows a balance due, it bears interest under § 233a AO. Interest starts 15 months after the end of the year in which the tax arose and stops when the assessment is issued. The rate under § 238(1a) AO is ${H.pct(ZINS_MONAT, 2)} a month, or ${H.pct(ZINS_MONAT * 12, 1)} a year, on the amount rounded down to the nearest ${H.eur(50)}. Prepayments themselves carry no interest. Example: a balance of ${H.eur(NACHZAHLUNG_ZINS)} assessed ${ZINS_MONATE} months into the interest period costs ${H.eur(b.zins)} in interest. A voluntary payment before the assessment avoids it. The Annual Tax Act 2026 (Jahressteuergesetz) has passed the Bundestag but is not yet law, so this page works with the rules in force.</p>

<h2>Checklist of documents</h2>
<ul>
<li>Anlage EÜR with all invoices, receipts and business bank statements</li>
<li>Register of purchases with depreciation and low-value assets</li>
<li>Logbook or list price of a company car, travel receipts</li>
<li>VAT returns filed during the year and proof of payment</li>
<li>Statements of health, care and pension insurance contributions</li>
<li>Latest tax assessment and prepayment notice</li>
<li>Wage tax certificate if you were also employed</li>
<li>Donation receipts, childcare costs, tradesmen's invoices</li>
</ul>
<p>In borderline cases, such as whether you count as a liberal professional or when a large balance is due, a tax adviser is worth consulting.</p>`;
    },
  },
});
