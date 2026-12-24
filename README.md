# Jeu 28 · Cybermenaces et risques

Jeu en direct couplé aux PowerPoint du jeu 28 (MEWO, FM01, RNCP39611 BC03), un seul jeu sur deux jours
(codes de séance `CYB28J1` et `CYB28J2`), construit sur le moteur commun `moteur-jeuxlive` (règles 30, 41).

## Pages
- `joueur.html` — écran joueur (inscription, Questions de cours, signalement, rappel).
- `tdc.html` — tour de contrôle enseignant (voyant, plan B, correction, classement, export, nouvelle partie).
- `projection.html` — classement projeté (pseudos et avatars uniquement).

## Données publiées (racine du dépôt)
- `cours-questions.json` : les 52 Questions de cours (énoncés et propositions, sans corrigé), identifiées J1-1 à J1-24 (jour 1) et J2-1 à J2-28 (jour 2) par le champ `id` ;
  le champ `q` (1 à 52) reste le numéro interne des clés chiffrées et des messages du relais.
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
- **Contenu des 600 questions : brouillon de première fabrication automatique, en attente du « GO » de
  l'auteur (règle 16)** avant publication de `banque-test-final.json` sur GitHub Pages. Ce « GO » porte sur
  le contenu des questions, pas sur le câblage ci-dessous (indépendant du texte des questions).
- À noter : `cours_enc.json` (Questions de cours) utilise 200000 itérations (gabarit repris du jeu 26) ; cette
  nouvelle banque utilise 600000 itérations conformément à la règle 42 actuelle. À harmoniser si souhaité.

### Câblage dans `joueur.html` / `tdc.html` (fait, indépendant du GO sur le contenu)
- **Joueur** : la carte « Test final » se révèle à la réception du signal `{k:'T'}` de la TDC. Chaque joueur
  calcule localement son tirage (`AC.TEST.tirer(banque, sid, 50)` puis `AC.TEST.choixEtudiant(tirage, sid+'|'+pid)`,
  déterministe : même résultat recalculé côté TDC, sans échange de clé). Navigation libre entre les 50 questions
  (grille de numéros, Précédente/Suivante), réponses sauvegardées en local (`localStorage`) et envoyées au fil de
  l'eau à la TDC (`{k:'E', rep}`), « Valider le test » définitif à double clic (`{k:'V', rep}`) qui verrouille tout.
  Aucun corrigé, aucune note n'est montré au joueur (ils restent chiffrés / réservés à l'enseignant, règle 33).
  Rappel désactivé sur cette carte (pas de bouton). Aperçu joueur (règle 39) : la carte ne s'active jamais.
  « Nouvelle partie » efface le tirage, les réponses et le `localStorage` du test.
- **TDC** : bouton « Démarrer le test final » (diffuse `{k:'T'}`) ; suivi par joueur (✓ terminé / ● en cours /
  pas commencé, nombre de questions répondues) via `AC.BILAN.appliquer` sur les messages `J`/`E`/`V` ; le champ
  « Code de la tour » (carte « Clé des corrigés ») déchiffre **séparément** `cours_enc.json` et
  `test-final_enc.json` avec le même code saisi (deux résultats indépendants tant que les codes ne sont pas
  unifiés).
- **Projection** : rien n'y a été ajouté (le test final ne s'affiche jamais à l'écran projeté).

### Export de séance (règle 34) — un seul ZIP, les deux notes /20
Un seul bouton « Exporter la séance (ZIP) » sur la TDC. Dès que la clé du test final est chargée (carte
« Clé des corrigés ») et que la banque correspondante est disponible, l'export combine en un seul ZIP :
- la note « au fil de l'eau » (questions de cours posées pendant la séance, règle 26 : un point par réponse
  exacte) ;
- la note « test final » (règle 33, 50 questions tirées de la banque de 600, barème +1/0/−1/3) ;

synthèse + classement (avec les deux notes /20 par étudiant) + un détail par étudiant reprenant les 50
questions du test puis les questions de cours, via `JeuxLiveExport.paquetTestFinal(..., cours: {n, lignes})`.
Le classement d'équipes (règle 13), sans équivalent dans cette fonction du moteur, reste ajouté en fichier
supplémentaire du ZIP (`28_04_classement_equipes.xlsx`, via le paramètre `extras`).
Tant que la clé du test final n'est pas chargée (test pas encore joué dans la séance, ou code pas encore
saisi), le même bouton produit l'export « cours seul » (comme avant l'ajout du test final) : synthèse +
classement + détail, note au fil de l'eau uniquement — aucune séance antérieure au test final n'est bloquée.
- Vérifié par un test d'intégration Node (hors suite unitaire du moteur) exécutant réellement le script de
  `tdc.html` (DOM minimal simulé) avec la vraie banque de 600 questions et un petit corpus de cours fictif
  (dont une Question à plusieurs réponses, pour vérifier le calcul exact des points partiels, règle 26) :
  export combiné valide (un seul ZIP, les deux notes correctes), repli « cours seul » valide quand la clé du
  test final n'est pas chargée, et fichier équipes additionnel valide en mode équipes. Deux bugs réels trouvés
  et corrigés par ce test : `coursDe()` du moteur comptait 1 point par ligne répondue au lieu de sommer les
  réponses exactes (corrigé dans `moteur-jeuxlive`, propagé ici par sous-module), et la fonction `lignes` du
  `cours` passée à `paquetTestFinal` recevait l'objet joueur complet au lieu du seul identifiant attendu par
  le moteur (corrigé dans `tdc.html`).

## Mode équipes (règle 13)
La TDC choisit, avant l'inscription, « Individuel » ou un nombre d'équipes (2 à 5, les 5 jetons fixes de l'auteur :
bleu, vert, orange, rouge, rose). En mode équipes, l'écran joueur affiche le choix d'équipe à l'inscription
(nom en toutes lettres + symbole propre, règle 9), la TDC et la projection affichent un classement d'équipes en plus
du classement individuel, et l'export de séance ajoute la colonne « Équipe » et un fichier `28_04_classement_equipes.xlsx`.
Logique dans le moteur commun (`moteur/equipes.js`), testée (65 → 71 tests sur le moteur).

## Ce qui manque encore (voir le document enseignant confidentiel)
- Relais Cloudflare à vérifier en conditions réelles (le moteur est en place, routes `/ws` et `/ps`).
- Banque de 600 questions du test final (règle 33) : construite, chiffrée et câblée dans `joueur.html`/`tdc.html`
  (voir ci-dessus). En attente du « GO » de l'auteur sur le contenu des questions avant publication de
  `banque-test-final.json` sur GitHub Pages.
- Dépôt GitHub `BelmDeveloppement/28-cybermenaces-et-risques` : à créer par l'auteur (voir le document enseignant).

© 2026 SAS BELM DEVELOPPEMENT. Tous droits réservés.

## Mise à jour du 24/12/2026 (audit du jeu 28, remarques A28)
- Moteur `405d776` : six propositions possibles, séance de cours (`seance-cours.js`), export `exporterCours`.
- `index.html` : page d'accueil. `pages-28.json` : page du PowerPoint vers étiquette AC_Q (plan B par numéro de page).
- `etat-seance.js` : la tour publie un seul état de séance, signé (classement, équipes, Questions closes, test final, remise à zéro). Les écrans ignorent tout ordre non signé.
- Une Question est close à sa page de correction, ou quand la page suivante arrive ; les points comptent à la clôture.
- La tour enregistre la séance dans son navigateur ; « Nouvelle partie » l'efface.
