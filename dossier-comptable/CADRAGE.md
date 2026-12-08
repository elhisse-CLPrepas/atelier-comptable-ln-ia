# Atelier 1 — construire dans VS Code
Créer une copie du dossier par binôme. Explorer entrées, scripts, tests, livrables, preuves. Créer INTENTION.md : objectif, public, entrées, sortie, contraintes, valideur. Demander à Codex d'expliquer le script sans le modifier. Puis proposer une modification sur copie, relire le diff et tester. Git local facultatif : git init, git status, git add des seuls fichiers fictifs, git commit -m "atelier initial". Aucun push.
# Atelier 2 — traiter les factures
Contrôler manuellement les deux CSV ; mesurer le temps. V1 : « Résume ces factures et paiements ». V2 : « Au 09/12/2026, rapproche uniquement tiers–référence, isole doublons, vérifie HT+TVA=TTC, cite lignes, utilise soldes calculés, marque les incertitudes, rends référence/constat/preuve/action ». Exécuter le script, comparer au corrigé, corriger la synthèse IA. Modifier M03 à 650 sur copie et vérifier solde 750. Restaurer la source. Conserver les preuves et le temps complet. Le script est limité à ce schéma pédagogique, pas un logiciel de comptabilité ni un contrôle fiscal.

## Procédure débutants et critères de réussite
À 13:15, copier le projet dans un dossier B01 à B06 hors de l'original. Toutes les commandes suivantes s'exécutent à la racine de cette copie. Ne modifier ni les archives ni le lot de référence.

### Atelier 1 — 60 minutes
1. 10 min : créer INTENTION.md (entrée, sortie, règle, contrôle, valideur).
2. 15 min : retrouver entrees, scripts, tests, livrables et preuves dans VS Code ; lire les CSV sans changer leur format.
3. 15 min : rédiger une explication de controle.py, puis ajouter une phrase à INTENTION.md et relire la différence avant/après.
4. 15 min : lancer `python -m unittest discover -s dossier-comptable/tests -v`. Sans assistant, lire le script avec le formateur ; aucune installation nécessaire.
5. 5 min : conserver modification, résultat des tests et limite dans preuves. Succès : chaque personne sait retrouver un fichier et expliquer un contrôle.

### Atelier 2 — 60 minutes
1. 10 min : contrôle manuel des CSV au tableur, sans conversion implicite des dates ; chronométrer.
2. 10 min : comparer V1 et V2 ci-dessus ; hors ligne critiquer le brouillon « F-102 réglée, F-104 = 1800 ».
3. 15 min : `python dossier-comptable/scripts/controle.py` ; ouvrir livrables/anomalies.csv. Attendre six lignes de constats, dont deux pour F-104 (solde provisoire et doublon).
4. 15 min : le binôme suivant relit sources et corrigé. Dans la copie uniquement, passer M03 de 600 à 650, relancer et vérifier 750 ; rétablir 600 puis relancer (800). Conserver les deux preuves avant restauration.
5. 10 min : portfolio avec temps complet, écarts et décision. Succès : aucune conclusion non sourcée, F-103 en attente, F-999 non affectée, doublon non additionné.

### Limites métier
Date de référence figée au 09/12/2026 ; montants MAD à deux décimales maximum, comparaison exacte sans tolérance. Clés exactes et sensibles aux espaces/casse. Un doublon est une alerte, pas une autorisation de suppression. Les dates d'émission et de paiement ne sont pas utilisées pour un arrêté historique : ne pas fournir de paiements postérieurs au jour de référence. Aucun calcul de TVA fiscale, change, avoir, écriture ni déclaration. Les fichiers doivent respecter le schéma fourni ; une erreur de schéma empêche de valider le lot.
