import { defineGuide, type Helpers } from '../lib/guide-types';

// Zwei Annahmen, Arbeit vom Büro zu Hause (keine Wege zur Betriebsstätte).
const A = { listenpreis: 45_000, gesamtkosten: 11_000, kmGesamt: 20_000, kmPrivat: 5_000, kmWeg: 0, arbeitstage: 0 };
const B = { listenpreis: 25_000, gesamtkosten: 8_000, kmGesamt: 20_000, kmPrivat: 8_000, kmWeg: 0, arbeitstage: 0 };
const k = (H: Helpers) => H.M.J(2026).kfz;
const bsp = (H: Helpers) => ({
  a: H.M.kfz({ ...A, antrieb: 'verbrenner' }),
  b: H.M.kfz({ ...B, antrieb: 'verbrenner' }),
  e: H.M.kfz({ ...A, antrieb: 'elektro' }),
});
const vergleich = (H: Helpers) => {
  const { a, b } = bsp(H); const de = H.lang === 'de';
  const besser = (x: { besser: string }) => (x.besser === 'fahrtenbuch' ? (de ? 'Fahrtenbuch' : 'Logbook') : (de ? '1-%-Regel' : '1 % rule'));
  const zeile = (lp: number, priv: number, kost: number, x: ReturnType<Helpers['M']['kfz']>) =>
    [de ? `Listenpreis ${H.eur(lp)} · ${H.pct(priv, 0)} privat · Kosten ${H.eur(kost)}/Jahr` : `List price ${H.eur(lp)} · ${H.pct(priv, 0)} private · costs ${H.eur(kost)}/year`, H.eur(x.einProzentGesamt), H.eur(x.fahrtenbuchPrivat), besser(x)];
  return H.table(
    de ? ['Listenpreis des Autos / Anteil privat gefahren / Autokosten im Jahr', '1-%-Regel', 'Fahrtenbuch', 'Günstiger'] : ['Car list price / share of private km / car costs per year', '1 % rule', 'Logbook', 'Lower'],
    [zeile(A.listenpreis, A.kmPrivat / A.kmGesamt, A.gesamtkosten, a), zeile(B.listenpreis, B.kmPrivat / B.kmGesamt, B.gesamtkosten, b)],
    de ? 'Privatanteil pro Jahr, der Ihren Gewinn erhöht' : 'Private-use amount per year added to your profit',
    ['l', 'r', 'r', 'l'],
  );
};

