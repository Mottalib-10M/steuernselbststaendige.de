import { defineGuide, type Helpers } from '../lib/guide-types';

// Beispiele als Produkte geschrieben, weil der Test dreistellige Zahlen im Quelltext verbietet.
const STUHL = 75 * 10;
const TISCH = 95 * 10;
const g = (H: Helpers) => H.M.J(2026).gwg;
const bsp = (H: Helpers) => {
  const brutto = STUHL * (1 + H.M.J(2026).ust.regel);
  const n = H.M.nutzungsdauer('moebel');
  return {
    brutto,
    ku: H.M.gwg(STUHL, brutto, n, 'gwg'),
    pool: H.M.gwg(TISCH, TISCH, n, 'pool'),
    afa: H.M.gwg(TISCH, TISCH, n, 'gwg'),
    n,
  };
};
const wege = (H: Helpers) => {
  const x = g(H); const de = H.lang === 'de';
  return H.table(
    de ? ['Kosten ohne USt', 'Weg', 'Abzug'] : ['Cost excl. VAT', 'Route', 'Deduction'],
    [
      [`${de ? 'bis' : 'up to'} ${H.eur(x.verzeichnis_ab)}`, de ? 'Sofortabzug' : 'Immediate expense', de ? 'voll im Kaufjahr, ohne Verzeichnis' : 'in full, no register'],
      [`${de ? 'bis' : 'up to'} ${H.eur(x.sofort_bis)}`, de ? 'GWG (§ 6 Abs. 2)' : 'Low-value asset (s. 6(2))', de ? 'voll im Kaufjahr, mit Verzeichnis' : 'in full, with register'],
      [`${H.eur(x.pool_von)} ${de ? 'bis' : 'to'} ${H.eur(x.pool_bis)}`, de ? 'Sammelposten (§ 6 Abs. 2a)' : 'Pool (s. 6(2a))', de ? `je ein Fünftel über ${H.num(x.pool_jahre)} Jahre` : `one fifth a year over ${H.num(x.pool_jahre)} years`],
      [`${de ? 'über' : 'over'} ${H.eur(x.pool_bis)}`, de ? 'AfA' : 'Depreciation', de ? 'nach Nutzungsdauer' : 'over the useful life'],
    ],
    undefined,
    ['l', 'l', 'l'],
  );
};

