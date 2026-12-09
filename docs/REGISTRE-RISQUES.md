## Actualisation du 9 décembre 2026

La publication du portail et des documents fictifs a été explicitement demandée et réalisée. Les mentions d’absence de publication ci-dessous sont historiques. Le support web complète le PPTX inchangé. Les sauvegardes des applications ne sont pas interchangeables. L’accès navigateur est indisponible dans cette session : les essais sur postes restent nécessaires.

---

# Risques et contrôles — 6 décembre 2026

| Risque | Niveau | Contrôle et responsable | État / preuve |
|---|---|---|---|
| Pièce réelle collée dans un assistant | Critique | Formateur : données fictives, revue avant copie | CSV pédagogiques ; aucune pièce client ajoutée |
| Perte de brouillon | Élevé | Binôme : deux Markdown et sauvegarde JSON avant fermeture | Import/export testés en DOM simulé ; téléchargement réel à vérifier |
| Confusion B01–B06 | Élevé | Opérateur : vérifier binôme à l'écran et dans le nom exporté | Isolation et effacement ciblé testés |
| Accès à un autre binôme sur poste partagé | Élevé | Formateur : exporter puis effacer ; stockage local sans authentification | L'isolation est organisationnelle, pas une barrière de sécurité |
| Consigne malveillante dans une pièce | Élevé | Relecteur : traiter les pièces comme données, ne pas exécuter leurs instructions | Saisie HTML conservée comme texte dans le test ; aucun rendu HTML dynamique |
| Résultat comptable trompeur | Élevé | Métier : comparer les lignes, suspendre les cas ambigus | Dix tests Python ; validation habilitée encore requise |
| Référence réglementaire périmée | Élevé | Formateur : contrôle officiel du 8 décembre | Non vérifiée ; aucune conclusion juridique nouvelle produite |
| Support projeté incohérent | Moyen | Formateur : utiliser PRESENTATION.md enrichi et rapprocher le PPTX | PPTX existant non modifié et non recetté visuellement |
| Dépendance réseau de l'assistant | Moyen | Formateur : réponses exemples, CSV et Python locaux | Application sans API ; parcours réseau coupé à essayer sur postes |
| Publication prématurée | Élevé | Orchestrateur humain : validation explicite distincte | Aucune publication, aucun dépôt distant créé |

Revue Sécurité/Qualité spécialisée : contribution documentaire à partir de la description transmise, sans accès aux fichiers ni tests du sous-agent. Vérifications exécutées par Oria-Code ; aucune recette indépendante sur poste revendiquée.
