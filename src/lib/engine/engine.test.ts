/**
 * Moteur : cas de référence tirés des textes (§ 32a EStG, KSK « Aktuelle Werte 2026 », DRV) et sondes aux bornes
 * (RECETTE §17.4, points 4 et 5). Chaque valeur attendue porte sa source en commentaire.
 */
import { describe, it, expect } from 'vitest';
import {
  estGrund, est, soli, gewerbesteuer, kvFreiwillig, ksk, rvPflicht, rvEckwerte, pvSatz, abgaben, vorauszahlung,
  kleinunternehmer, voranmeldung, zahllast, reverseCharge, ustIdPruefen, steuerAusBrutto, istVersteuerung, sondervorauszahlung,
  afaLinear, afaDegressiv, degressivZulaessig, degressivSatz, gwg, iab, kfz, verspaetungszuschlag, angefangeneMonate, nachforderung,
  statusIndizien, euer, kuenstlersozialabgabe, J,
} from './index';

describe('§ 32a EStG 2026', () => {
  it('Grundfreibetrag 12 348 € : keine Steuer', () => { expect(estGrund(12348)).toBe(0); expect(estGrund(12349)).toBe(0); });
  it('Übergang Zone 1/2 stetig (1 034,87 €)', () => { expect(estGrund(17799)).toBe(1034); expect(estGrund(17800)).toBe(1035); });
  it('Übergang Zone 2/3 stetig (18 213 €)', () => { expect(estGrund(69878)).toBe(18213); expect(estGrund(69879)).toBe(18213); });
  it('zvE 50 000 € → 10 548 €, 100 000 € → 30 864 €', () => { expect(estGrund(50000)).toBe(10548); expect(estGrund(100000)).toBe(30864); });
  it('Reichensteuer ab 277 826 €', () => { expect(estGrund(300000)).toBe(Math.floor(0.45 * 300000 - 19470.38)); });
  it('Splitting = 2 × Grundtarif der Hälfte', () => { expect(est(100000, 2026, true)).toBe(2 * estGrund(50000)); });
  it('2027 : Tarif 2026, solange der neue nicht beschlossen ist', () => { expect(estGrund(50000, 2027)).toBe(estGrund(50000, 2026)); });
});

describe('Solidaritätszuschlag', () => {
  it('bis Freigrenze 20 350 € null', () => { expect(soli(20350)).toBe(0); });
  it('Milderungszone 11,9 %', () => { expect(soli(30864)).toBeCloseTo((30864 - 20350) * 0.119, 1); });
  it('voll 5,5 % weit darüber', () => { expect(soli(100000)).toBeCloseTo(5500, 1); });
});

describe('Gewerbesteuer (§ 11 GewStG, § 35 EStG)', () => {
  it('Gewinn 60 000 €, Hebesatz 400 % : 4 968 €, voll angerechnet', () => {
    const g = gewerbesteuer(60000, 400, 20000);
    expect(g.gewerbeertrag).toBe(35500); expect(g.messbetrag).toBe(1242); expect(g.gewst).toBe(4968); expect(g.anrechnung).toBe(4968); expect(g.netto).toBe(0);
  });
  it('Hebesatz 500 % : Anrechnung auf 4,0 × Messbetrag begrenzt', () => { const g = gewerbesteuer(60000, 500, 20000); expect(g.gewst).toBe(6210); expect(g.anrechnung).toBe(4968); expect(g.netto).toBe(1242); });
  it('unter dem Freibetrag null', () => { expect(gewerbesteuer(24500, 450, 5000).gewst).toBe(0); });
  it('Anrechnung höchstens die Einkommensteuer', () => { expect(gewerbesteuer(60000, 400, 1000).anrechnung).toBe(1000); });
  it('Hebesatz unter 200 % wird auf 200 % gesetzt', () => { expect(gewerbesteuer(60000, 100, 20000).gewst).toBe(2484); });
});

