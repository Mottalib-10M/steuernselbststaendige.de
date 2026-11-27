# Test naïf : Marco, électricien à Dortmund (steuernselbststaendige.de, tour 22)

## 1. Concept

**Après 5 secondes** (`01-accueil-1`, `07-…-1`) : « Un calculateur : je mets mon bénéfice, il me dit ce qui me reste par mois. » Le titre le dit tout de suite : « Steuern Selbstständige 2026: was vom Gewinn wirklich bleibt ». C'est aussi ce que promettait le résultat Google, donc pas de surprise.

**Après 2 minutes** : « Il me donne, mois par mois, mes impôts, la Gewerbesteuer, la caisse maladie, la retraite, ce que je dois mettre de côté, et en plus il me dit que la Handwerkskammer m'inscrit à la retraite. » Le concept est clair. Le site s'adresse aux indépendants en Allemagne, et les artisans sont nommés explicitement (« Elektriker »). Le bénéfice concret : un chiffre net par mois et un montant « Zurücklegen ».

Petit accroc : le chapeau sous le titre est une longue phrase pleine de jargon (« Gewerbesteuer nach Anrechnung », « Vorauszahlung »). Sur le chantier, Marco la saute.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel.** Le résultat (net, détail par poste, montant à mettre de côté) est lisible par n'importe qui. Ça décroche à quatre endroits :
- « Gewerbesteuer nach Anrechnung » est incompréhensible pour un artisan. Il ne comprend pas pourquoi l'impôt sur le revenu n'est que de 60 €, alors que la Gewerbesteuer est de 106 €.
- « Zusatzbeitrag Ihrer Krankenkasse » : la consigne « Wert lassen » rassure.
- Le menu déroulant « Beitrag » (halber Regelbeitrag, Regelbeitrag, nach Gewinn) : le texte explicatif aide, mais il faut le lire.
- Le formulaire est long : environ 10 questions avant le résultat détaillé.

## 3. Parcours écran par écran

- **07-…-1 : compris.** La barre rose en haut, « Bleibt Ihnen im Monat 1.570 € », apparaît dès la saisie. L'aide « Gewinn bisher ÷ Monate × 12 » est utile pour quelqu'un qui débute.
- **07-…-suite1 : compris et rassurant.** Le bouton « Handwerk … (Elektriker …) » est son métier mot pour mot. Après le choix, le site affiche « Rentenversicherung ist für Sie Pflicht und schon eingerechnet » et coche « Ja » tout seul. Le menu « Beitrag » pré-rempli sur « Halber Regelbeitrag: 368 € (Gründungsjahr und 3 Jahre danach) » lui fait hésiter un instant : « c'est à moi de choisir ? ».
- **07-…-suite2 : point fort.** « Am günstigsten für Ihren Gewinn: der halbe Regelbeitrag… » tranche à sa place. Surtout, la phrase en gras « **Anmeldung: Ihre Handwerkskammer meldet Sie bei der Deutschen Rentenversicherung.** » répond directement à sa question « dois-je m'inscrire moi-même ? », du moins pour la retraite. Le raccourci « Dortmund 485 » est cliquable.
- **07-…-suite3 : il coince un peu.** « Mit Krankengeld? » est réglé sur « Nein » par défaut ; pour un électricien qui travaille physiquement, ce choix compte, et rien ne l'incite à y réfléchir.
- **07-…-suite4 : très clair.** Einkommensteuer 60 €, Gewerbesteuer 106 €, Kranken/Pflege 563 €, Rente 368 €, « Abgaben zusammen 1.097 € (41 %) ». Total cohérent (2.667 − 1.097 = 1.570). « Zurücklegen im Monat: 166 € für Finanzamt und Stadt » est concret. Deux tiques : impôt si bas (60 €) et maladie si lourde (563 €) sans explication ; « Rentenbeiträge die Deutsche Rentenversicherung, sobald Sie dort angemeldet sind » sème le doute après « Ihre Handwerkskammer meldet Sie ».
- **07-…-suite5 : il ne voit pas la Vorauszahlung**, cachée dans le repli « Details: Vorauszahlungen, Termine, Umsatzsteuer » (non ouvert sur les captures).
- **07-…-suite6 : liens.** Le bloc « Ich fange an » ne contient rien pour un artisan.
- **07-…-replis-1 à 3** : les menus déroulants se lisent bien. « Nach Gewinn: 496 € (auf Antrag, mit Steuerbescheid) » est explicite.
- **02-menu** : clair, « Rechner » en tête. Aucune entrée « Handwerk » ni « Anmeldung / Gründung ».
- **01-accueil** : sans choix d'activité, « Rentenversicherung 0 € (keine Pflicht) » ; un artisan qui ne toucherait pas au choix se croirait dispensé. L'aide (« Ja, wenn Sie … fast nur für einen Kunden arbeiten ») ne parle pas des artisans.
- **03-kleinunternehmerregelung** : clair ; « Umsatz = Gewinn + Ausgaben » utile. « Haben Sie dieses Jahr gegründet? » réglé sur « Nein » par défaut, lui doit répondre « Ja ».
- **04-rentenversicherung** : « Handwerker … sind pflichtversichert » le confirme ; même montant 367,82 € ; mais le calculateur demande « Gewinn im Monat » et ne reprend pas ses 32 000 € (4.167 € par défaut).

