# Jeu 28 · Cybermenaces et risques

Jeu en direct couplé aux deux PowerPoint « Cybermenaces et risques » (MEWO, FM01, RNCP39611 BC03) : Jour 1 v17 (séance CYB28J1) et Jour 2 v14 (séance CYB28J2).

Le moteur commun est relié par sous-module Git (dossier `moteur/`, règle 41). Ce dépôt ne contient que le contenu propre du jeu. La structure des écrans vient du jeu 31, avec en plus le mode équipes (règle 13) et le Rappel.

- `index.html` : accueil des étudiants. `joueur.html` (avec `app-28.js` et `style-28.css`) : écrans JOUEUR et TDC. `projection.html` : écran PROJECTION (suivi des réponses par prénom et nom, reçu de la tour par le canal interne du navigateur, jamais par le relais ; classement par pseudos). `enseignant.html` et `tdc.html` : entrées de la tour.
- `questions-28.js` : énoncés, propositions, rappels de cours et étiquettes de page, sans aucune clé.
- `contexte-28.js` : fiche Novaria du bouton « Contexte ».
- `corriges-28.js` : clés et corrections détaillées, chiffrées (AES-GCM, PBKDF2-SHA256, 600 000 itérations).
- `cles-tour.js` : clé publique de la tour et clé privée chiffrée, propres au jeu 28.
- `remise-28.html` et `remise-28.js` : dépôt différé de la fiche menaces × impacts, jusqu'au 17 janvier 2027 à 23 h 59 (séance CYB28RF).
- `modeles/` : modèles Word des cinq exercices, de la fiche menaces × impacts et du journal de bord (non noté).

Un seul code ouvre la tour. Il figure uniquement dans le document enseignant confidentiel, jamais dans ce dépôt.

- `banque-28.json` : banque publiable des deux tests finaux, un par journée (`seances` : 363 questions pour le jour 1, 237 pour le jour 2 ; 600 énoncés, propositions, thèmes et niveaux, sans clé ni corrigé), publiée avec l'accord de l'auteur le 31/12/2026. `banque-28-cles.js` : clés et corrigés, chiffrés avec le code de la tour.

© 2026 SAS BELM DEVELOPPEMENT. Tous droits réservés.