describe('KSK « Aktuelle Werte 2026 » (Beispiel 10 000 €/Jahr und Grenzbeiträge)', () => {
  it('RV 77,50 €, KV 60,83 € (ohne Zusatzbeitrag), PV 20,00 € kinderlos / 15,00 € mit Kind', () => {
    expect(ksk(10000, { zusatz: 0 }).rv).toBe(77.5); expect(ksk(10000, { zusatz: 0 }).kv).toBe(60.83);
    expect(ksk(10000, { zusatz: 0 }).pv).toBe(20); expect(ksk(10000, { zusatz: 0, kinder: 1 }).pv).toBe(15);
  });
  it('Mindestbeiträge 30,23 / 48,12 / 15,82 €', () => { const k = ksk(1000, { zusatz: 0 }); expect(k.rv).toBe(30.23); expect(k.kv).toBe(48.12); expect(k.pv).toBe(15.82); expect(k.unterMindest).toBe(true); });
  it('Höchstbeiträge 785,85 / 424,31 / 139,50 €', () => { const k = ksk(500000, { zusatz: 0 }); expect(k.rv).toBe(785.85); expect(k.kv).toBe(424.31); expect(k.pv).toBe(139.5); });
  it('Künstlersozialabgabe 4,9 % 2026, 5,0 % 2027', () => { expect(kuenstlersozialabgabe(10000)).toBe(490); expect(kuenstlersozialabgabe(10000, 2027)).toBe(500); });
});

describe('Freiwillige GKV (§ 240 SGB V)', () => {
  it('unter der Mindestbemessung 1 318,33 € gerechnet', () => { const k = kvFreiwillig(800); expect(k.basis).toBe(1318.33); expect(k.mindest).toBe(true); expect(k.kv).toBeCloseTo(1318.33 * 0.169, 1); });
  it('BBG 5 812,50 € 2026, 6 375 € 2027', () => { expect(kvFreiwillig(9000).basis).toBe(5812.5); expect(kvFreiwillig(9000, { jahr: 2027 }).basis).toBe(6375); });
  it('Krankengeld : allgemeiner Satz 14,6 %', () => { expect(kvFreiwillig(3000, { krankengeld: true, zusatz: 0 }).kv).toBe(438); });
  it('PV : 4,2 % kinderlos, 3,6 % ein Kind, 2,6 % fünf Kinder', () => { expect(pvSatz(0)).toBeCloseTo(0.042, 6); expect(pvSatz(1)).toBeCloseTo(0.036, 6); expect(pvSatz(5)).toBeCloseTo(0.026, 6); expect(pvSatz(8)).toBeCloseTo(0.026, 6); });
});

describe('Rentenversicherungspflicht (DRV-Werte 2026)', () => {
  it('Regelbeitrag 735,63 €, halber 367,82 €, Mindest 112,16 €, Höchst 1 571,70 €', () => { expect(rvEckwerte()).toEqual({ regel: 735.63, halb: 367.82, mindest: 112.16, hoechst: 1571.7 }); });
  it('2027 : Regelbeitrag 768,18 € (Bezugsgröße 4 130 €)', () => { expect(rvEckwerte(2027).regel).toBe(768.18); });
  it('Gewinn bis 603 € im Monat : versicherungsfrei', () => { expect(rvPflicht(603, 'regel').frei).toBe(true); expect(rvPflicht(604, 'einkommen').beitrag).toBeCloseTo(604 * 0.186, 1); });
});

describe('Abgaben gesamt', () => {
  it('Summe = Steuern + Sozialbeiträge, Netto = Gewinn − Summe', () => {
    const a = abgaben({ gewinn: 60000, hebesatz: 400 });
    expect(a.summe).toBe(a.steuern + a.sozial); expect(a.netto).toBe(60000 - a.summe); expect(a.gewst).toBe(4968);
    expect(a.zve).toBeLessThan(60000); expect(a.quote).toBeGreaterThan(0.2); expect(a.quote).toBeLessThan(0.5);
  });
  it('Freiberufler zahlt keine Gewerbesteuer', () => { expect(abgaben({ gewinn: 60000, taetigkeit: 'freiberuf' }).gewst).toBe(0); });
  it('Gewinn 0 : nur der KV-Mindestbeitrag', () => { const a = abgaben({ gewinn: 0 }); expect(a.est).toBe(0); expect(a.kv).toBeGreaterThan(2500); expect(a.netto).toBeLessThan(0); });
  it('KSK ersetzt KV, PV und RV', () => { const a = abgaben({ gewinn: 30000, kranken: 'ksk' }); expect(a.rv).toBe(Math.round(ksk(30000).rv * 12)); });
  it('Vorauszahlung : ein Viertel, erst ab 400 € im Jahr', () => { expect(vorauszahlung(399).festgesetzt).toBe(false); expect(vorauszahlung(4000).quartal).toBe(1000); });
});