## 4. Fonctions

| Fonction | Trouvée | Comprise | Utile | Évidence |
|---|---|---|---|---|
| Calculateur « was bleibt » | oui | oui | très | 5/5 |
| Barre « Bleibt Ihnen im Monat » en haut | oui | oui | très | 5/5 |
| Choix « Handwerk … Elektriker » | oui | oui | très | 5/5 |
| Raccourcis de villes (Dortmund 485) | oui | oui | oui | 4/5 |
| Choix du Beitrag retraite + recommandation | oui | à peu près | oui | 4/5 |
| « Anmeldung: Ihre Handwerkskammer meldet Sie… » | oui | oui | très | 4/5 (perdu au milieu du formulaire) |
| « Zurücklegen im Monat » | oui | oui | très | 5/5 |
| Vorauszahlung (repli Details) | à peine | non vérifiable | probablement | 2/5 |
| Option Krankengeld | oui | oui | oui | 3/5 |
| Test Kleinunternehmer | via le menu | oui | moyen pour lui | 3/5 |
| Calculateur Rente séparé | via le menu | oui | redondant | 3/5 |
| FAQ (accueil) | oui | oui | oui | 3/5 |

## 5. Enchaînement et navigation

Chemin court : il tape le bénéfice, appuie sur son métier, le net s'affiche en haut. Faiblesses : détail 3 à 4 écrans plus bas, après des questions qui ne le concernent pas (KSK, journalistes…) ; pages internes qui ne reprennent pas ses chiffres ; rien sur la suite après le résultat, à part « Zurücklegen ».

## 6. Difficultés classées

1. **Inscriptions incomplètes : 07-suite2 / suite4.** « sobald Sie dort angemeldet sind » après « Ihre Handwerkskammer meldet Sie » : doit-il faire quelque chose ? Rien sur Finanzamt ou caisse maladie. Texte : « Rentenbeiträge bucht die Deutsche Rentenversicherung ab, sobald die Handwerkskammer Sie gemeldet hat – Sie müssen nichts tun. »
2. **Vorauszahlung cachée : 07-suite5.** Mettre une ligne visible : « Vorauszahlung: ab … etwa … € pro Quartal ».
3. **Impôt étonnamment bas : 07-suite4.** Sous Gewerbesteuer : « wird größtenteils mit der Einkommensteuer verrechnet ».
4. **Retraite à 0 € par défaut : 01-accueil-suite3.** « Noch nichts gewählt: gerechnet ohne Rentenpflicht. Handwerker, Lehrer, Hebammen: oben wählen. »
5. **Krankengeld « Nein » par défaut : 07-suite3.** « Wer körperlich arbeitet, wählt meist Ja (kostet etwa … € mehr). »
6. **Chapeau trop technique : 07-1.** « Jahresgewinn eingeben – Sie sehen sofort, was Ihnen pro Monat bleibt und was Sie für Steuern, Krankenkasse und Rente zurücklegen müssen. »
7. **Aides KSK/journalistes qui ne le concernent pas : 07-suite2/3.** Masquer l'aide KSK quand « Handwerk » est choisi.
8. **Pages internes déconnectées : 04-…-1.** Le calculateur Rente ne reprend pas son bénéfice et raisonne « im Monat ».

## 7. À garder

Le titre ; la barre fixe « Bleibt Ihnen im Monat » ; le bouton « Handwerk … (Elektriker, Installateur, Friseur …) » ; la retraite cochée automatiquement avec « schon eingerechnet » ; « Am günstigsten für Ihren Gewinn… » ; « Anmeldung: Ihre Handwerkskammer meldet Sie… » ; les raccourcis de villes ; « Zurücklegen im Monat: 166 € » ; « Abgaben zusammen 1.097 € (41 %) » ; « Wenn Sie es nicht wissen: Wert lassen » ; « Umsatz = Gewinn + Ausgaben » ; la mention d'indépendance.

## 8. Notes

Clarté : 8/10
Facilité : 8/10
Utilité : 7/10

(Utilité 7 : coûts et retraite traités pour son cas précis, mais la question « m'inscrire moi-même » n'a de réponse que pour la retraite, et la Vorauszahlung n'est pas visible.)

---
Non vérifié : le contenu des replis « Details » et « Rechtsgrundlagen ». Aucune image de la référence facultative ouverte.
