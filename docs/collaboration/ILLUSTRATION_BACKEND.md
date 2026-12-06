# File backend des illustrations

Les illustrations reprennent le [standard A2 · Coupe naturaliste détaillée](ILLUSTRATION_STYLE_A2.md).

## Périmètre

Objectif de lancement d’environ **1 000 leçons publiées**. Au 24 novembre 2026, la file suit **948 leçons publiées**, avec **965 schémas éditoriaux** et **848 leçons avec un dessin spécifique validé**.

Une validation visuelle ne certifie pas à nouveau l’ensemble du contenu éditorial. Les dates de vérification des articles ne sont pas mises à jour par ce travail.

## Présence et qualité sont indépendantes

Table PostgreSQL/Prisma `ArticleIllustration`, une ligne unique par article, créée automatiquement à sa publication. Deux suivis coexistent :

| Champ                                                   | Signification                                                                                              |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `visualRefs`                                            | Références des dessins SVG, ateliers ou illustrations importées associés                                   |
| `status`                                                | Qualité du dessin spécifique : `WAITING_FOR_ILLUSTRATION`, `REVIEW_REQUIRED`, `READY`, `NEEDS_IMPROVEMENT` |
| `inlineSchemaCount`                                     | Nombre de blocs `schema` dans le texte                                                                     |
| `inlineStatus`                                          | Même vocabulaire de qualité, pour les schémas éditoriaux uniquement                                        |
| `inlineEvidence`, `inlineReviewedContentHash`           | Preuve de revue et empreinte du texte correspondant                                                        |
| `claimedBy`, `claimedAt`, `claimContentHash`, `version` | Réservation atomique, base de travail et contrôle de concurrence                                           |

L’API, les listes CLI et l’export calculent aussi `hasVisual`, `hasDrawing`, `hasInlineSchema`. **`hasVisual=true` si un schéma éditorial ou un dessin existe.** `WAITING_FOR_ILLUSTRATION` signifie ici « en attente de dessin spécifique » : ce n’est pas synonyme de leçon sans aucun visuel.

Le dernier export recense 948 leçons publiées, toutes avec un dessin spécifique et un schéma éditorial validés. La file d’attente de dessin spécifique est vide. Les [100 dernières planches](../qa/illustrations-catalogue/README.md) ajoutent 297 vues vérifiées à 320 et 1280 px. La [dernière série de refontes](../qa/refonte-finale/README.md) couvre les 200 leçons encore signalées pour amélioration graphique. La [revue des 191 associations existantes](../qa/existing-drawings/README.md) conserve 169 unités visuelles et corrige quatre schémas ; ses décisions sont enregistrées en base et exportées. Le [lot de douze sujets du corps humain](../qa/organs12/README.md) ajoute 36 vues commentées, relues à 1280 et 320 px, sans modifier les dessins précédents. Le [lot de trente sujets scientifiques](../qa/sciences30/README.md) ajoute ensuite 90 vues, avec recette complète aux deux formats et 132 tests isolés réussis. Le [lot de cinquante sujets supplémentaires](../qa/explorations50/README.md) ajoute ensuite 150 vues, avec recette des 50 leçons aux deux formats et 137 tests isolés réussis. Le [lot suivant de cinquante sujets](../qa/horizons50/README.md) ajoute 150 autres vues, avec 300 activations confirmées sur les 50 leçons aux deux formats et 144 tests isolés réussis. Le [lot du 19 novembre](../qa/illustrations-50-2026-11-19/README.md) ajoute 50 dessins en 150 vues, avec 300 activations aux deux formats et 147 tests isolés réussis. Le [lot suivant du 20 novembre](../qa/illustrations-50-suivantes-2026-11-20/README.md) ajoute 50 planches spécifiques et 150 vues testées au toucher et au clavier, en conservant les 395 dessins antérieurs. Le [lot de 65 leçons](../qa/illustrations-65-2026-11-20/README.md) ajoute ensuite 195 vues d’arts, d’automobile, de sciences et de société, avec 390 activations vérifiées dans les deux formats. Le [lot de 100 leçons du 22 novembre](../qa/illustrations-100-2026-11-22/README.md) ajoute 300 vues dans dix domaines, avec 600 activations vérifiées à 320 et 1280 px. Le [lot du 23 novembre](../qa/illustrations-detaillees-2026-11-23/README.md) ajoute des planches détaillées à 100 leçons, avec deux à quatre vues par sujet et 614 activations vérifiées. Le [lot du 24 novembre](../qa/illustrations-detaillees-2026-11-24/README.md) ajoute 298 vues réparties sur 100 leçons, avec 596 activations vérifiées à 320 et 1280 px.

