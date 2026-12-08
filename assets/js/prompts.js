window.LNIA_PROMPTS = [
  {
    "id": "P01",
    "title": "Identité et intention",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : Décris l’entreprise fictive, son activité, ses clients et ses objectifs. Reformule une intention mesurable et trois questions ouvertes.\nSortie : fiche identité et intention, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : Fiche fictive Atlas Démo, huit salariés ; aucune pièce client.\nCritère de réussite : Périmètre, destinataire, objectif mesurable, exclusions et trois inconnues.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "fiche identité et intention"
  },
  {
    "id": "P02",
    "title": "Diagnostic",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : Cartographie les tâches du cabinet qui accompagne cette entreprise. Classe fréquence, durée estimée, valeur et risque. Distingue faits et hypothèses.\nSortie : matrice des tâches, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : Fiche P01 relue et description fictive de collecte.\nCritère de réussite : Table tâche / fréquence / durée estimée ou mesurée / risque / source ; ne pas présenter une estimation comme une mesure.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "matrice des tâches"
  },
  {
    "id": "P03",
    "title": "Opportunités IA",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : Pour trois tâches prioritaires, distingue assistance, automatisation et décision humaine. Justifie le choix.\nSortie : matrice de délégation, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : Matrice P02 relue.\nCritère de réussite : Trois usages classés par utilité, effort et risque ; un responsable de validation par usage.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "matrice de délégation"
  },
  {
    "id": "P04",
    "title": "Création de société",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : Prépare une checklist de création de société au Maroc, pièces, acteurs et étapes à confirmer. Ne donne aucun délai ou tarif non vérifié ; indique les sources officielles à consulter.\nSortie : checklist préparatoire, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : P01 et questions de forme juridique, pays et date.\nCritère de réussite : Questions et pièces à confirmer ; aucune formalité, tarif ou date présentés comme validés sans texte officiel fourni.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "checklist préparatoire"
  },
  {
    "id": "P05",
    "title": "Flux documentaires",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : Conçois le flux de collecte, classement, extraction et contrôle des factures. Définis champs, identifiants, formats et exceptions.\nSortie : schéma et dictionnaire, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : Schémas des deux CSV de dossier-comptable/entrees.\nCritère de réussite : Entrée → traitement → sortie → valideur ; dictionnaire avec clé tiers–référence, formats et traitement des absences.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "schéma et dictionnaire"
  },
  {
    "id": "P06",
    "title": "Contrôle comptable",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : Sur les données fictives fournies, repère doublons, incohérences et paiements partiels. Cite les lignes ; ne crée aucune écriture. Si données absentes, demande-les.\nSortie : fiche anomalies, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : factures.csv et banque.csv, date de référence 09/12/2026.\nCritère de réussite : Table référence / constat / preuve / action ; rapprocher exactement tiers–référence, isoler L04/L05, ne pas conclure au retard de F-103. Vérifier F-102 à 800 puis 750 avec M03=650 sur copie.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "fiche anomalies"
  },
  {
    "id": "P07",
    "title": "Pilotage et reporting",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : Propose un tableau de bord de suivi des pièces, règlements et clôture. Définis chaque indicateur, formule, source et fréquence.\nSortie : tableau de bord conceptuel, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : Constats P06 contrôlés, aucun total de factures ambiguës.\nCritère de réussite : Indicateur / formule / unité / source / fréquence / exclusions ; traiter un dénominateur nul et distinguer suivi et fiscalité.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "tableau de bord conceptuel"
  },
  {
    "id": "P08",
    "title": "Audit et sécurité",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : Évalue les risques de confidentialité, erreurs, biais, accès et injection de consignes. Propose des contrôles et responsables.\nSortie : registre des risques, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : Flux P05 et anomalies P06.\nCritère de réussite : Risque / gravité / contrôle / responsable / preuve ; inclure injection dans une pièce, perte des brouillons et accès partagés.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "registre des risques"
  },
  {
    "id": "P09",
    "title": "Architecture et économie",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : Propose une stack minimale et une offre de service augmenté. Compare coûts, bénéfices et limites avec hypothèses explicites.\nSortie : architecture et offre pilote, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : P03, P07 et P08 relus.\nCritère de réussite : Circuit local sans API ni installation, coût hypothétique explicite, journal et retour au manuel ; aucun achat ni publication.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "architecture et offre pilote"
  },
  {
    "id": "P10",
    "title": "Synthèse et transmission",
    "prompt": "Rôle : assistant de production professionnelle LN-IA.\nContexte fictif : [activité, taille, processus, contraintes].\nSources autorisées : [données fictives et réponses précédentes pertinentes].\nMission : À partir des réponses précédentes collées dans le contexte, structure un guide professionnel : intention, processus, rôles, contrôles, preuves et plan 30 jours. Signale les lacunes.\nSortie : plan du guide professionnel, en français, structurée et exploitable.\nContrôle : sépare faits, hypothèses et inconnues ; cite les sources disponibles ; aucune donnée inventée présentée comme réelle ; décision finale humaine.\nEntrées de cet exercice : Réponses P01–P09 et relectures effectivement collées.\nCritère de réussite : Guide sourcé, lacunes et décisions en attente, responsable et jalons J0/J+7/J+14/J+21/J+30 ; ne pas inventer les réponses absentes.\nTraçabilité : pour chaque constat, citer fichier et identifiants disponibles. Séparer faits, calculs, hypothèses et recommandations. Si la source manque, signaler la limite et demander la pièce fictive.",
    "output": "plan du guide professionnel"
  }
];
