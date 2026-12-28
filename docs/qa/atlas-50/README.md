# Atlas · Vol et alimentation

[Liste des 50 leçons publiées](lecons.json) dans l’ordre du catalogue après les quatre planches pilotes. 37 en aéronautique et 13 sur l’agriculture, l’alimentation ou l’eau. Les 49 schémas proposent 146 vues. Les deux positions du pilote automatique portent le total à 148. Les trois variantes partagées (avion de ligne, décrochage et taux de dilution) ont une signature propre dans [les rendus](rendus.json).

## Lecture des dessins

- **1 à 13** — Les traceurs suivent le sens du courant dans la soufflerie. Le profil de l’aile reste reconnaissable pendant le décollement des filets d’air. Le tourbillon persiste avec le winglet. Le cône de Mach se lit sur les positions successives de la source.
- **14 à 24** — Les essais de flexion, les enregistreurs et les transmissions distinguent le matériel de la mesure. L’arrêt du pilote automatique interrompt la commande et laisse visibles les capteurs. Le taux d’accidents conserve les valeurs de la leçon.
- **25 à 37** — Les vues d’attitude font bouger l’horizon par rapport à la référence avion. Les coupes de propulsion distinguent l’air qui contourne le cœur et celui qui traverse la chambre. Les tracés montrent un sens, sans simuler les vitesses réelles. Le réservoir de l’avion amphibie est superposé pour expliquer l’écopage.
- **38 à 50** — Les cultures, la terre et les racines se voient en coupe. Les parcours alimentaires distinguent la vente du transport. Le filet laisse une voie de sortie aux petits poissons. Les vues des dates de consommation distinguent sécurité, qualité et conditions après ouverture.

Les 59 sujets détourés en WebP sont des illustrations de synthèse à usage pédagogique (1 550 052 octets au total). Les traits, les repères et les animations sont en SVG et CSS. Les proportions, les concepts d’avions et les coupes de moteurs sont schématiques.

## Recette dans Chromium

Serveur local sur la base de test en lecture seule. [Mesures des 296 captures](mesures.json) après décodage des images et contrôle des limites des textes. Les lignes suivent l’ordre des [références](lecons.json), de haut en bas puis de gauche à droite. Les planches reprennent le dessin seul dans la leçon.

| Leçons  | Tactile, 320 px      | Clavier, 1 280 px         |
| ------- | -------------------- | ------------------------- |
| 1 à 10  | [Mobile](320-1.jpg)  | [Ordinateur](1280-1.jpg)  |
| 11 à 20 | [Mobile](320-11.jpg) | [Ordinateur](1280-11.jpg) |
| 21 à 30 | [Mobile](320-21.jpg) | [Ordinateur](1280-21.jpg) |
| 31 à 40 | [Mobile](320-31.jpg) | [Ordinateur](1280-31.jpg) |
| 41 à 50 | [Mobile](320-41.jpg) | [Ordinateur](1280-41.jpg) |

Les captures montrent l’état final après avance des animations à leur terme dans Chromium. Sur mobile, 118 vues de 47 leçons ont une animation CSS. Les exigences de certification, les trois architectures d’avion et les postes d’émissions reposent sur la comparaison statique. Avec réduction des mouvements sur ordinateur, aucune animation active. Aucune page ne déborde en largeur et aucun texte ne sort du SVG. Les contrôles portent sur Chromium émulé et les dessins, sans séance utilisateur ni nouvel audit des articles.

Les empreintes des 46 dessins de base, des 3 variantes et de l’atelier sont contrôlées par les tests de régression. Les tests isolés de la suite visuelle passent (149 tests). Les schémas éditoriaux conservent leur validation distincte.
