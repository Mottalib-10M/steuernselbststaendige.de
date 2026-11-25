import { defineGuide, type Helpers } from '../lib/guide-types';

// Beispiel: Pkw (Kosten siehe KOSTEN), gekauft im Oktober 2026 (degressive AfA zulässig).
const KOSTEN = 30_000;
const bsp = (H: Helpers) => {
  const n = H.M.nutzungsdauer('pkw');
  const lin = H.M.afaLinear(KOSTEN, n, 2026, 10);
  const deg = H.M.afaDegressiv(KOSTEN, n, 2026, 10, 2026);
  return { n, lin, deg, satz: H.M.degressivSatz(n, 2026) };
};
const d = (H: Helpers) => H.M.J(2026).afa_degressiv;
const liste = (H: Helpers) =>
  H.table(
    H.lang === 'de' ? ['Wirtschaftsgut', 'Nutzungsdauer', 'Fundstelle'] : ['Asset', 'Useful life', 'Reference'],
    H.P.afa_tabelle.map((a) => [a[H.lang], `${H.num(a.jahre)} ${H.lang === 'de' ? (a.jahre === 1 ? 'Jahr' : 'Jahre') : (a.jahre === 1 ? 'year' : 'years')}`, a.fundstelle]),
    H.lang === 'de' ? 'Häufige Wirtschaftsgüter von Selbstständigen' : 'Assets self-employed people buy most often',
    ['l', 'r', 'l'],
  );
const vergleich = (H: Helpers) => {
  const b = bsp(H);
  const rows = b.lin.slice(0, 3).map((z, i) => [String(z.jahr), H.eur(z.afa), H.eur(b.deg[i]?.afa ?? 0)]);
  return H.table(H.lang === 'de' ? ['Jahr', 'Linear', 'Degressiv'] : ['Year', 'Straight-line', 'Declining'], rows, undefined, ['l', 'r', 'r']);
};