describe('Kleinunternehmer (§ 19 UStG)', () => {
  it('Vorjahr 25 000 € genau : ja', () => { expect(kleinunternehmer(25000, 50000, false).status).toBe('ja'); });
  it('Vorjahr 25 001 € : nein', () => { expect(kleinunternehmer(25001, 0, false).status).toBe('nein_vorjahr'); });
  it('laufend über 100 000 € : nein', () => { expect(kleinunternehmer(20000, 100001, false).status).toBe('nein_laufend'); });
  it('Gründungsjahr : Grenze 25 000 € ohne Hochrechnung', () => { expect(kleinunternehmer(0, 25000, true).status).toBe('ja'); expect(kleinunternehmer(0, 25001, true).status).toBe('nein_gruendung'); });
});

describe('Voranmeldung (§ 18 UStG)', () => {
  it('Vorjahr 9 001 € : monatlich ; 9 000 € : vierteljährlich ; 2 000 € : Befreiung möglich', () => {
    expect(voranmeldung({ vorjahresSteuer: 9001 }).rhythmus).toBe('monat');
    expect(voranmeldung({ vorjahresSteuer: 9000 }).rhythmus).toBe('quartal');
    expect(voranmeldung({ vorjahresSteuer: 2000 }).rhythmus).toBe('befreit_moeglich');
  });
  it('Neugründer 2026 : nach erwarteter Steuer ; 2027 : monatlich (Satz 6 läuft aus)', () => {
    expect(voranmeldung({ vorjahresSteuer: 0, gruendungsjahr: 2026, erwarteteSteuer: 3000 }).rhythmus).toBe('quartal');
    expect(voranmeldung({ vorjahresSteuer: 0, gruendungsjahr: 2027, jahr: 2027, erwarteteSteuer: 3000 }).rhythmus).toBe('monat');
    expect(voranmeldung({ vorjahresSteuer: 0, gruendungsjahr: 2026, jahr: 2027, erwarteteSteuer: 3000 }).rhythmus).toBe('monat');
  });
  it('Zahllast, Vorsteuer aus Brutto, Sondervorauszahlung', () => {
    expect(zahllast(10000, 1000, 500).zahllast).toBe(1470); expect(steuerAusBrutto(119)).toBe(19); expect(sondervorauszahlung(11000)).toBe(1000);
  });
  it('Ist-Versteuerung bis 800 000 € oder Freiberufler', () => { expect(istVersteuerung(800000, false)).toBe(true); expect(istVersteuerung(800001, false)).toBe(false); expect(istVersteuerung(2e6, true)).toBe(true); });
  it('Reverse Charge : Saldo null, für Kleinunternehmer Kosten', () => { expect(reverseCharge(1000, false).zahllast).toBe(0); expect(reverseCharge(1000, true).zahllast).toBe(190); });
});

describe('USt-IdNr. (Prüfziffer MOD 11,10)', () => {
  // Prüfziffer selbst nachgerechnet : Nummer gebaut, dann eine Ziffer verfälscht.
  const bauen = (acht: string) => { for (let c = 0; c <= 9; c++) if (ustIdPruefen(`DE${acht}${c}`) === 'gueltig') return `DE${acht}${c}`; return ''; };
  it('genau eine Prüfziffer passt', () => { const n = bauen('12345678'); expect(n).not.toBe(''); const andere = [...Array(10).keys()].filter((c) => ustIdPruefen(`DE12345678${c}`) === 'gueltig'); expect(andere.length).toBe(1); });
  it('Format falsch', () => { expect(ustIdPruefen('DE12345')).toBe('format'); expect(ustIdPruefen('AT123456789')).toBe('format'); });
  it('Leerzeichen erlaubt', () => { const n = bauen('81234567'); expect(ustIdPruefen(n.slice(0, 5) + ' ' + n.slice(5))).toBe('gueltig'); });
});

