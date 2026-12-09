# LN-IA | Le comptable augmenté — 9 décembre 2026
Version 0.1 — prototype pédagogique à valider. 12 participants, 6 binômes.
Ouvrir ce dossier dans VS Code. Ouvrir index.html pour le portail et atelier.html pour l?interface initiale dans le navigateur (aucune installation web). Pour servir localement : `python -m http.server 8000` puis http://localhost:8000. Les prompts sont exécutés manuellement dans un assistant autorisé, sans API. Exporter les deux dossiers Markdown via les boutons et les ranger dans le dossier du binôme. Ne saisir que des données fictives. Le navigateur conserve les brouillons localement ; exporter avant de fermer et effacer après usage.
Pour le cas comptable : `python dossier-comptable/scripts/controle.py` puis `python -m unittest discover -s dossier-comptable/tests`. Python 3, bibliothèque standard uniquement. Les résultats sont des constats pédagogiques, pas des écritures.
Lire PROMPT-MAITRE.md puis AGENTS.md pour poursuivre avec Oria-Code. Les sources initiales sont archivées, non validées et remplacées pour les horaires/effectifs par le programme actuel. Le site entrepreneur fourni n'a pas pu être consulté ; interface originale proposée. Le lien Drive correspond au logo privé ; logo extrait du document programme si disponible. Aucun déploiement ni accès à un logiciel métier.

Production du 6 décembre : [plan](docs/PLAN-FINALISATION.md), [rapport de recette](docs/RAPPORT-RECETTE.md), [checklist finale](docs/CHECKLIST-FINALE.md), [risques](docs/REGISTRE-RISQUES.md). Les dix tests Python et le contrat JavaScript `node tests/application.test.cjs` passent ; ce dernier simule le DOM et ne remplace pas la recette navigateur sur les six postes. Le support textuel docs/PRESENTATION.md est enrichi ; le PPTX existant reste à adapter et vérifier par le formateur.

Pour reprendre un brouillon : sélectionner son binôme, sauvegarder le fichier JSON, puis le restaurer dans le même binôme (remplacement après confirmation). Les deux Markdown constituent les livrables lisibles ; le JSON sert à la reprise. À une nouvelle ouverture la sélection revient à B01 : sélectionner son binôme avant toute saisie. Ne pas partager les sauvegardes hors du circuit approuvé.

## Portail public GitHub Pages

Adresse : https://elhisse-clprepas.github.io/atelier-comptable-ln-ia/

Le portail `index.html` présente le parcours et relie les deux PWA publiées séparément. L’interface initiale reste dans `atelier.html`. Le dossier `ressources/` contient une copie des 30 documents fictifs et leur archive ZIP ; les dossiers sources parents restent inchangés.

Le workflow `.github/workflows/pages.yml` publie uniquement les fichiers publics dans GitHub Pages à chaque push sur `main`. Le paramètre Pages du dépôt utilise GitHub Actions.

## Livraison finale — 9 décembre 2026

- `support-formateur.html` : support web complémentaire de formation.
- `seance.html` : déroulé, critères de remise et bilan imprimable ; champs sans sauvegarde.
- `ressources/Kit-participant-hors-ligne.zip` : atelier initial, modèles, exemples, scripts/tests Python et 30 pièces fictives. Les deux PWA restent hébergées séparément.
- [État final et réserves](docs/ETAT-FINAL-PRODUCTION.md).

Reconstruction : `python scripts/finaliser-production.py`. Le portail se trouve dans index.html et l’interface initiale dans atelier.html.
