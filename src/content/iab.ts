import { defineGuide, type Helpers } from '../lib/guide-types';

// Beispiel: Kameraausrüstung, geplant für 2027, Kauf im Januar.
const KOSTEN = 14_000;
const GEWINN = 60_000;
const i = (H: Helpers) => H.M.J(2026).iab;
const bsp = (H: Helpers) => {
  const n = H.M.nutzungsdauer('kamera');
  return { n, r: H.M.iab(KOSTEN, GEWINN, n) };
};
const schritte = (H: Helpers) => {
  const { r } = bsp(H); const de = H.lang === 'de';
  return H.table(
    de ? ['Jahr', 'Schritt', 'Gewinnwirkung'] : ['Year', 'Step', 'Effect on profit'],
    [
      ['2026', de ? 'Investitionsabzugsbetrag' : 'Investment deduction', `− ${H.eur(r.abzug)}`],
      ['2027', de ? 'Hinzurechnung' : 'Add-back', `+ ${H.eur(r.abzug)}`],
      ['2027', de ? 'Kürzung der Kosten um denselben Betrag' : 'Cost basis cut by the same amount', `− ${H.eur(r.abzug)}`],
      ['2027', de ? 'Sonder-AfA auf die gekürzte Basis' : 'Special depreciation on the reduced basis', `− ${H.eur(r.sonderAfa)}`],
      ['2027', de ? 'Lineare AfA auf die gekürzte Basis' : 'Straight-line on the reduced basis', `− ${H.eur(r.linearRest)}`],
    ],
    undefined,
    ['l', 'l', 'r'],
  );
};

