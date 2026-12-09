## Complément de recette — 9 décembre 2026

Portail, 30 documents fictifs, archives ZIP, support web et fiche de séance produits. Contrat JavaScript et dix tests Python relancés avec succès. Les preuves ont été régénérées. Accès navigateur indisponible : aucune recette visuelle, installation PWA ou manipulation sur six postes n’est certifiée. Le support web complète le PPTX inchangé. La publication est autorisée ; le rapport du 6 décembre ci-dessous est historique. Voir ETAT-FINAL-PRODUCTION.md.

---

# Rapport de recette — Oria-Code — 6 décembre 2026

## Décision proposée
Production locale améliorée, prête pour la répétition formateur. Autorisation de séance à prononcer après recette sur les six postes, revue métier et contrôle du support projeté. Aucune publication ni installation ni API ajoutée.

## Changements livrés
- Dix prompts enrichis : entrées, critères propres à chaque exercice et traçabilité ; fichiers Markdown synchronisés avec l'application.
- Application : sauvegarde/restauration JSON du binôme courant, confirmation avant remplacement et refus d'un autre binôme ou format invalide. Les deux exports Markdown restent distincts.
- Ateliers : séquences chronométrées sur copie, commandes, résultats attendus, restauration du lot et limites métier.
- Présentation textuelle : transitions des trois parties, démonstrations, erreurs à critiquer et bilan débutants ; conducteur complété.
- Python : date d'échéance invalide signalée même sur facture soldée ; montants négatifs, non finis et précision supérieure au centime refusés pour les factures et paiements rapprochés.
- Plan, risques, checklist, guide et portfolio précisent les preuves et décisions humaines.

## Tests réellement exécutés
Environnement local Windows : Python 3.14 et Node présents, bibliothèque standard uniquement. Commandes à relancer depuis la racine du projet.
Traces d'exécution conservées : preuve-tests-js.txt et preuve-tests-python.txt dans docs (UTF-8).

| Test | Résultat | Preuve reproductible |
|---|---|---|
| Contrat fonctionnel application | Réussi | `node tests/application.test.cjs` |
| Dix prompts, six options binômes et synchronisation Markdown | Réussi | Assertions du même test |
| Édition, progression réponse + relecture, filtre, rechargement B01 | Réussi en DOM simulé | Même test ; la sélection revient à B01 à une nouvelle ouverture |
| B01/B02 isolés ; reset annulé/confirmé sans effacer B02 | Réussi en DOM simulé | Même test |
| Copie et refus du presse-papiers avec sélection manuelle | Réussi en DOM simulé | Même test |
| Deux exports : noms, accents, retours ligne, champs vides, relectures, absence de B02 dans B01 | Réussi sur contenu Blob | Même test ; aucun téléchargement réel attesté |
| JSON : sauvegarde, restauration, annulation, mauvais binôme et JSON invalide | Réussi en DOM simulé | Même test |
| Stockage refusé, JSON corrompu, mauvais type de champ | Réussi en DOM simulé | Alerte et repli vérifiés |
| Saisie HTML | Conservée comme valeur littérale | DOM simulé et code utilisant value/textContent ; pas de preuve navigateur |
| Contrôle comptable | 10 tests réussis | `python -m unittest discover -s dossier-comptable/tests -v` |
| Génération du lot | Réussie | `python dossier-comptable/scripts/controle.py`, livrables/anomalies.csv |

Tests métier : six constats, F-101=0, F-102=800 puis 750 avec M03=650, F-103 en attente, F-104=900 et doublon, F-999=350 ; date impossible même soldée, échéance du jour, surpaiement de 0,01, décimales exactes, valeurs NaN/Infinity/négatives/sous-centime/non numériques, référence identique chez autre tiers, absence de paiement et lot vide.

## Anomalies corrigées et retestées
La date invalide pouvait échapper au contrôle lorsqu'une facture était soldée : parsing avancé avant le calcul du statut, test spécifique réussi. Les paiements négatifs pouvaient réduire tacitement le total : désormais hors périmètre et signalés. Le premier test de synchronisation Markdown échouait sur CRLF/LF : comparaison normalisée, texte des prompts inchangé, test réussi.

## Réserves et contrôles non exécutés
- **Majeur, formateur/appui technique** : essai navigateur impossible dans cette session (« browser access host unavailable »). Clavier, focus, écran étroit, téléchargements réels, import via sélecteur et fonctionnement réseau coupé restent à tester le 8 décembre sur les six postes. Le DOM simulé ne les certifie pas.
- **Majeur, formateur** : support PPTX existant non modifié ni rendu ; utiliser le support textuel enrichi ou adapter le PPTX puis le projeter et le vérifier.
- **Majeur, référent habilité** : validation métier et références réglementaires non réalisées. Aucun avis fiscal ou juridique nouveau n'est livré.
- **Limite du prototype** : schéma CSV imposé, clés exactes, date figée, absence de traitement des devises/avoirs et des paiements postérieurs. Doublon signalé sur couple tiers–facture, sans arbitrer les variantes divergentes. Les mouvements orphelins restent à contrôler manuellement. Pas d'authentification des binômes.
- **Limite organisationnelle** : revue spécialisée rédactionnelle uniquement ; répétition complète par une personne indépendante encore à faire.

## Décisions humaines et lancement
Ouvrir index.html depuis le dossier local ; si nécessaire `python -m http.server 8000`, puis http://localhost:8000. Aucun besoin d'installer une dépendance. Travailler sur copie B01–B06, exporter avant nettoyage. Suivre CHECKLIST-FINALE.md ; décider prêt / prêt sous conditions / report et signer. Une publication éventuelle nécessite une validation distincte.