export default defineGuide({
  id: 'fahrtenbuch',
  group: 'anlage',
  order: 40,
  mini: 'kfz',
  tool: 'mini',
  related: ['afa-tabelle', 'iab', 'vorsteuerabzug', 'einnahmenueberschussrechnung'],
  sources: ['estg6', 'estg9'],
  de: {
    slug: 'fahrtenbuch',
    nav: 'Fahrtenbuch',
    card: 'Fahrtenbuch oder 1-%-Regel: was Ihr Firmenwagen privat kostet.',
    title: 'Fahrtenbuch 2026: Pflichtangaben und Vergleich zur 1-%-Regel',
    description: 'Fahrtenbuch 2026 für Selbstständige: Pflichtangaben, elektronisch führen, typische Fehler, Vergleich mit der 1-%-Regel, E-Auto und Hybrid. Mit Rechner.',
    h1: 'Fahrtenbuch 2026: richtig führen und mit der 1-%-Regel vergleichen',
    intro: 'Pflicht ist ein Fahrtenbuch nicht: Fährt der Wagen mehr als zur Hälfte betrieblich, gilt ohne Fahrtenbuch die 1-%-Regel. Für Werkstattwagen, die sich für Privatfahrten nicht eignen, fällt oft kein Privatanteil an. Ein Fahrtenbuch weist den echten Privatanteil Ihres Firmenwagens nach. Ob es sich gegenüber der 1-%-Regel lohnt, zeigt der Rechner unten mit Ihren Kilometern und Kosten.',
    resume: (H) => {
      const x = k(H); const { a } = bsp(H);
      return `Nutzen Sie einen betrieblichen Pkw auch privat, erhöht der Privatanteil Ihren Gewinn (§ 6 Abs. 1 Nr. 4 EStG). Zwei Methoden stehen zur Wahl. Die 1-%-Regel setzt pro Monat ${H.pct(x.listenpreis_monat, 0)} des auf volle hundert Euro abgerundeten Bruttolistenpreises an, für reine Elektroautos (angeschafft bis 2030) bis ${H.eur(x.e_auto_bis)} Listenpreis ${H.pct(x.e_auto, 2)}, für teurere Elektroautos und begünstigte Plug-in-Hybride ${H.pct(x.hybrid, 1)}. Sie ist nur erlaubt, wenn der Wagen zu mehr als ${H.pct(x.betrieblich_min, 0)} betrieblich fährt. Das Fahrtenbuch setzt stattdessen die tatsächlichen Kosten im Verhältnis der Privatkilometer an. Es muss zeitnah, lückenlos und unveränderbar geführt sein, mit Datum, Kilometerständen, Ziel, Zweck und Geschäftspartner. Beispiel: Listenpreis ${H.eur(A.listenpreis)}, Kosten ${H.eur(A.gesamtkosten)}, ${H.pct(A.kmPrivat / A.kmGesamt, 0)} privat. Pauschal wären es ${H.eur(a.einProzentGesamt)} im Jahr, mit Fahrtenbuch ${H.eur(a.fahrtenbuchPrivat)}. Je teurer das Auto und je weniger privat, desto eher gewinnt das Fahrtenbuch.`;
    },
    body: (H) => {
      const x = k(H); const { e } = bsp(H);
      return `<h2>Was ein Fahrtenbuch enthalten muss</h2>
<ul>
<li>Datum, Kilometerstand zu Beginn und Ende jeder Fahrt.</li>
<li>Reiseziel mit Adresse, Zweck der Fahrt und aufgesuchter Kunde oder Geschäftspartner.</li>
<li>Privatfahrten: nur die Kilometer. Fahrten zwischen Wohnung und Betriebsstätte: als solche vermerkt.</li>
</ul>
<p>Ein elektronisches Fahrtenbuch ist erlaubt, wenn nachträgliche Änderungen technisch ausgeschlossen oder offen dokumentiert sind. Eine frei bearbeitbare Tabelle erfüllt das nicht.</p>
<h2>Fehler, die zur Verwerfung führen</h2>
<p>Das Finanzamt verwirft ein Fahrtenbuch, das nachträglich erstellt wurde, Lücken hat, nur Ortsnamen statt Adressen nennt oder nicht zu Tankbelegen und Werkstattrechnungen passt. Dann gilt die 1-%-Regel, und zwar für das ganze Jahr. Ein nachträglicher Wechsel innerhalb des Jahres ist nicht vorgesehen.</p>
<h2>Fahrtenbuch oder 1-%-Regel: wer gewinnt</h2>
${vergleich(H)}
<p>Beim teuren Wagen mit wenig Privatfahrten spart das Fahrtenbuch deutlich. Beim günstigen Gebrauchtwagen mit hohen Kosten und viel Privatnutzung ist die Pauschale niedriger. Als Elektroauto käme der erste Wagen pauschal nur auf ${H.eur(e.einProzentGesamt)}, da lohnt sich der Aufwand selten. Fahren Sie zu einer Betriebsstätte außerhalb der Wohnung, kommen ${H.pct(x.weg_monat_km, 2)} des Listenpreises je Entfernungskilometer und Monat hinzu, abzüglich der ${H.src('estg9', 'Entfernungspauschale')}.</p>
<h2>Grenzen der Pauschale</h2>
<p>Fährt der Wagen höchstens zur Hälfte betrieblich, ist die 1-%-Regel ausgeschlossen. Den Privatanteil weisen Sie dann mit den anteiligen Kosten nach. Übersteigt die Pauschale die tatsächlichen Gesamtkosten, wird sie auf diese begrenzt (Kostendeckelung). Haben Sie aus dem Wagen Vorsteuer gezogen, kann die Privatnutzung außerdem Umsatzsteuer auslösen. Die Einzelheiten dazu klärt im Zweifel Ihr Steuerberater.</p>`;
    },
    faqs: (H) => [
      { q: 'Darf ich das Fahrtenbuch am Jahresende aus dem Kalender nachtragen?', a: `Nein. Ein Fahrtenbuch muss zeitnah geführt werden, also während oder kurz nach jeder Fahrt. Eine Rekonstruktion aus Terminkalender, Rechnungen oder Navigationsdaten erkennt das Finanzamt nicht an. Fällt das bei einer Prüfung auf, setzt es für das ganze Jahr die 1-%-Regel an, was meist teurer ist.` },
      { q: 'Reicht eine App, die Fahrten per GPS aufzeichnet?', a: `Ja, wenn die App die Fahrten automatisch erfasst, Sie Zweck und Geschäftspartner zeitnah ergänzen und spätere Änderungen protokolliert werden. Die Daten müssen sich für die Aufbewahrungsfrist exportieren lassen. Ein reines GPS-Protokoll ohne Angabe von Zweck und Kunde reicht für sich allein nicht.` },
      { q: 'Muss ich jedes Jahr dieselbe Methode wählen?', a: `Nein. Sie entscheiden je Fahrzeug und Kalenderjahr neu. Innerhalb eines Jahres ist ein Wechsel aber nicht möglich. Wer das Fahrtenbuch probeweise ein Jahr führt, sieht danach mit echten Zahlen, ob es sich lohnt, und kann im Folgejahr zur Pauschale zurückkehren.` },
      { q: 'Wie weise ich die betriebliche Nutzung über 50 % nach?', a: `Ein vollständiges Fahrtenbuch ist dafür nicht nötig. Es genügen Aufzeichnungen über einen repräsentativen Zeitraum von etwa drei Monaten, etwa mit Terminkalender und Kilometerständen. Bei Berufen mit typischerweise hohem Fahranteil, etwa im Außendienst oder Handwerk, geht das Finanzamt oft ohnehin davon aus.` },
    ],
  },
  en: {
    slug: 'company-car-logbook',
    nav: 'Car logbook',
    card: 'Logbook or 1 % rule: what private use of your business car costs.',
    title: 'Fahrtenbuch 2026: German car logbook vs the 1 % rule',
    description: 'Fahrtenbuch 2026: what a German car logbook must record, digital logbooks, common mistakes, logbook vs the 1 % rule, electric and hybrid cars. With calculator.',
    h1: 'Fahrtenbuch 2026: keeping a car logbook in Germany',
    intro: 'A logbook is never compulsory: if the car is used more than half for business, the 1 % rule applies without one. Workshop vans unfit for private use often carry no private share at all. A Fahrtenbuch (car logbook) proves the real private share of your business car in Germany. The calculator below compares it with the flat 1 % rule using your mileage and costs.',
    resume: (H) => {
      const x = k(H); const { a } = bsp(H);
      return `If you use a business car privately in Germany, the private share is added to your profit (s. 6(1) no. 4 Income Tax Act). You have two methods. The 1 % rule (<em>1-%-Regel</em>) adds ${H.pct(x.listenpreis_monat, 0)} a month of the gross list price, rounded down to the nearest hundred euros. For fully electric cars bought by 2030 with a list price up to ${H.eur(x.e_auto_bis)} the rate is ${H.pct(x.e_auto, 2)}. Pricier electric cars and qualifying plug-in hybrids pay ${H.pct(x.hybrid, 1)}. It is only allowed if business use exceeds ${H.pct(x.betrieblich_min, 0)}. A logbook (<em>Fahrtenbuch</em>) instead applies your actual costs in proportion to private kilometres. It must be kept as you go, complete and tamper-proof, with dates, odometer readings, destination, purpose and client. Example: list price ${H.eur(A.listenpreis)}, costs ${H.eur(A.gesamtkosten)}, ${H.pct(A.kmPrivat / A.kmGesamt, 0)} private. The flat rate comes to ${H.eur(a.einProzentGesamt)} a year, the logbook to ${H.eur(a.fahrtenbuchPrivat)}.`;
    },
    body: (H) => {
      const x = k(H); const { e } = bsp(H);
      return `<h2>What a Fahrtenbuch must record</h2>
<ul>
<li>Date and odometer reading at the start and end of every trip.</li>
<li>Destination with address, purpose, and the client or business partner visited.</li>
<li>Private trips: kilometres only. Trips between home and a separate workplace: marked as such.</li>
</ul>
<p>A digital logbook is accepted if later edits are technically impossible or visibly recorded. A spreadsheet you can freely edit does not pass.</p>
<h2>Mistakes that get a logbook rejected</h2>
<p>The tax office (<em>Finanzamt</em>) throws out logbooks written up afterwards, with gaps, with town names instead of addresses, or that do not match fuel receipts and garage invoices. The 1 % rule then applies for the whole year. You cannot switch methods mid-year.</p>
<h2>Logbook or 1 % rule: which wins</h2>
${vergleich(H)}
<p>An expensive car with little private driving favours the logbook. A cheap used car with high running costs and lots of private use favours the flat rate. As an electric car, the first one would cost only ${H.eur(e.einProzentGesamt)} a year at the flat rate, so a logbook rarely pays. If you drive to a workplace away from home, add ${H.pct(x.weg_monat_km, 2)} of the list price per kilometre of distance per month, minus the ${H.src('estg9', 'commuting allowance')}.</p>
<h2>Limits of the flat rate</h2>
<p>With business use of half or less, the 1 % rule is not available, and you show the private share at its proportional cost. If the flat rate exceeds the car's total costs, it is capped at those costs. If you reclaimed input VAT on the car, private use may also trigger VAT. A tax adviser (<em>Steuerberater</em>) can settle the details.</p>`;
    },
    faqs: (H) => [
      { q: 'Can I fill in the logbook at year end from my calendar?', a: `No. A logbook must be kept at the time, during or shortly after each trip. A reconstruction from your calendar, invoices or satnav history is not accepted. If an audit spots it, the tax office applies the 1 % rule for the whole year, which is usually more expensive than the logbook would have been.` },
      { q: 'Is a GPS tracking app good enough?', a: `Yes, if the app records trips automatically, you add purpose and client promptly, and any later change is logged. You must be able to export the data for the full retention period. A bare GPS track without purpose and client does not meet the requirements on its own.` },
      { q: 'Do I have to use the same method every year?', a: `No. You choose per car and per calendar year. Within a year you cannot switch. Keeping a logbook for one trial year gives you real figures, and you can go back to the flat rate the following year if it turns out cheaper.` },
      { q: 'How do I prove business use above 50 %?', a: `You do not need a full logbook for that. Records over a representative period of about three months, for example calendar entries plus odometer readings, are generally enough. For jobs that involve a lot of driving, such as field sales or trades, the tax office often assumes it anyway.` },
    ],
  },
});
