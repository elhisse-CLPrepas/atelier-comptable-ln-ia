# Suivi des livrables de formation

Le comptable augmenté · 9 décembre 2026 · 6 binômes prévus · État au 6 décembre

**Décision recommandée.** Garder l’application locale actuelle pour la formation. Répéter un circuit complet avec P06 sur le PC du formateur. L’export d’un dossier ZIP par binôme est l’amélioration prioritaire, pas un prérequis pour tenir l’atelier.

Base examinée : [Télécharger le pack participant v0.1](https://chatgpt.com/library?file_id=libfile_fde3_f-fabdc4785da08191838be43a308cae9b_0d461c83e5e48191b11e4707f15d4df0&account_id=personal)

## 1. L’application à utiliser

Ouvrir atelier-comptable-ln-ia/index.html, section « 02 · Dix prompts ». C’est l’atelier des participants, distinct du dossier Web du formateur et du support de projection.

| Étape | Ce que fait la version actuelle | Limite à connaître |
| --- | --- | --- |
| Transmettre | Le ZIP fournit P01.md à P10.md dans prompts/. Les dix modèles sont aussi intégrés à l’interface. | Pas d’import de fichier .md : modifier un fichier source ne met pas à jour la carte affichée. |
| Collecter | Pour B01 à B06, trois champs par prompt : consigne, réponse de l’assistant, relecture. | Copier-coller manuel. Pas d’appel IA intégré, de centralisation entre PC ni de compte. |
| Exporter | Deux fichiers Markdown agrégés : Bxx-prompt.md et Bxx-response.md. Le second inclut les notes de relecture. | Aucun dossier ou ZIP créé. Tous les prompts apparaissent dans les exports, même non traités. |
| Suivre | Le compteur augmente si la réponse et la note de relecture sont renseignées. | Une auto-déclaration, pas un contrôle qualité ni une validation du formateur. |

## Ce qui a été vérifié

Le 5 décembre, un essai simulé a produit les deux fichiers de B03 avec la même référence P06 et a vérifié l’isolation de B02. Les deux tests Python du pack ont réussi. Le navigateur et les téléchargements sur le poste de formation restent à tester.

**Règle de travail.** Jeux fictifs uniquement : pas de pièces clients, d’identifiants réels ni de secrets. Garder la validation humaine. Le navigateur garde des brouillons locaux, pas une sauvegarde portable.

# Du prompt au dossier remis

Circuit utilisable le 9 décembre sans nouvelle version de l’application.

## Avant l’atelier : formateur

Décompresser le pack, ouvrir index.html et vérifier le téléchargement dans Chrome ou Edge. Si l’ouverture directe pose problème, lancer depuis le dossier du pack : python -m http.server 8000 --bind 127.0.0.1, puis ouvrir http://127.0.0.1:8000 et garder cette même adresse pour toute la session. Identifier les binômes B01 à B06 et décider du canal interne de remise. Ne pas utiliser la navigation privée.

## Pendant et après l’atelier : binôme puis relecteur

| Étape | Action | Résultat attendu |
| --- | --- | --- |
| 1. Renseigner | Choisir son binôme et son prompt Px. Remplacer les crochets par le contexte fictif, les sources et la sortie attendue. | Consigne exploitable ; identifiant Px conservé. |
| 2. Transmettre | Cliquer sur « Copier le prompt ». Coller dans l’assistant autorisé ; si nécessaire, sélectionner et copier avec Ctrl+C. | La consigne envoyée correspond au texte renseigné. |
| 3. Collecter | Coller la réponse brute. Dans « Relecture », séparer source vérifiée, erreur ou manque, correction proposée et décision. | Réponse d’origine conservée ; la correction ne l’écrase pas. |
| 4. Exporter | Utiliser les deux boutons d’export, rouvrir les .md et vérifier le binôme, les identifiants et le contenu avant remise. | Deux fichiers lisibles qui correspondent au même dossier. |
| 5. Remettre et revoir | Ranger les fichiers dans les deux sous-dossiers. Le formateur relève les écarts et rend une décision datée avec son identifiant. | Un dossier à corriger, à compléter ou validé ; jamais validé par défaut. |

## Rangement manuel recommandé en v0.1

```text
OPTIMA-B03/
  01-PROMPTS-RENSEIGNES/B03-prompt.md
  02-REPONSES-ET-CONTROLES/B03-response.md
  SUIVI.md  (périmètre, corrections V2, relecteur, date, décision)
```

Conserver les exports initiaux. Si un fichier a déjà été remis, enregistrer la correction comme V2 ; ne pas écraser V1. Fermer la séance uniquement après vérification des deux exports. Si l’IA est indisponible, utiliser le modèle .md et un exemple fictif hors ligne, identifié comme tel.

# L’export ZIP à construire

V0.2 proposée, non implémentée. Sans comptes, sans serveur métier, sans API IA.

**Un seul bouton prioritaire.** « Aperçu puis exporter le dossier du binôme ». L’aperçu affiche les prompts traités, ceux à compléter et les pièces présentes avant de créer le ZIP.

| Priorité | Fonction à mettre en place | Critère d’acceptation |
| --- | --- | --- |
| 1. Structurer | Garder B01 à B06 et P01 à P10. Proposer « Copier » ou « Télécharger le prompt renseigné (.md) ». Figer consigne envoyée, réponse V1 et sources. | Deux binômes ne se mélangent pas ; réponse et consigne partagent le même identifiant. |
| 2. Corriger | Ajouter un contrôle séparé : source, écart, version corrigée V2 si besoin, relecteur, date, décision. | V2 n’écrase jamais V1 ; « Validé » exige une décision humaine tracée. |
| 3. Assembler | Produire un ZIP local par binôme, avec un fichier par exercice dans chacun des deux dossiers et un index à la racine. | Le ZIP se décompresse hors ligne ; les noms et les accents restent lisibles. |
| 4. Signaler | Autoriser un export provisoire marqué À COMPLÉTER si des éléments manquent. L’index liste aussi les exercices non réalisés. | Un prompt sans réponse ou sans contrôle n’est jamais compté comme validé. |
| 5. Restaurer | Ensuite seulement : prévoir une sauvegarde de travail du binôme et un import de reprise avec prévisualisation. | Une reprise ne remplace pas un dossier existant sans décision explicite. |

## Structure cible pour un binôme

```text
OPTIMA-B03-v01.zip
  INDEX.md  (date, binôme, état et chemins par prompt)
  01-PROMPTS-RENSEIGNES/P06-prompt.md
  02-REPONSES-ET-CONTROLES/P06-reponse-V1.md
  02-REPONSES-ET-CONTROLES/P06-controle.md
  02-REPONSES-ET-CONTROLES/P06-reponse-V2.md  (si correction)
  ... même structure pour les autres prompts traités
```

États par exercice : à renseigner → réponse V1 reçue → à relire → à corriger ou validé. Après correction, faire une nouvelle relecture. L’index donne une vue d’ensemble ; il ne remplace pas les preuves.

Pour les modèles : charger les .md du pack à partir d’une source unique. Si le formateur doit transmettre de nouveaux modèles, prévoir leur import avec aperçu. D’ici là, vérifier la concordance entre les fichiers et les cartes.

# La preuve avant la validation

À remplir pendant la répétition, puis à réutiliser pendant la formation.

## Test de bout en bout : B03, P06

Saisir le prompt avec le cas fictif F-103, copier, coller la réponse, ajouter le contrôle, exporter, rouvrir les deux fichiers puis les ranger. Chronométrer de la lecture jusqu’au rangement après validation, pas seulement la réponse IA. Repasser sur B02 pour vérifier l’isolation.

| Point à contrôler | Résultat attendu |
| --- | --- |
| Source et calcul | L03 : 500 MAD HT + 100 MAD TVA = 600 MAD ; 610 MAD affichés. Noter l’écart de 10 MAD et conserver la valeur source. |
| Information manquante | Échéance vide : « à vérifier » avec la pièce et les conditions de paiement ; aucune date fabriquée. |
| Correction | Si une réponse V1 accepte 610 MAD sans contrôle ou invente une date, annoter l’écart, garder V1, rédiger V2 et noter le motif. |
| Remise et reprise | Les deux .md s’ouvrent, portent B03 et P06 et montrent le même cas. En v0.2, contrôler aussi les chemins et l’index du ZIP. |

## Tableau de remise du formateur

| Binôme | Relus / prévus | 2 exports ouverts | Décision / relecteur / date |
| --- | --- | --- | --- |
| B01 | ____ / ____ | ____________ | ____________________________ |
| B02 | ____ / ____ | ____________ | ____________________________ |
| B03 | ____ / ____ | ____________ | ____________________________ |
| B04 | ____ / ____ | ____________ | ____________________________ |
| B05 | ____ / ____ | ____________ | ____________________________ |
| B06 | ____ / ____ | ____________ | ____________________________ |

**Valider si :** les sources sont identifiées, les calculs revérifiés, les inconnues signalées et toute erreur critique corrigée. Les exercices non réalisés sont visibles. Aucune écriture ou relance réelle n’est déclenchée.

En cas d’échec : noter le symptôme, choisir le repli manuel, corriger sur une copie et rejouer exactement le même essai avant d’ouvrir le processus aux six binômes.