Conserver tout bon visuel existant. Avant un ajout, lire `show`, examiner le schéma présent et ne créer qu’un complément pédagogique utile. Une modification du texte, résumé, titre ou chemin conserve les références mais rouvre les validations ; une réservation fondée sur l’ancien texte ne peut plus être terminée. Les articles redevenus brouillons conservent leur historique et disparaissent des files actives.

## Lire la file sans nouvel audit

Après installation des migrations et du code :

- `GET /api/illustrations?status=ALL&limit=100` : métadonnées des publiés non réservés, avec les trois indicateurs de présence et les deux statuts.
- `GET /api/illustrations` : attente de dessin spécifique ; lire les indicateurs avant d’agir.
- `status=READY`, `status=REVIEW_REQUIRED`, `status=NEEDS_IMPROVEMENT` : filtre sur le dessin spécifique.
- Pagination : transmettre `nextCursor` dans `after`, encodé comme paramètre d’URL. Les compteurs couvrent tous les publiés, y compris les réservés.

L’API est en lecture seule, sans responsables, secrets ou textes de brouillons. La réservation et la validation utilisent la CLI serveur. PostgreSQL est la file active ; les CSV/JSON sont des photographies et un manifeste de reprise, pas une seconde file de réservation.

```sh
# Fournir explicitement ILLUSTRATION_DATABASE_URL à l’environnement choisi.
# Ces commandes ne chargent pas .env.local et n’utilisent pas DATABASE_URL par défaut.
npm run illustrations:work -- summary
npm run illustrations:work -- list --status ALL --limit 1000
npm run illustrations:work -- show --path /categorie/sujet
npm run illustrations:work -- claim --path /categorie/sujet --owner Codex
```

Une seule réservation peut réussir pour une leçon. Elle reste active jusqu’à sa libération explicite ; il n’y a pas d’expiration silencieuse qui permettrait à deux agents de travailler en même temps.

## Terminer ou rouvrir une revue

Après lecture, correction si nécessaire et vraie recette mobile/ordinateur :

```sh
# Valider le schéma éditorial ; ne modifie pas le statut du dessin et garde la réservation.
npm run illustrations:work -- complete-inline --path /categorie/sujet --owner Codex --evidence docs/qa/mon-lot/README.md
# Valider le dessin associé ; termine et libère la réservation.
npm run illustrations:work -- complete --path /categorie/sujet --owner Codex --evidence docs/qa/mon-lot/README.md
# Si seule la revue éditoriale était nécessaire, ou si le travail est interrompu :
npm run illustrations:work -- release --path /categorie/sujet --owner Codex
# Rendu éditorial partagé modifié : rouvrir les associations concernées.
npm run illustrations:work -- review-inline --path /categorie/sujet --note 'Rendu partagé modifié, recette nécessaire.'
# Dessin modifié ou défaut confirmé :
npm run illustrations:work -- review --path /categorie/sujet --defect --note 'Décrire le défaut observé.'
```

`complete-inline` exige un schéma présent, une réservation du même agent, le texte inchangé et une preuve Markdown non vide dans `docs/qa/`. `complete` exige en plus un dessin réellement associé dans le registre ; il enregistre son empreinte et sa date. Une compilation seule n’autorise pas READY.

Un trigger sur Article ne peut pas détecter une modification de code : l’agent qui change un composant partagé doit rouvrir les associations concernées avec `review` ou `review-inline`. Une modification de catégorie invalide aussi les empreintes de chemin.

## Installation et reprise

Appliquer les migrations du dépôt sur **l’environnement explicitement choisi**, avant de mettre l’API en service. Les ajouts de cette livraison sont :

