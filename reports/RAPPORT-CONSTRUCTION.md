# RAPPORT-CONSTRUCTION : steuernselbststaendige.de

## 2026-11-27 soir : correction de fond (phrase Rente), portage D6 à D9, tour 22
- **Erreur de fond (tour 21)** : sous « Beitrag », « Länger selbstständig? Für Ihren Gewinn ist … günstiger » ne comparait
  que Regelbeitrag et « Nach Gewinn ». À 22 000 €, « Nach Gewinn » (341 €) coûte moins que le demi-tarif (368 €) gardé par
  défaut. Elle dit maintenant le moins cher des trois tarifs du choix, avec la condition de chacun
  (`rvGuenstigsterText`, AbgabenRechner.tsx ; test `tests/site-2026-11-27-rv.test.ts`, 22 000 / 32 000 / 48 000 €).
  - 22 000 € : « Nach Gewinn » 341 €, nur mit Steuerbescheid ; sinon demi-tarif 368 € (Gründungsjahr + 3 Jahre) ; « ob
    „Nach Gewinn“ schon dann geht, sagt Ihnen die Deutsche Rentenversicherung » (non vérifié : voir ci-dessous).
  - 32 000 € : demi-tarif 368 € ; danach « Nach Gewinn » 496 € < Regelbeitrag 736 €.
  - 48 000 € : demi-tarif 368 € ; danach Regelbeitrag 736 € (ohne Nachweis), « Nach Gewinn » wäre 744 €.
  - Sources lues le 2026-11-27 : § 165 Abs. 1 SGB VI (https://www.gesetze-im-internet.de/sgb_6/__165.html) : Satz 1
    Nr. 1 « ein Arbeitseinkommen in Höhe der Bezugsgröße, bei Nachweis eines niedrigeren oder höheren
    Arbeitseinkommens jedoch dieses Arbeitseinkommen » ; Satz 2 « abweichend von Satz 1 Nr. 1 bis zum Ablauf von drei
    Kalenderjahren nach dem Jahr der Aufnahme der selbständigen Tätigkeit ein Arbeitseinkommen in Höhe von 50 vom
    Hundert der Bezugsgröße, auf Antrag des Versicherten jedoch ein Arbeitseinkommen in Höhe der Bezugsgröße » ; Satz 3
    « die sich aus dem letzten Einkommensteuerbescheid … ergebenden Einkünfte ». DRV « Selbstständige »
    (https://www.deutsche-rentenversicherung.de/DRV/DE/Rente/Arbeitnehmer-und-Selbststaendige/03_Selbststaendige/selbststaendige_node.html) :
    « Innerhalb der ersten drei Kalenderjahre nach dem Jahr der Aufnahme Ihrer selbstständigen Tätigkeit können Sie
    sich für den sogenannten halben Regelbeitrag entscheiden » ; einkommensgerecht « wenn Sie ein abweichendes
    Arbeitseinkommen anhand des letzten Einkommensteuerbescheides nachweisen ». **Non vérifié** : qu'un fondateur puisse
    prendre « Nach Gewinn » sous le demi-tarif pendant ses années de départ (Satz 2 dit « abweichend von Satz 1 Nr. 1 »,
    la DRV ne le dit pas) : la phrase renvoie à la DRV au lieu de l'affirmer.
- **Meldung** : plus en petit gris dans la phrase, ligne à part en text-sm navy-900 « Anmeldung: … ». Handwerk :
  « Ihre Handwerkskammer meldet Sie bei der Deutschen Rentenversicherung » (DRV, même page : « Handwerker von den
  Handwerkskammern … werden automatisch gemeldet ») ; les autres : « innerhalb von drei Monaten » (« binnen drei Monate
  nach Aufnahme Ihrer Tätigkeit »). L'ancienne phrase disait les 3 mois aussi aux artisans.
- **Un seul nom** : mini Rente « Einkommensgerecht (mit Steuerbescheid) » → « Nach Gewinn (mit Steuerbescheid) », comme
  l'accueil. Le texte de fond garde le terme légal « einkommensgerechter Beitrag ».
- **Portage D6-D9** : fusion trois voies (base `banc-D/_trame` 4ba57ee = D5, trame `_trame` HEAD) de 15 fichiers ;
  conflits MiniSim (gris navy-700 du site gardé, `cta` du site gardé) et test 27 l. 84 (assouplissement retiré, version
  trame) ; tests 27e/27f/27g copiés ; `.pyc` retirés de git (`.gitignore` avait déjà `__pycache__/`). Aucun appel
  conditionnel d'`exempleEnLigne` dans le site.
- **Ton (à la main)** : ist (möglich / nicht möglich), ku (ja / nein), status (Mittel/Hoch = attention, Gering sans ton).
  Sans ton : gwg, kfz, rechnung, va (choix ou catégories, pas des jugements). Contraste : fond de résultat navy-50
  #f8fafc identique à la trame (ETAT-D8 : 6,78 à 7,94 ; pastilles 6,37 à 6,80).
- check-simulateurs (nouveau, verdict d'exemple montré) : « § 19 UStG » dans l'étape suivante de « rechnung » ;
  réécrit « mit dem Hinweis auf die Steuerbefreiung als Kleinunternehmer (Wortlaut unter „Quellen“) ».
- vitest 282/282, tsc 0, commit 188c0bf.
- check-puis-captures (188c0bf, port auto, sous verrou) : rc 0, 79 images, 3 lots, 0 erreur JS (console.error compris).
  Vu à l'écran : phrase « Am günstigsten … » juste pour 22 000 et 32 000 € ; « Anmeldung » en text-sm navy-900 ;
  Handwerk → HWK ; bouton d'exemple enfoncé à l'arrivée (KU « Nein », Rente « Halber Regelbeitrag ») ; pastille « JA »
  verte + réponse verte lisibles sur navy-50 ; verdict d'exemple KU vrai (18 000 / 22 000 € → ja). Non vu : la mention
  qui part au premier clic (aucun geste de clic sur un mini dans ce parcours).
- Tour 22 (188c0bf) : Jana (Hebamme) 8/8/8, Marco (électricien) 8/8/7, Klaus (Dozent) 8/7/7 → **8,0 / 7,7 / 7,3,
  `check-test-naif.py` : 0 défaut → VALIDÉ.** Arrêt après le tour.
- Restent : tarif « Nach Gewinn » pendant les années de départ (non sourcé, renvoi DRV) ; résultat sur 368 € quand 341 €
  est annoncé ; « Regelbeitrag 736 € (danach) » qui fait peur ; Hebammen absentes de la parenthèse et du chapeau Rente.
- Accueil (texte de fond) : « in den ersten drei Kalenderjahren auf Antrag die Hälfte » ne colle pas à § 165 Abs. 1
  Satz 2 (« bis zum Ablauf von drei Kalenderjahren nach dem Jahr der Aufnahme », 50 % sans Antrag, Antrag pour le plein)
  ni à la DRV (« können Sie sich … entscheiden ») : non corrigé (hors mission), à revoir.

## 2026-11-27 : factory du 27/11 portée (C, D, D3, D4, D5), tour 21
- Fusion trois voies en une passe, base = `_trame` au commit d706803 (le site en était une copie exacte, sauf format,
  mini-specs, MiniSim, kit, NumberField), trame = `_trame` HEAD d176c91. Fichiers ajoutés : Exemple.astro,
  exemple-page.ts, tests 26c/27/27b/27c/27d, scripts check-charte, check-reste-autre-site, onglet-neuf. MiniSim : version
  trame + `cta` du site + gris navy-700 ; **lecture d'adresse du site retirée** (ETAT-C). mini-specs : registre du site
  + `KINDS` + cache. NumberField : `placeholder` du site + `margeUnite`. PageLayout : `hero` ajouté (navy-700 gardé).
- ContentPage : `dateEnHaut` et `data-simulateur-secondaire` retirés (page USt-ID à lien d'outil, ETAT-C).
- package.json : typescript, `tsc --noEmit`, check-charte, check-reste-autre-site, relever-statique. tsc a trouvé 4
  fautes de type (AbgabenRechner `jahr`/`eingabe`, astro.config `lastmod`) : corrigées.
- Specs : réponse en gros (gwg, ist, kfz, ku, rechnung, status, va), étape suivante pour les 19 specs (par issue quand
  la réponse change), `gwg.pool` décisif, barème dans `details` (afa, kfz, status), `rv.gewinn` dans params.exemple.
  Étapes tirées des sources du site (§ 37 EStG, § 7/7g EStG, § 6 Abs. 2/2a EStG, § 15/18/20/13b UStG, § 18 Abs. 4a UStG,
  § 33/34a UStDV, § 7a SGB IV, § 152 AO, ELSTER) ; check-simulateurs refuse une citation de loi dans le résultat : les
  « (§ …) » ont été retirés du texte affiché.
- Test 27 l. 84 : assouplissement de schuldnerrechner.de (étape donnée par la réponse), commenté.
- Aucun `<Exemple>` posé : aucune page n'a de texte d'exemple chiffré sous l'outil (les exemples sont dans le texte de
  fond, déjà replié). Aucune clé `remember` dans le site (D4 sans objet).
- Pistes du tour 20 traitées : kinés dans la page Rente et le mini rv (§ 2 Satz 1 Nr. 2 SGB VI lu ; page DRV
  « Selbstständige » lue le 2026-11-27 : « Krankenschwestern, Ergotherapeuten und Physiotherapeuten », « überwiegend auf
  ärztliche Anordnung ») ; § 190a SGB VI lu (Nr. 1 à 3 et 9 : 3 mois ; Nr. 8 Handwerk : autre meldung) ; prix TTC d'un
  salon (Gewinn ohne Umsatzsteuer) ; cotisation RV la moins chère dite sous la liste ; IHK/HWK/BG « nicht eingerechnet ».
  Non traités faute de source officielle lue : « Nachhilfe » (§ 4 Nr. 21 UStG), cours de préparation à l'accouchement
  (UStAE 4.14).
- check-puis-captures (85bc1f7, port auto, sous verrou après 45 min d'attente) : rc 0, 79 images, 3 lots, 0 erreur JS.
  1er passage refusé par check-motcle de la trame (chapeau « Rentenversicherung Selbstständige: … ») : chapeau réécrit.
- Tour 21 (85bc1f7) : Anja (kiné) 8/8/9, Dennis (coiffeur) 8/8/7, Renate (Nachhilfe) 8/7/7 → **8,0 / 7,7 / 7,7,
  `check-test-naif.py` : 0 défaut → VALIDÉ.** Arrêt après le tour (aucune correction). D6 (libellé du repli) non porté :
  captures déjà en file au moment de l'annonce.
- Piste n° 1 : la phrase « Für Ihren Gewinn ist … günstiger » compare Regel et Nach Gewinn seulement ; 2 testeurs l'ont
  lue comme « pas pour moi » alors que « Nach Gewinn » (341 €) est moins cher que le demi-tarif pour 22 000 €.

## 2026-11-26 (suite) : factory corrigée portée (BRIEF-PORTAGE-26), tour 19
- Fusion trois voies (base banc-A c78775f, `git merge-file`) : copiés libelles-trame, mini-etat, mini-types,
  MiniSimAutonome, MentionExemple, Clamp, LegalIdentity, Fond, tests 11-25/11-26/testeurs-naifs, check-trame,
  check-simulateurs, check-cookies, gen-flag-icon, check-layout ; fusionnés à la main : MiniSim (garde `cta`,
  `data-verdict` des verdicts en mots, gris navy-700), kit (carte sans fond tant qu'il n'y a pas de résultat ; `rappel`
  retiré, inutilisé), NumberField (`placeholder` + `groupe`), Sources/PageLayout (sources en <details>, navy-700),
  BaseLayout (en-tête noir et jaune gardé ; `data-nav-liens text-white`), test 11-14 (signe selon la locale).
- package.json : `check` = `check:statique` + `check:navigateur` (sous verrou), `preview --host 127.0.0.1`.
- Personnage d'exemple unique : params-2026.json `exemple` (50 000 € Gewinn, Hebesatz 400) lu par l'Abgabenrechner
  et les minis abgaben, freiberuf, iab, rv (mois = 50 000 / 12).
- Abgabenrechner : mention d'exemple posée par `Shell` ; Tätigkeit sans bouton coché d'avance (calcul « Gewerbe » en
  attendant, dit sous les boutons) ; choisir le métier ne retire pas la mention ; citations de loi du résultat
  déplacées dans un repli « Rechtsgrundlagen ».
- Verdicts tus pendant l'exemple (`verdict: true`) : ist, ku, status, gwg, kfz, rechnung.
- check-simulateurs : doublon rc (USt-ID) remplacé par un lien `data-lien-outil` vers Reverse Charge `?netto=1500`
  (MiniSim lit désormais une valeur de l'adresse, ajout du site) ; doublon va (Voranmeldung) remplacé par un lien ;
  page sans mini : date en haut (`dateEnHaut`).
- Libellés sans position : status (« 4 Fragen oben… »), « unten Künstlersozialkasse wählen ».
- Juridique (sources officielles lues le 2026-11-26) :
  - § 4 Nr. 21 UStG (gesetze-im-internet.de, texte en vigueur) : exonération pour l'enseignement dans des écoles
    approuvées ou certifiées par le Land, pour les enseignants indépendants dans les hautes écoles, les écoles publiques
    ou ces établissements, et pour les cours scolaires ou universitaires des Privatlehrer. Le texte « Aus- und
    Fortbildung, § 4 Nr. 21 » était trop large : réécrit (coaching et séminaires propres : en général imposables).
  - § 19 UStG et BMF 18.03.2025 (UStAE 19.1) : 19.1 Abs. 3 = début d'activité, seul le chiffre de l'année en cours,
    seuil de 25 000 € ; 19.1 Abs. 5 = entreprise reçue par succession : principes de l'entreprise unique, les seuils
    valent pour l'ensemble. Aide ajoutée au mini KU. L'achat d'une entreprise (Geschäftsveräußerung) n'est pas traité
    expressément par le texte lu : rien d'affirmé sur le site.
  - Mini Rechnung : la Kleinbetragsrechnung d'un assujetti normal demande le taux de TVA (§ 33 UStDV), pas une
    mention d'exonération : corrigé.
- Menu : « Steuern und Kosten » devient « Steuererklärung », boutons de rubrique en px-2 (check-layout : 50 px de trop
  à 1 024 px).
- check-puis-captures : 1er passage refusé par check-premier-ecran (case « lire tout » du Clamp prise pour un
  simulateur sur la page USt-ID sans mini) ; contourné (`data-simulateur-secondaire` autour du Clamp des pages sans
  mini) ; 2e passage (navigateur + captures sous verrou, statique déjà vert) : rc 0, 0 erreur JS.
- Tour 19 (9844fc9) : Martina (Hebamme) 8/7/7, Tim (électricien) 8/8/6, Wolfgang (formateur, PKV) 8/6/7 →
  8,0 / 7,0 / 6,7, non validé (Utilité). Reproche commun : Regelbeitrag plein alors que le texte annonce le demi-tarif.
  Corrections c0a9eaf (demi-cotisation par défaut avec montants, à mettre de côté selon les montants, TVA à part,
  ESt 0 expliquée, PKV en clair, verdict KU/Ist visible, mini Rente aligné).
- Tour 20 (dfd660e ; 1er passage refusé par check-layout : libellé du demi-tarif trop long dans le mini Rente à
  360 px, raccourci) : Sandra (kiné) 8/7/8, Kevin (coiffeur) 8/8/8, Brigitte (Nachhilfe) 8/7/7 → **8,0 / 7,3 / 7,7.
  `check-test-naif.py` : 0 défaut → VALIDÉ.** Pas de tour 21.
- Pistes (synthèse du tour 20) : kinés dans la liste de la page Rente, prix TTC d'un salon (TVA), « Nach Gewinn »
  le moins cher sous la liste, Handwerkskammer/BG « nicht enthalten », « Nachhilfe » dans le bouton Lehrer.
- Défauts de factory vus :
  1. `_template/scripts/check-premier-ecran.mjs` l. 73 : la case « lire tout » du Clamp (input checkbox) est prise
     pour le champ d'un simulateur ; une page dont le mini est remplacé par un lien `data-lien-outil` (règle
     check-simulateurs) échoue alors (« résultat introuvable »). Contourné ici (`data-simulateur-secondaire`).
  2. `check-simulateurs.py` admet un lien `data-lien-outil` avec `?champ=valeur`, mais MiniSim ne lit pas l'adresse :
     le lien ne remplit rien. Contourné ici (MiniSim lit les champs présents dans l'adresse).
  3. Une page sans mini devient « page de lecture » pour check-trame (date en haut exigée) : à dire dans la recette.
  4. `check-puis-captures.sh` relance check:statique (≈ 45 min) à chaque passage ; ici, après un échec navigateur
     seul, relance sous `avec-verrou-playwright.sh` (PW_VERROU_TENU) pour sauter le statique déjà vert.
  5. Captures « -1 » d'un cas tapé ouvertes défilées (déjà noté par le pilote).

## État au 2026-11-26 (arrêt demandé par l'éditeur, commit 9ff90d9)
**En pause** : la factory est corrigée à la source, les tours actuels sont faussés. Aucun tour 19 lancé, aucun serveur actif.

Fait :
- Trame 2026-11-25 portée (REPORT-SITES.md) : fichiers copiés, fusions qui gardent les ajouts du site (NumberField `help` ReactNode et `placeholder`, Toggle ✓, MiniSim `cta` et `data-verdict`, couleurs navy-700, en-tête noir et jaune, `LANG_TAGS` en → en-GB dans `localeDe`). Texte de fond replié sous l'outil (`<details data-fond>`), ouvert par une ancre.
- Menu par situation (5 rubriques) : Rechner (Abgabenrechner, Gewerbesteuer, Vorauszahlung, ancres de l'accueil), Ich fange an, Umsatzsteuer, Steuern und Kosten, Versicherung. Avec 3 liens directs en plus, l'en-tête allemand débordait à 1440 px (check-contraste).
- Abgabenrechner :
  - Tätigkeit en 5 boutons visibles. Handwerk, Hebamme/Physiotherapie et Lehrer/Coach cochent d'office la Rentenversicherung (§ 2 Satz 1 Nr. 8, 3, 2, 1 SGB VI). Hebamme/Physio/Lehre sont sans Gewerbesteuer (§ 18 EStG).
  - Aide « Beitrag » :
    - Regelbeitrag ;
    - demi-cotisation pendant l'année de création et les 3 années suivantes, sauf demande du plein tarif (§ 165 SGB VI) ;
    - cotisation selon le revenu (einkommensgerecht) sur demande ;
    - déclaration à la DRV dans les 3 mois (§ 190a SGB VI).
  - Le « Hauptkunde » devient « rund fünf Sechstel ».
  - TVA : Heilbehandlungen exonérées (§ 4 Nr. 14 UStG). Pour l'enseignement, mention du § 4 Nr. 21 UStG.
  - Hebesatz : 10 grandes villes en un appui, plus le lien vers la liste DIHK (Stand 01.07.2026, vérifiée sur la page DIHK le 2026-11-26). Source `dihkHebesatz` ajoutée.
  - Résultat sur une seule période (im Monat / im Jahr). Vorauszahlungen, Mehrkosten et notes sont repliées dans « Details ».
- Tests : `tests/site-2026-11-26.test.ts` (menu, Rente d'office, une période).

Contrôles :
- 9fd0798 : `npm run check` complet → 0, sous le verrou.
- 9ff90d9 (corrections du tour 18) : build OK, vitest 168 OK. Les contrôles navigateur n'ont pas tourné, car l'arrêt est arrivé pendant l'attente du verrou. À relancer : `~/Documents/GitHub/_trame/avec-verrou-playwright.sh npm run check`.

Tour 18 (9fd0798, dossier `reports/test-naif-2026-11-26-tour18`) :
- Sabine (physio) : 5/6/6 ;
- Leon (électricien) : 7/7/6 ;
- Gerhard (coach, PKV) : 6/6/6.

Les corrections sont dans 9ff90d9 et n'ont pas été testées (voir synthese.md). Les rapports des testeurs ont été condensés au rangement.

Reste :
- `npm run check` sur 9ff90d9 ;
- un tour sur la factory corrigée ;
- revue juridique de § 4 Nr. 21 UStG (version JStG 2024) et de la reprise d'entreprise pour le § 19 UStG.

## Recommandation
Le site est construit et propre : `npm run check` sort en 0. Le seuil du test naïf (toutes les notes ≥ 7) n'est **pas atteint** après 17 tours.

La Clarté et l'Utilité sont à 7-8 pour la plupart des profils. La Facilité reste à 6 chez 1 ou 2 testeurs par tour, chaque fois sur un métier particulier : artisan, kiné, sage-femme, débutant.

**En pause à la demande du coordinateur.** Une refonte de la trame est validée : menu court, pays vide par défaut, texte de fond et sources repliés sous le résultat. Elle sera portée dans ce site, puis on refera un tour de test. Aucun tour 18 n'a été lancé. Le commit 80b0d97, qui corrige les points du tour 17, n'a pas été testé.

### Ce que les testeurs reprochent encore (tours 15 à 17)
- Le chiffre phare est calculé sans retraite. Les métiers soumis d'office (artisan, kiné, sage-femme, coach) doivent cliquer eux-mêmes.
- Le Hebesatz est à chercher hors du site.
- Le résultat est long et mélange mois, trimestre et année. Le texte juridique sous le calculateur est trop dense, ce que la refonte de la trame doit régler.
- La famille et l'église sont repliées. Le Splitting n'est pas clair quand le conjoint travaille.
- Le menu n'a pas d'entrée « Rechner », « Gewerbesteuer » ni « Vorauszahlung ».
- Le Fahrtenbuch ne donne pas l'économie d'impôt en euros, et la distance vers l'atelier est cachée.
- Le § 13b pour les prestations de construction n'est pas traité.
- Les exemples par défaut des pages KU et UStVA ne correspondent pas à quelqu'un qui vient de se lancer.

## Domaines
1. steuernselbststaendige.de (préféré)
2. kleinunternehmerrechner.de
3. freelancersteuern.de

Aucun achat. Le détail est dans DOMAINES.md.

## Chiffres
- 42 pages indexables (38 pages de contenu DE+EN, 58 fichiers construits).
- `npm run check` (80b0d97) sort en 0 :
  - check-code 0 défaut ;
  - 149 tests vitest OK ;
  - check-layout 42 pages × 4 largeurs, 0 défaut ;
  - check-saisie 20 calculateurs, 0 défaut ;
  - check-regles 0 KO ;
  - check-motcle 0/38 ;
  - portefeuille : aucun lien, aucun doublon (rien sur la Gründung, laissée au site n° 14).

## Dernier tour (17, version 2cae7be)
- Katrin (Hebamme) : Clarté 7, Facilité 6, Utilité 6.
- Jonas (électricien qui débute) : Clarté 7, Facilité 6, Utilité 7.
- Ahmet (consultant) : Clarté 8, Facilité 7, Utilité 8.
- Moyennes : 7,3 / 6,3 / 7,0.

Les corrections qui en découlent sont dans 80b0d97 et n'ont pas été testées (voir synthese.md du tour 17).

## Volume
Non mesuré page par page. Selon les fourchettes KP de l'étude, environ 230 846 recherches par mois sur 19 requêtes (DE).

## Ce qui reste
- Tour 18 du test naïf, puis `check-test-naif.py <site> --moyenne-min=7`.
- SERP géolocalisée et KP exact par page.
- Achat du domaine et déploiement, par l'éditeur.
- Confirmer les Rechengrößen 2027 et le JStG 2026.
- Revue juridique :
  - éligibilité KSK ;
  - 7 % sur les droits d'utilisation ;
  - seuil du Regelbeitrag RV ;
  - Rentenpflicht des professions de santé (§ 2 SGB VI) ;
  - exonération § 4 Nr. 14 ;
  - demi-cotisation des artisans qui débutent ;
  - § 13b pour les prestations de construction (non traité).
- Icône à copier dans `_trame/icones-propres/` par l'éditeur.

## Défauts de la trame
- Verrou mkdir ou verrou fichier pour Playwright.
- MiniSim : valeurAffichee ignorait lang.
- LANG_TAGS en-DE affiche « 35 % ».
- La regex des tests force `30_000`.
- Clamp ne rend que du texte, donc le HTML est échappé.
- MentionExemple écrit « Zahl » pour Ja/Nein.
- Boîte « Weitere Angaben » avec une seule ligne, et pas perçue comme cliquable.
- URL des sources BMF instables.
- Ponctuation « ?: » dans les hypothèses de MiniSim (corrigée côté site).
- Le check de layout ne détecte un Toggle à 3 options trop large qu'après le build.
- Les testeurs naïfs ne voient que les valeurs d'exemple : chaque métier non prévu par défaut retombe à Facilité 6.

## Historique des tours

- Tour 1 (2ffe93b) : Sabine 6/6/7, Jonas 6/6/7, Günter 5/4/7 → seuil non atteint. Synthèse : test-naif-2026-11-25/synthese.md.
- Corrections du tour 1 appliquées, `npm run check` exit 0, commit local 5e27ce3.
- Tour 2 : captures dans test-naif-2026-11-25-tour2/captures (version.txt = 5e27ce3), puis 3 testeurs neufs.
- Commande suivante : `python3 ~/Documents/GitHub/_trame/check-test-naif.py <site> --moyenne-min=7`.
- Tour 2 (5e27ce3) : Petra 6/6/7, Mehmet 6/6/7, Ursula 6/6/7 → seuil non atteint. Synthèse : test-naif-2026-11-25-tour2/synthese.md.
- Corrections du tour 2 appliquées ; tour 3 en cours (dossier test-naif-2026-11-25-tour3).
- Tour 3 (ce383a5) : Lena 7/6/6, Thomas 7/7/6, Hannelore 5/4/3 → seuil non atteint. Corrections appliquées ; tour 4 en cours (test-naif-2026-11-25-tour4).
- Tour 4 (d955600) : Katrin 7/7/7, Stefan 7/6/6, Aylin 7/6/7 → seuil non atteint de peu. Corrections appliquées ; tour 5 en cours.
- Tour 5 (a136d22) : Julia 8/7/8, Markus 7/6/6, Sophie 8/7/8 → seuil non atteint (artisan). Corrections appliquées ; tour 6 en cours.
- Tour 6 (92a713c) : Daniel 7/6/6, Miriam 7/6/7, Felix 7/6/8 → seuil non atteint (Facilité 6, défaut RV « Keine Pflicht »). Corrections appliquées (défaut Gewerbe, alerte RV 0 €, ligne Gewerbesteuer séparée…) ; tour 7 : check, commit, captures test-naif-2026-11-25-tour7, 3 testeurs neufs.
- Tour 7 (0b5ab94) : check exit 0, 51 captures dans test-naif-2026-11-25-tour7 ; testeurs Bernd (menuisier), Nadine (traductrice), Tobias (consultant SAP) en cours.
- Tour 7 (0b5ab94) : Bernd 7/6/7, Nadine 7/7/6, Tobias 7/6/7 → seuil non atteint. Corrections appliquées (alerte RV sous le champ, Gewerbesteuer/Anrechnung, 7.024 vs 3.456, TVA chiffrée, KSK qui). Prochaine étape : check, commit, captures tour8, 3 testeurs.
- Tour 8 (7f4c18f) : check exit 0, 51 captures (0 erreur JS) ; testeurs Ralf (installateur), Clara (photographe), Ahmet (coursier) en cours.
- Tour 8 (7f4c18f) : Ralf 7/6/7, Clara 7/6/7, Ahmet 7/7/7 → seuil non atteint. Corrections (RV Ja/Nein visible, bandeau à mettre de côté, Gewerbesteuer unterm Strich). Tour 9 : check, commit, captures tour9.
- Tour 9 (2c91438) : check exit 0, 51 captures (0 erreur JS) ; testeurs Uwe (couvreur), Hanna (illustratrice) lancés ; 3e testeur (Jan, marketing) à lancer dès qu'un créneau d'agent se libère (limite de 20 agents simultanés).
- Tour 9 (2c91438) : Uwe 8/7/6, Hanna 7/7/8, Jan 8/7/8 → seuil non atteint (artisan). Corrections appliquées ; tour 10 : check, commit, captures tour10, 3 testeurs.
- Tour 10 (d093edb) : check exit 0, captures OK (0 erreur JS) ; testeurs Frank (peintre), Lisa (rédactrice), Murat (développeur) en cours.
- Tour 10 (d093edb) : Frank 7/6/8, Lisa 8/6/8, Murat 7/7/8 → seuil non atteint (Facilité). Corrections appliquées ; tour 11 en préparation.
- Tour 11 (57c5957) : check exit 0, captures OK ; testeurs Dirk (électricien), Eva (graphiste), Sven (consultant) en cours.
- Tour 11 (57c5957) : Dirk 7/7/8, Eva 7/6/8, Sven 8/7/8 → seuil non atteint de peu. Corrections appliquées ; tour 12.
- Tour 12 (4e7f708) : check exit 0, captures OK ; testeurs Holger (plombier), Mia (designer), Kai (développeur) en cours.
- Tour 12 (4e7f708) : Holger 7/6/7, Mia 7/6/8, Kai 7/7/8 → seuil non atteint. Corrections appliquées ; tour 13.
- Tour 13 (9a77135) : check exit 0, captures OK ; testeurs Jürgen (carreleur), Sarah (journaliste), Paul (ingénieur) en cours.
- Tour 13 (9a77135) : Jürgen 7/6/8, Sarah 7/6/8, Paul 7/6/8 → Facilité 6. Simplification appliquée ; tour 14.

Tour 14 (4d8792e) : 7/6/8 ×3 (artisan, traductrice, consultant IT). Bloquants communs :
- « oben KSK » ;
- ligne « unterm Strich » inexistante ;
- montant d'Einkommensteuer « weniger » incohérent ;
- retraite d'un artisan exclue des montants mis en avant.
Corrigé dans d5dfcd4 ; tour 15 en cours.

Tour 15 (d5dfcd4) :
- Lena 8/7/8 ;
- Sabine 8/7/8 ;
- Mehmet (Installateurmeister) 7/6/7.

Il reste l'artisan : retraite sur Nein par défaut, et un écart à expliquer. Correctifs du tour 16 :
- choix « Handwerk », qui active la Rentenpflicht ;
- total avec retraite affiché dans le bandeau.

Tour 16 (c4fd60a) :
- Uwe : 7/7/8 ;
- Tobias : 7/7/8 ;
- Petra (kiné) : 7/6/5.

Corrections : professions de santé (RV et TVA), bandeau découpé, Mehrkosten 0 masqué. Tour 17.
