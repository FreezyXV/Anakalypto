# Atlas illustré · premières planches

[Les quatre leçons publiées](lecons.json) associent neuf vues et un atelier à douze fichiers WebP. Les neuf vues décomposent un sujet en trois observations. Chaque leçon conserve son chemin et sa référence dans la file. Les deux roues réutilisent les mêmes rendus dans le parcours Découvrir, sur la couverture et dans la comparaison.

## Relecture des images

- **Dent** — La coupe montre l’émail de la couronne, la dentine et la pulpe. Le médaillon montre le sens de la perte et du retour de minéraux à la surface. Les flèches et les grains sont symboliques. [NIDCR, échanges à la surface de la dent](https://www.nidcr.nih.gov/health-info/tooth-decay/more-info/tooth-decay-process)
- **Alimentation** — Trois détails renvoient à des familles végétales différentes. Le poisson et l’huile d’olive apparaissent dans la deuxième vue. Salade et soupe donnent deux possibilités de repas.
- **Pollinisation** — Les grains jaunes suivent les poils de l’insecte jusqu’au stigmate. Les pépins apparaissent après fécondation. La pomme et la fleur illustrent les étapes à des échelles différentes.
- **Engrenages** — Deux roues vues de face ont 12 et 18 dents. La petite roue tourne dans le sens horaire. La grande parcourt deux tiers de son angle dans le sens inverse. Les repères tournent avec les pièces. Le curseur reste disponible pendant la lecture. [Modèle Blender](../../../scripts/atlas/gears.py)

Les illustrations naturalistes et le grossissement de l’émail sont des images de synthèse à visée pédagogique. Les deux roues sont des rendus orthographiques de modèles créés dans Blender. Pour reconstruire les roues depuis la racine du dépôt, exécuter `blender --background --factory-startup --python scripts/atlas/gears.py` puis `node scripts/atlas/export-gears.mjs`.

## Contrôles dans les leçons

J’ai parcouru les pages sur la base de test en lecture seule avec Chromium aux largeurs de 320 et 1 280 px. Les 28 captures montrent les neuf vues et cinq positions des engrenages dans chaque format. Les mesures indiquent la largeur du dessin, les libellés, les fichiers décodés et les angles. Les légendes restent dans le cadre. Les vues de la dent et de la pollinisation respectent la préférence de réduction des animations. [Mobile](320.jpg) · [Ordinateur](1280.jpg) · [Mesures](mesures.json)

L’atelier a été contrôlé au clavier, en pause puis à la reprise jusqu’à la fin du tour. Les positions d’entrée de 0°, 90°, 180°, 270° et 360° correspondent aux angles de sortie de 0°, −60°, −120°, −180° et −240°. Un contrôle supplémentaire sur 51 positions vérifie le changement d’angle. La manipulation du curseur reprend la main et la référence mémorisée reste fixe. [Empreintes des rendus](rendus.json)