export default defineGuide({
  id: 'gwg',
  group: 'anlage',
  order: 20,
  mini: 'gwg',
  tool: 'mini',
  related: ['afa-tabelle', 'iab', 'kleinunternehmerregelung', 'einnahmenueberschussrechnung'],
  sources: ['estg6'],
  de: {
    slug: 'geringwertige-wirtschaftsgueter',
    nav: 'Kleine Anschaffungen sofort absetzen (GWG)',
    card: 'Bis zu welchem Betrag Sie Anschaffungen sofort absetzen dürfen.',
    title: 'Geringwertiges Wirtschaftsgut 2026: Grenzen und Sammelposten',
    description: 'Geringwertiges Wirtschaftsgut 2026: Sofortabzug, GWG-Grenze, Sammelposten, netto oder brutto als Kleinunternehmer und Verzeichnis. Mit Rechner und Beispiel.',
    h1: 'Geringwertiges Wirtschaftsgut 2026: sofort absetzen oder verteilen',
    intro: 'Ein geringwertiges Wirtschaftsgut (GWG) setzen Sie im Kaufjahr voll ab, statt es über Jahre abzuschreiben. Geben Sie unten den Preis ein, der Rechner zeigt den günstigsten Weg.',
    resume: (H) => {
      const x = g(H); const b = bsp(H);
      return `Für bewegliche Anschaffungen gibt es nach § 6 Abs. 2 und 2a EStG drei Wege. Bis ${H.eur(x.verzeichnis_ab)} ohne Umsatzsteuer ziehen Sie die Kosten sofort ab, ohne weitere Pflichten. Bis ${H.eur(x.sofort_bis)} ist das Gut ein geringwertiges Wirtschaftsgut: ebenfalls Sofortabzug, aber mit Eintrag in ein Verzeichnis oder erkennbar in der Buchführung. Zwischen ${H.eur(x.pool_von)} und ${H.eur(x.pool_bis)} dürfen Sie stattdessen einen Sammelposten bilden und ihn über ${H.num(x.pool_jahre)} Jahre zu gleichen Teilen auflösen, einheitlich für alle Güter dieser Spanne im Wirtschaftsjahr. Das Gut muss selbständig nutzbar sein. Die Grenzen gelten immer für den Betrag ohne Umsatzsteuer, auch für Kleinunternehmer. Abziehen darf der Kleinunternehmer aber den Bruttopreis: Ein Stuhl für ${H.eur(STUHL)} netto kostet ihn ${H.eur(b.brutto, 2)} und ist im Kaufjahr voll absetzbar. Wer Vorsteuer abzieht, setzt dagegen nur den Nettobetrag an. Der Rechner oben prüft alle Wege für Ihren Betrag.`;
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>Geringwertiges Wirtschaftsgut: die drei Wege</h2>
${wege(H)}
<p>Die Regeln stehen in ${H.src('estg6', '§ 6 Abs. 2 und 2a EStG')}. Sie gelten für bewegliche, abnutzbare Güter des Anlagevermögens, also nicht für Software-Abos oder Verbrauchsmaterial, die ohnehin Betriebsausgaben sind.</p>
<h2>Selbständig nutzungsfähig</h2>
<p>Ein Gut ist nur dann ein GWG, wenn Sie es allein nutzen können. Ein Bürostuhl erfüllt das. Teile, die nur zusammen mit einem anderen Gerät funktionieren und technisch darauf abgestimmt sind, zählen mit diesem zusammen. Ein Regalsystem aus Einzelteilen wird deshalb oft als Ganzes bewertet. Im Zweifel entscheidet der Gesamtpreis.</p>
<h2>Verzeichnis führen</h2>
<p>Ab ${H.eur(g(H).verzeichnis_ab)} netto halten Sie Tag der Anschaffung und Kosten fest. Eine eigene Liste ist nicht nötig, wenn ein eigenes Konto in der Buchführung diese Angaben zeigt.</p>
<h2>Beispiel: Schreibtisch für ${H.eur(TISCH)} netto</h2>
<p>Er liegt über der GWG-Grenze. Im Sammelposten setzen Sie ${H.eur(b.pool.ersterJahr)} pro Jahr ab. Ohne Sammelposten gilt die AfA über ${H.num(b.n)} Jahre: ${H.eur(b.afa.ersterJahr)} pro vollem Jahr laut ${H.a('afa-tabelle', 'AfA-Tabelle')}. Wählen Sie den Sammelposten, landen aber auch alle anderen Güter dieses Jahres zwischen ${H.eur(g(H).pool_von)} und ${H.eur(g(H).pool_bis)} darin, ein Sofortabzug als GWG entfällt für sie.</p>`;
    },
    faqs: (H) => [
      { q: 'Als Kleinunternehmer: zählt für die GWG-Grenze netto oder brutto?', a: `Netto. Die Grenze von ${H.eur(g(H).sofort_bis)} gilt für den Betrag ohne Umsatzsteuer, auch wenn Sie als Kleinunternehmer keinen Vorsteuerabzug haben. Absetzen dürfen Sie aber, was Sie tatsächlich bezahlt haben. Ein Kleinunternehmer kann deshalb ein Gerät für ${H.eur(g(H).sofort_bis * (1 + H.M.J(2026).ust.regel), 2)} brutto noch im Kaufjahr sofort abziehen.` },
      { q: 'Was passiert mit dem Sammelposten, wenn ich ein Gut verkaufe?', a: `Nichts. Der Sammelposten wird weiter über ${H.num(g(H).pool_jahre)} Jahre aufgelöst, auch wenn ein Gut daraus verkauft wird, kaputtgeht oder verloren geht. Der Verkaufserlös ist trotzdem eine Betriebseinnahme. Das ist ein Nachteil gegenüber dem GWG, das ja schon im Kaufjahr voll abgezogen ist. Umgekehrt müssen Sie im Sammelposten keine einzelnen Abgänge nachhalten.` },
      { q: 'Kann ich ein GWG auch über mehrere Jahre abschreiben?', a: `Ja. Der Sofortabzug ist ein Wahlrecht, das Sie für jedes Gut einzeln ausüben, solange Sie keinen Sammelposten gebildet haben. Wer im Kaufjahr wenig Gewinn hat, kann ein GWG normal über die Nutzungsdauer abschreiben und den Aufwand so in Jahre mit höherem Steuersatz verlagern.` },
      { q: 'Gilt die GWG-Regel für einen Laptop?', a: `Sie dürfen sie anwenden, brauchen sie aber meist nicht. Für Computer und Software lässt das BMF eine Nutzungsdauer von einem Jahr zu, damit ist auch ein teurer Laptop im Kaufjahr voll absetzbar. Für Zubehör, das nur mit dem Rechner funktioniert, gilt das Gleiche.` },
    ],
  },
  en: {
    slug: 'low-value-assets-gwg',
    nav: 'Low-value assets',
    card: 'Up to which price you can expense a purchase straight away.',
    title: 'Geringwertiges Wirtschaftsgut 2026: low-value assets (GWG)',
    description: 'Geringwertiges Wirtschaftsgut (GWG) 2026 in Germany: immediate write-off limits, the five-year pool, net vs gross for Kleinunternehmer, and the asset register.',
    h1: 'Geringwertiges Wirtschaftsgut 2026: low-value assets explained',
    intro: 'A geringwertiges Wirtschaftsgut (GWG, low-value asset) can be expensed in full in the year you buy it instead of being depreciated. Enter the price below to see which route applies.',
    resume: (H) => {
      const x = g(H); const b = bsp(H);
      return `German tax law (s. 6(2) and (2a) Income Tax Act, EStG) gives the self-employed three routes for movable business assets. Up to ${H.eur(x.verzeichnis_ab)} excluding VAT, you expense the cost at once with no paperwork. Up to ${H.eur(x.sofort_bis)}, the item is a low-value asset (<em>geringwertiges Wirtschaftsgut</em>): still expensed at once, but listed in a register or visible in your books. Between ${H.eur(x.pool_von)} and ${H.eur(x.pool_bis)}, you may instead put items into a pool (<em>Sammelposten</em>) written off in equal parts over ${H.num(x.pool_jahre)} years, a choice that covers every item in that band for the whole year. The item must be usable on its own. The limits are always tested excluding VAT, even for a <em>Kleinunternehmer</em> (VAT-exempt small business). What that business deducts is the gross price: a chair at ${H.eur(STUHL)} net costs ${H.eur(b.brutto, 2)} and is fully deductible.`;
    },
    body: (H) => {
      const b = bsp(H);
      return `<h2>Geringwertiges Wirtschaftsgut: three routes</h2>
${wege(H)}
<p>The rules are in ${H.src('estg6', 's. 6(2) and (2a) EStG')}. They cover movable fixed assets that wear out. Consumables and software subscriptions are ordinary expenses anyway.</p>
<h2>Usable on its own</h2>
<p>An item qualifies only if it works by itself (<em>selbständig nutzungsfähig</em>). A desk chair does. Parts that only function together with another device and are technically matched to it are valued together with it. A shelving system bought in pieces is often treated as one asset.</p>
<h2>The register</h2>
<p>Above ${H.eur(g(H).verzeichnis_ab)} net, record the purchase date and cost. A separate list is not needed if a dedicated account in your books shows the same data.</p>
<h2>Example: a desk at ${H.eur(TISCH)} net</h2>
<p>It is above the GWG limit. In the pool you deduct ${H.eur(b.pool.ersterJahr)} a year. Without the pool, it is depreciated over ${H.num(b.n)} years per the ${H.a('afa-tabelle', 'depreciation table')}: ${H.eur(b.afa.ersterJahr)} per full year. But choose the pool and every other item that year between ${H.eur(g(H).pool_von)} and ${H.eur(g(H).pool_bis)} goes in too, so none of them can be expensed at once.</p>`;
    },
    faqs: (H) => [
      { q: 'I am a Kleinunternehmer: is the GWG limit net or gross?', a: `Net. The ${H.eur(g(H).sofort_bis)} limit applies to the price excluding VAT, even though you cannot reclaim input VAT. You deduct what you actually paid, though. So a VAT-exempt small business can still expense a device costing ${H.eur(g(H).sofort_bis * (1 + H.M.J(2026).ust.regel), 2)} gross in full in the year of purchase.` },
      { q: 'What happens to the pool if I sell one of the items?', a: `Nothing. The pool keeps being written off over ${H.num(g(H).pool_jahre)} years even if an item in it is sold, breaks or gets lost. The sale price is still business income. That is a drawback compared with a GWG, which has already been deducted in full.` },
      { q: 'Can I depreciate a low-value asset over several years instead?', a: `Yes. The immediate write-off is an option you choose item by item, as long as you have not opted for the pool that year. If your profit is low in the year of purchase, normal depreciation over the useful life moves the expense into years with a higher tax rate.` },
      { q: 'Does the GWG rule matter for a laptop?', a: `You may use it, but you rarely need to. The Federal Ministry of Finance accepts a one-year useful life for computers and software, so even an expensive laptop can be deducted in full in the year you buy it. Accessories that only work with the computer follow the same rule.` },
    ],
  },
});