export default defineGuide({
  id: 'afa-tabelle',
  group: 'anlage',
  order: 10,
  mini: 'afa',
  tool: 'mini',
  related: ['gwg', 'iab', 'fahrtenbuch', 'einnahmenueberschussrechnung'],
  sources: ['estg7', 'afaAv', 'bmfDigital'],
  de: {
    slug: 'afa-tabelle',
    nav: 'Abschreibung (AfA-Tabelle)',
    card: 'Nutzungsdauer nachschlagen und die Abschreibung für 2026 berechnen.',
    title: 'AfA-Tabelle 2026: Nutzungsdauer, lineare und degressive AfA',
    description: 'AfA-Tabelle 2026 für Selbstständige: Nutzungsdauer von Pkw, Möbeln, Kamera und Co., lineare und degressive AfA, Computer in einem Jahr. Mit AfA-Rechner.',
    h1: 'AfA-Tabelle 2026: Nutzungsdauer und Abschreibung berechnen',
    intro: 'Die AfA-Tabelle sagt Ihnen, über wie viele Jahre Sie ein Wirtschaftsgut abschreiben. Wählen Sie unten das Gut und den Kaufmonat, der Rechner zeigt die Abschreibung je Jahr.',
    resume: (H) => {
      const b = bsp(H);
      return `Wer als Selbstständiger ein Wirtschaftsgut über ${H.eur(H.M.J(2026).gwg.pool_bis)} netto kauft, verteilt die Kosten über die Nutzungsdauer (§ 7 EStG). Die Dauer steht in der amtlichen AfA-Tabelle für allgemein verwendbare Anlagegüter: Pkw ${H.num(b.n)} Jahre, Büromöbel ${H.num(H.M.nutzungsdauer('moebel'))} Jahre, Smartphone ${H.num(H.M.nutzungsdauer('handy'))} Jahre. Computer und Software dürfen Sie nach dem BMF-Schreiben vom 22.02.2022 mit einem Jahr ansetzen. Im Kaufjahr zählt nur der Anteil ab dem Kaufmonat. Für Käufe vom ${H.date(d(H).von)} bis ${H.date(d(H).bis)} ist die degressive AfA wieder erlaubt: das Dreifache des linearen Satzes, höchstens ${H.pct(d(H).max, 0)} vom Restwert. Beispiel: Ein Pkw für ${H.eur(KOSTEN)}, gekauft im Oktober 2026, bringt linear ${H.eur(b.lin[0].afa)} im ersten Jahr, degressiv ${H.eur(b.deg[0].afa)}. Später wechseln Sie zur linearen AfA, sobald sie höher ist. Über die ganze Laufzeit bleibt die Summe gleich, nur der Zeitpunkt verschiebt sich.`;
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>AfA-Tabelle: die wichtigsten Nutzungsdauern</h2>
<p>Die Werte stammen aus der ${H.src('afaAv', 'AfA-Tabelle für allgemein verwendbare Anlagegüter')} und dem ${H.src('bmfDigital', 'BMF-Schreiben zur Nutzungsdauer von Hardware und Software')}. Die Tabelle bindet Sie nicht, das Finanzamt folgt ihr aber. Wer kürzer abschreiben will, muss das begründen.</p>
${liste(H)}
<h2>Linear: gleiche Beträge, ab dem Kaufmonat</h2>
<p>Die lineare AfA teilt die Kosten gleichmäßig auf. Im Kaufjahr setzen Sie nur die Monate ab dem Kaufmonat an. Wer im Oktober kauft, schreibt also drei Zwölftel ab.</p>
<h2>Degressiv: mehr am Anfang</h2>
<p>Für bewegliche Güter, die Sie vom ${H.date(d(H).von)} bis ${H.date(d(H).bis)} anschaffen, erlaubt ${H.src('estg7', '§ 7 Abs. 2 EStG')} die degressive AfA. Der Satz beträgt das ${H.num(d(H).faktor)}-Fache des linearen Satzes und höchstens ${H.pct(d(H).max, 0)}. Beim Pkw mit ${H.num(b.n)} Jahren sind das ${H.pct(b.satz, 0)} vom jeweiligen Restwert. Unser Beispiel mit ${H.eur(KOSTEN)} netto, gekauft im Oktober 2026:</p>
${vergleich(H)}
<p>Der Vorteil liegt im Zeitpunkt: Die Summe bleibt gleich, aber der Gewinn sinkt früher. Liegen Sie unter ${H.eur(H.M.J(2026).gwg.sofort_bis)}, lohnt der Blick auf ${H.a('gwg', 'geringwertige Wirtschaftsgüter')}. Planen Sie einen Kauf, prüfen Sie vorher den ${H.a('iab', 'Investitionsabzugsbetrag')}.</p>`;
    },
    faqs: (H) => [
      { q: 'Darf ich den Laptop im Kaufjahr komplett absetzen?', a: `Ja, nach dem BMF-Schreiben vom 22.02.2022 dürfen Sie für Computer, Notebook und Software eine Nutzungsdauer von einem Jahr ansetzen. Das Finanzamt beanstandet nicht, wenn Sie die Kosten im Kaufjahr voll abziehen, auch bei einem Kauf im Dezember. Es ist ein Wahlrecht: Sie dürfen auch länger abschreiben, etwa wenn Ihr Gewinn im Kaufjahr niedrig ist.` },
      { q: 'Gilt die degressive AfA auch für gebrauchte Güter?', a: `Ja, entscheidend ist, dass es ein bewegliches Wirtschaftsgut ist und Sie es zwischen dem ${H.date(d(H).von)} und dem ${H.date(d(H).bis)} anschaffen. Für einen gebrauchten Pkw schätzen Sie die restliche Nutzungsdauer, statt die volle Tabellendauer anzusetzen. Gebäude und immaterielle Güter wie Software fallen nicht unter diese Regel.` },
      { q: 'Was passiert, wenn ich das Gut vor Ende der Nutzungsdauer verkaufe?', a: `Sie schreiben bis zum Verkaufsmonat ab. Der dann noch offene Restwert wird als Betriebsausgabe gebucht, der Verkaufspreis ist eine Betriebseinnahme. Die Differenz wirkt sich im Verkaufsjahr auf Ihren Gewinn aus. Auch bei privater Mitnutzung, etwa beim Pkw, zählt der Verkaufspreis voll als Einnahme.` },
      { q: 'Muss ich den Kaufpreis brutto oder netto abschreiben?', a: `Mit Vorsteuerabzug schreiben Sie den Nettobetrag ab, die Umsatzsteuer holen Sie über die Voranmeldung zurück. Als Kleinunternehmer haben Sie keinen Vorsteuerabzug, also schreiben Sie den Bruttobetrag ab. Die Nutzungsdauer laut AfA-Tabelle ist in beiden Fällen dieselbe, und auch der Kaufmonat zählt gleich.` },
    ],
  },
  en: {
    slug: 'depreciation-table-germany',
    nav: 'Depreciation table',
    card: 'Look up useful lives and work out your 2026 depreciation.',
    title: 'AfA-Tabelle 2026: German depreciation table for assets',
    description: 'AfA-Tabelle 2026 for the self-employed in Germany: useful life of cars, furniture and cameras, straight-line and declining depreciation, laptops in one year.',
    h1: 'AfA-Tabelle 2026: useful lives and depreciation in Germany',
    intro: 'The AfA-Tabelle (official depreciation table) tells you over how many years you write off a business asset in Germany. Pick the asset and the month you bought it below to see the yearly amount.',
    resume: (H) => {
      const b = bsp(H);
      return `If you are self-employed in Germany and buy an asset costing more than ${H.eur(H.M.J(2026).gwg.pool_bis)} net, you spread its cost over its useful life (s. 7 Income Tax Act, EStG). That life comes from the official AfA-Tabelle for general-purpose assets: ${H.num(b.n)} years for a car, ${H.num(H.M.nutzungsdauer('moebel'))} for office furniture, ${H.num(H.M.nutzungsdauer('handy'))} for a smartphone. Under a Federal Ministry of Finance (BMF) letter of 22 February 2022, computers and software may be written off over one year. In the year of purchase, only the months from the purchase month onwards count. For assets bought between ${H.date(d(H).von)} and ${H.date(d(H).bis)}, declining-balance depreciation is back: three times the straight-line rate, capped at ${H.pct(d(H).max, 0)} of the remaining value. A car costing ${H.eur(KOSTEN)} bought in October 2026 gives ${H.eur(b.lin[0].afa)} straight-line in year one, or ${H.eur(b.deg[0].afa)} declining.`;
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>AfA-Tabelle: the useful lives that matter</h2>
<p>Figures come from the ${H.src('afaAv', 'official table for general-purpose assets')} and the ${H.src('bmfDigital', 'BMF letter on computer hardware and software')}. The table is not law, but the tax office (<em>Finanzamt</em>) applies it. A shorter life needs a documented reason.</p>
${liste(H)}
<h2>Straight-line, counted by month</h2>
<p>Straight-line depreciation (<em>lineare AfA</em>) spreads the cost evenly. In the first year you claim only the months from the purchase month. Buy in October and you claim three twelfths.</p>
<h2>Declining balance for 2025 to 2027 purchases</h2>
<p>For movable assets acquired between ${H.date(d(H).von)} and ${H.date(d(H).bis)}, ${H.src('estg7', 's. 7(2) EStG')} allows declining-balance depreciation (<em>degressive AfA</em>): ${H.num(d(H).faktor)} times the straight-line rate, no more than ${H.pct(d(H).max, 0)}. For a car with a ${H.num(b.n)}-year life that is ${H.pct(b.satz, 0)} of the remaining value each year. Our car at ${H.eur(KOSTEN)} net, bought in October 2026:</p>
${vergleich(H)}
<p>Same total, earlier deduction. Below ${H.eur(H.M.J(2026).gwg.sofort_bis)}, check the rules on ${H.a('gwg', 'low-value assets')}. Planning a purchase? Look at the ${H.a('iab', 'investment deduction')} first.</p>`;
    },
    faqs: (H) => [
      { q: 'Can I write off a new laptop in the year I buy it?', a: `Yes. Under the BMF letter of 22 February 2022 you may use a one-year useful life for computers, laptops and software, and the tax office accepts the full cost in the year of purchase, even if you buy in December. It is an option: with a low profit that year, you may spread the cost instead.` },
      { q: 'Does declining depreciation apply to second-hand assets?', a: `Yes. What counts is that the asset is movable and that you acquire it between ${H.date(d(H).von)} and ${H.date(d(H).bis)}. For a used car you estimate the remaining useful life rather than taking the full table figure. Buildings and intangible assets such as software are outside this rule.` },
      { q: 'What happens if I sell the asset before it is fully written off?', a: `You claim depreciation up to the month of sale. The remaining book value then becomes a business expense, and the sale price is business income. The difference hits your profit in the year of sale. For a car you also used privately, the full sale price still counts as income.` },
      { q: 'Do I depreciate the price with or without VAT?', a: `If you reclaim input VAT, you depreciate the net amount and recover the VAT through your VAT returns. As a <em>Kleinunternehmer</em> (small business exempt from VAT) you cannot reclaim it, so you depreciate the gross price. The useful life from the table is the same in both cases.` },
    ],
  },
});