describe('Abschreibung', () => {
  it('linear zeitanteilig : 1 200 € auf 3 Jahre ab Juli = 200 € im ersten Jahr, Summe = Kosten', () => {
    const z = afaLinear(1200, 3, 2026, 7); expect(z[0].afa).toBe(200); expect(z.reduce((s, x) => s + x.afa, 0)).toBeCloseTo(1200, 1); expect(z.length).toBe(4);
  });
  it('degressiv : 3 × linear, höchstens 30 %, Fenster 01.07.2025 – 31.12.2027', () => {
    expect(degressivSatz(13)).toBeCloseTo(3 / 13, 6); expect(degressivSatz(6)).toBe(0.3);
    expect(degressivZulaessig('2025-06-30')).toBe(false); expect(degressivZulaessig('2027-12-31')).toBe(true); expect(degressivZulaessig('2028-01-01')).toBe(false);
    const z = afaDegressiv(10000, 6, 2026, 1); expect(z[0].afa).toBe(3000); expect(z.reduce((s, x) => s + x.afa, 0)).toBeCloseTo(10000, 0);
  });
  it('GWG : 250 € sofort ohne Verzeichnis, 800 € GWG, 800,01 € nur Pool oder AfA', () => {
    expect(gwg(250, 250, 5).weg).toBe('sofort'); expect(gwg(800, 800, 5).weg).toBe('gwg'); expect(gwg(800.01, 800.01, 5).weg).toBe('afa'); expect(gwg(800.01, 800.01, 5, 'pool').weg).toBe('pool'); expect(gwg(1000.01, 1000.01, 5, 'pool').weg).toBe('afa');
  });
  it('IAB : 50 % vorab, 40 % Sonder-AfA auf die gekürzte Basis', () => {
    const i = iab(10000, 50000, 5); expect(i.abzug).toBe(5000); expect(i.sonderAfa).toBe(2000); expect(i.linearRest).toBe(1000);
    expect(iab(10000, 200001, 5).zulaessig).toBe(false); expect(iab(10000, 50000, 5, 198000).abzug).toBe(2000);
  });
});

describe('Firmenwagen', () => {
  const base = { listenpreis: 40050, gesamtkosten: 12000, kmGesamt: 20000, kmPrivat: 4000, kmWeg: 0, arbeitstage: 0 } as const;
  it('1 % des abgerundeten Listenpreises : 4 800 € im Jahr', () => { expect(kfz({ ...base, antrieb: 'verbrenner' }).pauschalJahr).toBe(4800); });
  it('Elektro 0,25 %, Hybrid 0,5 %', () => { expect(kfz({ ...base, antrieb: 'elektro' }).pauschalJahr).toBe(1200); expect(kfz({ ...base, antrieb: 'hybrid' }).pauschalJahr).toBe(2400); });
  it('Fahrtenbuch : Kosten × Privatanteil', () => { expect(kfz({ ...base, antrieb: 'verbrenner' }).fahrtenbuchPrivat).toBe(2400); });
  it('Pauschale verboten unter 50 % betrieblicher Nutzung', () => { expect(kfz({ ...base, kmPrivat: 12000, antrieb: 'verbrenner' }).pauschalErlaubt).toBe(false); });
  it('Kostendeckelung', () => { const k = kfz({ ...base, gesamtkosten: 3000, antrieb: 'verbrenner' }); expect(k.einProzentGesamt).toBe(3000); expect(k.gedeckelt).toBe(true); });
});

describe('Fristen und Zuschläge', () => {
  it('Verspätungszuschlag : mindestens 25 € je angefangenem Monat', () => { expect(verspaetungszuschlag(2000, 0, 3)).toBe(75); expect(verspaetungszuschlag(40000, 0, 2)).toBe(200); expect(verspaetungszuschlag(1e8, 0, 14)).toBe(25000); });
  it('angefangene Monate', () => { expect(angefangeneMonate('2026-07-31', '2026-07-31')).toBe(0); expect(angefangeneMonate('2026-07-31', '2026-08-01')).toBe(1); expect(angefangeneMonate('2026-07-31', '2026-10-15')).toBe(3); });
  it('Fristen 2026 / 2027 aus den Parametern', () => { expect(J(2026).fristen.ohne_berater).toBe('2026-07-31'); expect(J(2027).fristen.ohne_berater).toBe('2027-08-02'); });
  it('Nachforderung bei Scheinselbstständigkeit höchstens 4 Jahre', () => { const n = nachforderung(4000, 6); expect(n.gesamt).toBe(n.jahrBetrag * 4); });
  it('Status-Indizien', () => { expect(statusIndizien({ weisung: true, eingliederung: true, einAuftraggeber: true, festeZeiten: true, keinRisiko: true }).stufe).toBe('hoch'); expect(statusIndizien({}).stufe).toBe('gering'); });
  it('EÜR', () => { expect(euer({ einnahmen: 50000, ausgaben: 12000, afa: 1000, privatanteile: 500 })).toBe(37500); });
});