export default defineGuide({
  id: 'iab',
  group: 'anlage',
  order: 30,
  mini: 'iab',
  tool: 'mini',
  related: ['afa-tabelle', 'gwg', 'fahrtenbuch', 'einnahmenueberschussrechnung'],
  sources: ['estg7g'],
  de: {
    slug: 'investitionsabzugsbetrag',
    nav: 'Vor dem Kauf Steuern sparen (IAB)',
    card: 'Eine geplante Anschaffung schon heute vom Gewinn abziehen.',
    title: 'Investitionsabzugsbetrag 2026: § 7g EStG mit Sonder-AfA',
    description: 'Investitionsabzugsbetrag nach § 7g EStG 2026: Gewinngrenze, Höchstbetrag, Nutzung, Hinzurechnung, Sonder-AfA und was ohne Kauf passiert. Mit IAB-Rechner.',
    h1: 'Investitionsabzugsbetrag 2026: Abschreibung vor dem Kauf',
    intro: 'Mit dem Investitionsabzugsbetrag nach § 7g EStG ziehen Sie bis zur Hälfte einer geplanten Anschaffung schon vor dem Kauf vom Gewinn ab. Der Rechner unten zeigt die Wirkung für Ihr Vorhaben.',
    resume: (H) => {
      const x = i(H); const { r } = bsp(H);
      return `Der Investitionsabzugsbetrag (IAB, § 7g EStG) erlaubt kleinen Betrieben, bis zu ${H.pct(x.quote, 0)} der voraussichtlichen Kosten eines beweglichen Wirtschaftsguts schon in einem Jahr vor dem Kauf als Aufwand abzuziehen. Voraussetzungen: Ihr Gewinn im Abzugsjahr liegt bei höchstens ${H.eur(x.gewinngrenze)}, alle offenen Abzüge zusammen übersteigen ${H.eur(x.hoechst)} nicht, und Sie nutzen das Gut im Kaufjahr und im Folgejahr zu mindestens 90 % betrieblich. Gekauft werden muss innerhalb von 3 Jahren. Im Kaufjahr wird der Betrag dem Gewinn wieder hinzugerechnet, die Anschaffungskosten werden um denselben Betrag gekürzt. Dazu kommt eine Sonderabschreibung von bis zu ${H.pct(x.sonder_afa, 0)}, frei verteilbar auf 5 Jahre. Beispiel: Für Kameratechnik zu ${H.eur(KOSTEN)} sinkt der Gewinn im Planungsjahr um ${H.eur(r.abzug)}. Kaufen Sie nicht, wird der Abzug rückwirkend gestrichen und die Nachzahlung verzinst. Der IAB verschiebt Steuer also nur zeitlich, er schenkt sie nicht.`;
    },
    body: (H) => {
      const x = i(H); const { r, n } = bsp(H);
      return `<h2>Investitionsabzugsbetrag: die Voraussetzungen</h2>
<ul>
<li>Gewinn im Jahr des Abzugs höchstens ${H.eur(x.gewinngrenze)}, gleich ob Gewerbe oder freier Beruf.</li>
<li>Ein abnutzbares, bewegliches Wirtschaftsgut. Gebäude und Software-Lizenzen gehören nicht dazu.</li>
<li>Nutzung ausschließlich oder fast ausschließlich betrieblich, also zu mindestens 90 %, bis zum Ende des Jahres nach dem Kauf.</li>
<li>Höchstens ${H.eur(x.hoechst)} offene Abzüge für den ganzen Betrieb.</li>
</ul>
<p>Sie machen den Abzug in der Steuererklärung geltend, in der ${H.a('einnahmenueberschussrechnung', 'Einnahmenüberschussrechnung')} als eigene Zeile. Ein Antrag vorab ist nicht nötig.</p>
<h2>Die Mechanik in drei Schritten</h2>
<p>Kameraausrüstung für ${H.eur(KOSTEN)}, Nutzungsdauer ${H.num(n)} Jahre, Gewinn 2026 von ${H.eur(GEWINN)}, Kauf im Januar 2027:</p>
${schritte(H)}
<p>Im Kaufjahr ziehen Sie damit ${H.eur(r.ersterJahrGesamt)} an Abschreibung ab, ohne IAB wären es linear ${H.eur(r.ohne)}. Hinzurechnung und Kürzung heben sich auf. Zusammen mit dem Abzug 2026 haben Sie einen großen Teil der Kosten vorgezogen. Die Sonder-AfA steht nach ${H.src('estg7g', '§ 7g Abs. 5 und 6 EStG')} auch ohne vorherigen IAB zu. Dann zählt der Gewinn im Jahr vor dem Kauf, und die betriebliche Nutzung muss ebenso stimmen.</p>
<h2>Wenn Sie nicht kaufen</h2>
<p>Ist nach 3 Jahren nichts angeschafft, macht das Finanzamt den Abzug im ursprünglichen Jahr rückgängig und ändert den Bescheid. Die Nachzahlung wird verzinst. Gleiches gilt, wenn die betriebliche Nutzung zu früh unter die Grenze fällt. Sie können den Abzug auch selbst vorzeitig rückgängig machen. Einen Steuervorteil bringt der IAB also nur, wenn der Kauf wirklich kommt.</p>`;
    },
    faqs: (H) => [
      { q: 'Lohnt sich der Investitionsabzugsbetrag für einen Firmenwagen?', a: `Nur wenn Sie den Wagen zu mindestens 90 % betrieblich nutzen und das mit einem Fahrtenbuch belegen können. Bei einem gemischt genutzten Pkw, für den Sie die 1-%-Regel anwenden, ist diese Grenze praktisch nie erreicht. Dann wird der Abzug rückgängig gemacht, mit Zinsen. Mehr dazu auf der Seite zum ${H.a('fahrtenbuch', 'Fahrtenbuch')}.` },
      { q: 'Muss ich am Ende genau das geplante Gut kaufen?', a: `Nein. Das Gesetz verlangt keine Benennung im Voraus, der Abzug kann bei jedem begünstigten beweglichen Wirtschaftsgut hinzugerechnet werden. Hinzugerechnet werden höchstens ${H.pct(i(H).quote, 0)} der tatsächlichen Kosten. Kostet die Anschaffung weniger als geplant, wird der zu viel abgezogene Teil im ursprünglichen Abzugsjahr rückgängig gemacht, mit Zinsen auf die Nachzahlung.` },
      { q: 'Wie verteile ich die Sonder-AfA am besten?', a: `Sie dürfen die ${H.pct(i(H).sonder_afa, 0)} im Kaufjahr und den vier folgenden Jahren beliebig aufteilen, auch alles im ersten Jahr. Sinnvoll ist, sie in die Jahre mit dem höchsten Gewinn zu legen, weil dort der Grenzsteuersatz am höchsten ist. Die normale AfA läuft parallel weiter.` },
      { q: 'Kann ich den IAB noch nachträglich für 2025 geltend machen?', a: `Ja, solange der Steuerbescheid für 2025 noch nicht bestandskräftig ist oder aus anderen Gründen geändert werden kann. Die Gewinngrenze von ${H.eur(i(H).gewinngrenze)} muss für dieses Jahr eingehalten sein. Bei nachträglichen Abzügen schaut das Finanzamt genauer hin, ob wirklich eine Investition geplant war.` },
    ],
  },
  en: {
    slug: 'investment-deduction-7g',
    nav: 'Investment deduction',
    card: 'Deduct part of a planned purchase before you buy it.',
    title: 'Investitionsabzugsbetrag 2026: s. 7g EStG investment relief',
    description: 'Investitionsabzugsbetrag (s. 7g EStG) in 2026: profit limit, cap, 90 % business use, add-back, special depreciation and what happens if you never buy.',
    h1: 'Investitionsabzugsbetrag 2026: deduct before you buy',
    intro: 'The Investitionsabzugsbetrag (investment deduction under s. 7g EStG) lets you deduct up to half of a planned purchase from your profit before you buy. The calculator below shows the effect for your plan.',
    resume: (H) => {
      const x = i(H); const { r } = bsp(H);
      return `Germany's investment deduction (<em>Investitionsabzugsbetrag</em>, s. 7g Income Tax Act) lets small businesses claim up to ${H.pct(x.quote, 0)} of the expected cost of a movable asset as an expense in a year before they buy it. Conditions: profit in the year of the claim of no more than ${H.eur(x.gewinngrenze)}, total open deductions of no more than ${H.eur(x.hoechst)}, and business use of at least 90 % in the year of purchase and the year after. You must buy within 3 years. In the purchase year the deduction is added back to profit and the asset's cost basis is cut by the same amount. On top, special depreciation (<em>Sonder-AfA</em>) of up to ${H.pct(x.sonder_afa, 0)} can be spread freely over 5 years. Example: camera equipment planned at ${H.eur(KOSTEN)} lowers this year's profit by ${H.eur(r.abzug)}. If you never buy, the deduction is reversed retroactively and interest is charged on the extra tax.`;
    },
    body: (H) => {
      const x = i(H); const { r, n } = bsp(H);
      return `<h2>Investitionsabzugsbetrag: who qualifies</h2>
<ul>
<li>Profit in the year of the claim of ${H.eur(x.gewinngrenze)} or less, for traders and freelancers alike.</li>
<li>A movable asset that wears out. Buildings and software licences do not count.</li>
<li>Exclusive or almost exclusive business use, meaning at least 90 %, until the end of the year after purchase.</li>
<li>No more than ${H.eur(x.hoechst)} in open deductions across the business.</li>
</ul>
<p>You claim it in your tax return, as its own line in the ${H.a('einnahmenueberschussrechnung', 'cash-basis accounts (EÜR)')}. No advance application is needed.</p>
<h2>How it works, step by step</h2>
<p>Camera equipment at ${H.eur(KOSTEN)}, a ${H.num(n)}-year useful life, 2026 profit of ${H.eur(GEWINN)}, bought in January 2027:</p>
${schritte(H)}
<p>In the purchase year you depreciate ${H.eur(r.ersterJahrGesamt)}, against ${H.eur(r.ohne)} straight-line without the relief. Add-back and basis cut cancel out. Together with the 2026 deduction, much of the cost has been pulled forward. Under ${H.src('estg7g', 's. 7g(5) and (6) EStG')}, the special depreciation is also available without a prior deduction. The profit test then applies to the year before purchase, and the business-use test still applies.</p>
<h2>If you do not buy</h2>
<p>If nothing is bought within 3 years, the tax office (<em>Finanzamt</em>) reverses the deduction in the original year and amends that assessment. Interest runs on the extra tax. The same happens if business use drops below the limit too early. You may also reverse it yourself. The relief only pays off if the purchase really happens.</p>`;
    },
    faqs: (H) => [
      { q: 'Is the investment deduction worth it for a company car?', a: `Only if the car is used at least 90 % for business and you can prove it with a logbook. A car with mixed use taxed under the 1 % rule almost never meets that test. The deduction is then reversed with interest. See our page on the ${H.a('fahrtenbuch', 'car logbook (Fahrtenbuch)')} for how to keep one.` },
      { q: 'Do I have to buy exactly the asset I planned?', a: `No. The law does not require you to name the asset in advance, and the deduction can be added back on any qualifying movable asset. At most ${H.pct(i(H).quote, 0)} of the actual cost is added back. If the purchase costs less than planned, the excess is reversed in the original year, with interest on the extra tax.` },
      { q: 'How should I spread the special depreciation?', a: `You may split the ${H.pct(i(H).sonder_afa, 0)} any way you like across the purchase year and the four following years, even all of it in year one. It usually makes sense to put it in the years with the highest profit, where your marginal tax rate is highest. Normal depreciation runs alongside it.` },
      { q: 'Can I still claim the deduction for 2025?', a: `Yes, as long as your 2025 assessment is not yet final or can still be amended for another reason. The ${H.eur(i(H).gewinngrenze)} profit limit must be met for that year. With late claims, the tax office looks more closely at whether a purchase was genuinely planned.` },
    ],
  },
});
