import { statusIndizien, STATUS_KRITERIEN } from '../engine';
import { T, type L, yesNoOpts } from './_kit';
import type { MiniSpec } from '../mini-types';
const FRAGEN: Record<string, [string, string]> = {
  weisung: ['Bestimmt der Auftraggeber, wie und wo Sie arbeiten?', 'Does the client decide how and where you work?'],
  eingliederung: ['Arbeiten Sie in seinem Team, mit seinem Material und E-Mail-Konto?', 'Do you work in their team, with their equipment and email account?'],
  einAuftraggeber: ['Kommen über 80 % Ihres Umsatzes von diesem einen Kunden (bei Vermittlung: meist der Agentur)?', 'Does over 80% of your turnover come from this one client (if placed by an agency: usually the agency)?'],
  keinRisiko: ['Werden Sie nach Stunden bezahlt, egal wie das Ergebnis ist?', 'Are you paid by the hour, whatever the result?'],
  keineMitarbeiter: ['Haben Sie eigene Angestellte?', 'Do you have employees of your own?'],
  keinAuftritt: ['Treten Sie mit eigener Website oder Werbung am Markt auf?', 'Do you market yourself with your own website or advertising?'],
  festeZeiten: ['Haben Sie feste Arbeitszeiten oder Urlaub, der genehmigt wird?', 'Do you have fixed hours or holidays that need approval?'],
  gleicheArbeit: ['Machen Angestellte des Kunden dieselbe Arbeit?', 'Do the client’s employees do the same work?'],
};
// Positiv gefragt: « Ja » heißt hier kein Indiz (Wert 0), « Nein » ist das Indiz (Wert 1).
const UMGEKEHRT = new Set(['keineMitarbeiter', 'keinAuftritt']);
export default (l: L): MiniSpec => ({
  title: T(l, 'Scheinselbstständig? Die Indizien', 'False self-employment? The signs'),
  cta: T(l, 'Rentenversicherungspflicht prüfen', 'Check compulsory pension cover'),
  exemple: T(l, 'Beispiel eines Entwicklers bei einem Hauptkunden', 'Example of a developer with one main client'),
  inputs: STATUS_KRITERIEN.map((k, i) => ({ id: k, label: FRAGEN[k][l === 'en' ? 1 : 0], def: i < 3 || k === 'keineMitarbeiter' ? 1 : 0, options: UMGEKEHRT.has(k) ? [{ value: '1', label: l === 'en' ? 'No' : 'Nein' }, { value: '0', label: l === 'en' ? 'Yes' : 'Ja' }] : yesNoOpts(l), avance: i >= 4 })),
  run: (v) => {
    const s = statusIndizien(Object.fromEntries(STATUS_KRITERIEN.map((k) => [k, v[k] === 1])));
    const beide = v.weisung === 1 && v.eingliederung === 1;
    const stufe = beide && s.stufe !== 'hoch' ? T(l, 'Hoch', 'High') : { gering: T(l, 'Gering', 'Low'), mittel: T(l, 'Mittel', 'Medium'), hoch: T(l, 'Hoch', 'High') }[s.stufe];
    return {
      verdict: true,
      reponse: T(l, `Risiko: ${stufe}`, `Risk: ${stufe}`),
      ton: s.stufe === 'gering' && !beide ? undefined : 'attention', // pas de « Ja »/« Nein » au-dessus d'un niveau de risque
      head: [T(l, 'Antworten, die für eine Anstellung sprechen', 'Answers pointing to employment'), T(l, `${s.zahl} von ${STATUS_KRITERIEN.length}`, `${s.zahl} of ${STATUS_KRITERIEN.length}`)],
      rows: [],
      details: [[T(l, 'Skala', 'Scale'), T(l, 'Gering bis 2, Mittel 3 bis 4, Hoch ab 5; Hoch auch, wenn Weisungen und Eingliederung beide Ja', 'Low up to 2, medium 3 to 4, high from 5; also high if direction and integration are both yes')]],
      ensuite: { texte: s.stufe === 'gering' && !beide ? T(l, 'Nichts zu beantragen. Sicherheit gibt nur die Statusfeststellung der Deutschen Rentenversicherung.', 'Nothing to apply for. Only a status ruling by the German pension insurance gives certainty.') : stufe === T(l, 'Hoch', 'High') ? T(l, 'Statusfeststellung bei der Deutschen Rentenversicherung beantragen, bevor der Auftrag weiterläuft.', 'Apply for a status ruling at the German pension insurance before the contract continues.') : T(l, 'Bei Zweifeln die Statusfeststellung bei der Deutschen Rentenversicherung beantragen.', 'If in doubt, apply for a status ruling at the German pension insurance.') },
      alert: beide ? T(l, 'Weisungen und Eingliederung wiegen am schwersten. Beide mit Ja: Lassen Sie den Status prüfen.', 'Instructions and integration weigh most. Both yes: have your status checked.') : undefined,
      note: s.stufe === 'gering' ? T(l, 'Entscheidend ist das Gesamtbild.', 'The overall picture decides.') : T(l, 'Auch als echter Selbstständiger mit einem Hauptkunden kann Rentenversicherungspflicht bestehen.', 'Even genuinely self-employed people with one main client may owe pension contributions.'),
    };
  },
});