- `20261111120000_illustration_workflow` : file, réservations et invalidation des dessins ;
- `20261112010000_inline_visual_presence` : compteur et validation des schémas du texte ;
- `20261112020000_inline_category_review` : invalidation des schémas lors d’un changement de chemin de catégorie.

```sh
# DATABASE_URL et DIRECT_URL doivent explicitement viser la base choisie pour Prisma.
npx prisma migrate deploy
# ILLUSTRATION_DATABASE_URL doit viser la même base pour la file.
npm run illustrations:work -- bootstrap
npm run illustrations:work -- summary
```

La migration renseigne la présence des schémas pour les articles déjà suivis ; le trigger gère ensuite publications et modifications. `bootstrap` reprend les associations du petit manifeste versionné `src/lib/illustration-workflow/baseline.json`, avec les hashes de texte et de moteur. Il ne relit pas le corpus et ne remplace pas une réservation ou une décision ultérieure. Un texte ou un moteur différent reste à vérifier. Les lignes déjà traitées ne sont pas forcées à READY par un nouvel import.

L’import habituel appelle aussi `bootstrap`, mais **aucun seed n’est nécessaire pour installer le suivi**. Un seed importe les contenus dans la base cible : ne pas le confondre avec une simple lecture de la file. `.env.local` du dépôt peut viser la production.

Les migrations et recettes de la livraison initiale ont été exécutées sur PostgreSQL local jetable. Commit et push transportent le code et le manifeste ; ils ne prouvent pas qu’une migration a été appliquée en production. L’activation ultérieure est documentée ci-dessous.

### Synchroniser les contenus publiés

La correction de l’activation en production est suivie dans [ce rapport](../qa/production-activation/README.md). Pour les imports partiels, utiliser une connexion `CONTENT_DATABASE_URL` explicite : cette commande ne lit aucun fichier `.env` et ne supprime ni article, ni catégorie, ni étiquette.

```sh
npm run content:sync-published          # plan sans écriture
npm run content:sync-published -- --apply
npm run illustrations:work -- bootstrap
npm run content:verify-published        # contrôle en lecture seule du corpus et du suivi
```

Seules les publications déjà décidées dans les fichiers du corpus sont importées. Les brouillons hors sélection restent intacts, et les anciens textes remplacés sont archivés dans `Revision`. Si des publiés de la base sont absents de la sélection, l’import refuse d’écrire. Après une décision éditoriale de retrait, `--archive-retired` permet de conserver en brouillons les anciennes publications absentes du **corpus complet**, sans effacer leur contenu. Cette option refuse les divergences de statut d’un article encore présent dans les fichiers.

Avant une première activation sur une base sans `ArticleIllustration`, synchroniser les contenus, appliquer les migrations, puis reprendre le manifeste. Ainsi les empreintes des contenus validés correspondent dès l’initialisation. Sur une base déjà équipée, les triggers rouvrent normalement les validations des leçons modifiées ; `bootstrap` ne remplace aucune décision ultérieure. Toujours vérifier l’essai sur une branche de la base avant la production.

## Sauvegarder les décisions

```sh
npm run illustrations:work -- export
```

L’export ne valide rien à la place d’une recette et n’écrit pas en base. Il vérifie références, hashes et existence des preuves pour les lignes READY, puis enregistre le manifeste et les listes `ILLUSTRATION_STATUS`, `VISUAL_INVENTORY`, `VISUAL_BACKLOG`. Les décisions sur schémas éditoriaux sont conservées dans `inlineReviews` du manifeste. Ne pas laisser les seules preuves dans une base temporaire.

## Contrôles isolés

- `npx vitest run --config vitest.lesson-visuals.config.ts` : règles, rendu, mécanismes et corpus, sans base.
- `npx vitest run --config vitest.illustration-workflow.config.ts`, avec URL explicite vers `anakalypto_preview` sur `127.0.0.1` : protections SQL, réservations, invalidation, publication, pagination et reprise. Seules les fixtures aléatoires de ces tests sont supprimées.
- Ne pas lancer la suite globale pour cette mission : sa préparation réinitialise une base.

Les preuves de ce lot sont [la revue des 965 schémas](../qa/inline-schemas/README.md) et [les 50 nouveaux dessins](../qa/lesson-visuals-batch50/README.md).
