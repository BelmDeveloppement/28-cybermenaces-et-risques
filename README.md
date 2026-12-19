# Jeu 28 · Cybermenaces et risques

Jeu en direct couplé aux PowerPoint du jeu 28 (MEWO, FM01, RNCP39611 BC03), un seul jeu sur deux jours
(codes de séance `CYB28J1` et `CYB28J2`), construit sur le moteur commun `moteur-jeuxlive` (règles 30, 41).

## Pages
- `joueur.html` — écran joueur (inscription, Questions de cours, signalement, rappel).
- `tdc.html` — tour de contrôle enseignant (voyant, plan B, correction, classement, export, nouvelle partie).
- `projection.html` — classement projeté (pseudos et avatars uniquement).

## Données publiées (racine du dépôt)
- `cours-questions.json` : les 52 Questions de cours (énoncés et propositions, sans corrigé), numérotées en continu
  (jour 1 : 1–24, jour 2 : 25–52).
- `cours_enc.json` : corrigés chiffrés (AES-GCM, clé dérivée du code de la tour par PBKDF2-SHA256, 200000 itérations) —
  jamais lisibles sans le code de la tour, qui ne figure que dans le document enseignant confidentiel (hors dépôt).

## Test final (règle 33) — banque de 600 questions

- `sources/corrections-test-final.json` (jamais publié) : les 600 questions brutes (énoncé, 4 propositions,
  bonne réponse, thème, niveau, source, corrigé détaillé), générées à partir du contenu déjà sourcé et vérifié
  des deux PowerPoint (rôles en cybersécurité et contenus de page, règles 15/31) — 16 thèmes (les 14 séquences
  S1 à S14, plus « PSSI et cadre réglementaire » et « Gouvernance et contexte Novaria »).
- `banque-test-final.json` : la banque publiable (énoncés et 4 propositions, SANS la clé) — format compact
  `{themes:[[label,'']...], q:[[num, indexThème, niveau, enonce, propositions]...]}`, à dépaqueter en objets
  `{num, theme, niveau, enonce, propositions}` avant de les passer à `AC.TEST`.
- `test-final_enc.json` : positions des bonnes réponses + corrigés détaillés, chiffrés (AES-GCM, PBKDF2-SHA256,
  600000 itérations, règle 42) avec un code de la tour **propre au test final** (distinct, à ce stade, du code
  des Questions de cours — voir le document enseignant confidentiel).
- `sources/sources-test-final.json` (jamais publié) : la source de chaque question.
- Vérifié de bout en bout avec le moteur réel (`AC.TEST.tirer/choixEtudiant/ordreEtudiant/corriger`) : un tirage
  de 50 questions couvre les 16 thèmes, la correction respecte le barème de la règle 33.
- **Brouillon de première fabrication automatique, en attente du « GO » de l'auteur (règle 16)** avant
  publication de la banque publiable et intégration dans `joueur.html`/`tdc.html` (actuellement des pages
  « Test final » non livrées, à remplacer par l'usage réel de `AC.TEST`/`AC.BILAN`/`JeuxLiveExport.paquetTestFinal`).
- À noter : `cours_enc.json` (Questions de cours) utilise 200000 itérations (gabarit repris du jeu 26) ; cette
  nouvelle banque utilise 600000 itérations conformément à la règle 42 actuelle. À harmoniser si souhaité.

## Mode équipes (règle 13)
La TDC choisit, avant l'inscription, « Individuel » ou un nombre d'équipes (2 à 5, les 5 jetons fixes de l'auteur :
bleu, vert, orange, rouge, rose). En mode équipes, l'écran joueur affiche le choix d'équipe à l'inscription
(nom en toutes lettres + symbole propre, règle 9), la TDC et la projection affichent un classement d'équipes en plus
du classement individuel, et l'export de séance ajoute la colonne « Équipe » et un fichier `28_04_classement_equipes.xlsx`.
Logique dans le moteur commun (`moteur/equipes.js`), testée (65 → 71 tests sur le moteur).

## Ce qui manque encore (voir le document enseignant confidentiel)
- Relais Cloudflare à vérifier en conditions réelles (le moteur est en place, routes `/ws` et `/ps`).
- Banque de 600 questions du test final (règle 33) : construite et chiffrée (voir ci-dessus), en attente du
  « GO » de l'auteur après relecture. Reste à faire une fois le GO reçu : relire/ajuster le brouillon si besoin,
  publier `banque-test-final.json` sur GitHub Pages, et câbler les pages « Test final » de `joueur.html`/`tdc.html`
  sur `AC.TEST`/`AC.BILAN`/`AC.CHIFFREMENT` (actuellement des pages non livrées).
- Export de séance : version « questions de cours » livrée (synthèse + classement + détail, note au fil de l'eau /20,
  classement d'équipes) ; à étendre avec le paquet `JeuxLiveExport.paquetTestFinal` une fois le test final câblé.
- Dépôt GitHub `BelmDeveloppement/28-cybermenaces-et-risques` : à créer par l'auteur (voir le document enseignant).

© 2026 SAS BELM DEVELOPPEMENT. Tous droits réservés.
