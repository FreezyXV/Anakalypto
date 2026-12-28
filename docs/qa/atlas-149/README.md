# Atlas · 149 vues de 50 leçons publiées

[Références, chemins et ordre de lecture](lecons.json) · [Mesures](mesures.json) · [Empreintes des rendus](rendus.json) · [Contrôle du piston](cinematique.json)

Les 34 leçons aéronautiques ont 102 vues, dont trois pour le pilote automatique. Les 16 suivantes ont 47 vues. La balance hydrique comporte deux états. Le lot rassemble 46 schémas de base, trois variantes de leçon et un atelier. Les références du lot sont disjointes des quatre reprises de référence.

## Relecture des planches

Chaque ligne correspond à une leçon et se lit de gauche à droite. Les planches rassemblent les captures finales des figures. Les articles et les titres complets figurent dans le manifeste.

| Rangs   | Sujet                                           | 320 px                | 1 280 px               |
| ------- | ----------------------------------------------- | --------------------- | ---------------------- |
| 1 à 10  | Soufflerie, ondes, portance et traînée          | [Tactile](320-1.jpg)  | [Clavier](1280-1.jpg)  |
| 11 à 20 | Conception des avions, enquête, contrôle aérien | [Tactile](320-11.jpg) | [Clavier](1280-11.jpg) |
| 21 à 30 | Pilotage, navigation et motorisation            | [Tactile](320-21.jpg) | [Clavier](1280-21.jpg) |
| 31 à 40 | Propulseurs, agriculture et distribution        | [Tactile](320-31.jpg) | [Clavier](1280-31.jpg) |
| 41 à 50 | Élevage, conservation, eau et digestion         | [Tactile](320-41.jpg) | [Clavier](1280-41.jpg) |

- L’air se lit sur des profils d’aile et des surfaces métalliques détaillées. Les guides colorés indiquent des directions. Les angles, les incidences et les sillages illustrent les situations décrites dans les leçons.
- Les groupes d’instruments reprennent la disposition classique sur deux rangées. Le pilote automatique montre la commande manuelle, la chaîne active et la correction en cas de rafale. Les notions de certification et d’enquête restent illustrées par des objets physiques. Les pièces ne représentent aucun événement précis.
- Les vues de propulsion distinguent le combustible, les composants et les transferts. Les trajectoires dans les moteurs sont schématiques. La découpe de l’aile et les propositions commerciales ne sont pas des plans industriels.
- La rotation des cultures compare deux années et la haie est montrée au bord de la parcelle. Les schémas de circuits de vente et d’émissions décomposent les étapes sans chiffrer leur importance relative.
- Les scènes de conservation montrent notamment un thermomètre, un récipient fermé et la prolifération possible des germes. Les figures de l’eau et du côlon font varier l’échelle. Les coupes, spécimens et vues microscopiques sont des illustrations pédagogiques de synthèse.

## Rendus et animation

Les 149 états référencent 137 ressources WebP différentes, dont 106 ajoutées au dépôt. Le fond blanc, les matières et les détails naturalistes suivent la planche aéronautique de référence. Les textes, repères, forces et courants restent vectoriels. Les SVG utilisent les bibliothèques de composition du projet. Les sujets sont issus de planches de synthèse, du travail 3D et de la banque de spécimens détaillés.

Blender a produit trois cadrans de pression et trois pièces pour le mécanisme du moteur à pistons. Depuis la racine du dépôt, exécuter Blender en arrière-plan sur chaque script puis exporter les pièces transparentes en WebP.

```sh
blender -b --factory-startup --python scripts/atlas/instruments.py
node scripts/atlas/export-instruments.mjs
blender -b --factory-startup --python scripts/atlas/piston.py
node scripts/atlas/export-piston.mjs
```

Le mécanisme utilise un rayon de manivelle de 19 unités, une bielle de longueur 68 et une course de 38. Dans Chromium, neuf positions espacées de 45° sur chacune des deux largeurs ont donné un écart inférieur à 0,001 unité entre axes. La vue immobile est au point mort haut. Le mouvement est ralenti pour la lecture.

## Contrôles sur les pages

La recette a utilisé Chromium et l’application locale reliée à la base d’essai en lecture seule. L’écran de 320 px utilisait les commandes tactiles et le mode de mouvement normal. Le format 1 280 px utilisait le clavier et la réduction des mouvements. Le script a décodé chaque ressource, vérifié l’état choisi, contrôlé la largeur du document et testé les limites de chaque légende. Les captures montrent les états finaux après passage des animations à leur terme.

Les 298 dessins capturés ont été comparés aux listes de ressources et de libellés attendues pour chaque état. Les captures présentant un contenu d’étape antérieur ont été reprises. Les 149 captures sont distinctes à chaque largeur. Aucun dépassement de légende ou défilement horizontal. 128 états présentaient encore du mouvement au moment du contrôle mobile. Les 149 états sont fixes en mode réduit. Le démarrage dépend du chargement. La galerie autonome chargée directement enregistre du mouvement sur 130 vues. Une étude statique, celle du bien-être animal, se prête à l’observation des détails.

Les empreintes des trois cadrages distincts couvrent l’avion de ligne en vol plané, le décrochage et la dilution. Le test d’incidence mesure la rotation du groupe qui porte la coupe rendue de l’aile. Les 149 tests du projet visuel passent. Cette revue concerne les dessins et les manipulations dans Chromium émulé. Elle ne modifie aucun texte d’article ni aucune preuve du schéma éditorial intégré.
