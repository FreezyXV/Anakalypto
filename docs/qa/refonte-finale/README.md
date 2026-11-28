# Refonte des 200 leçons de la dernière série

Le lot couvre 190 leçons avec des états à feuilleter et 10 ateliers interactifs. Il contient 188 planches vectorielles distinctes. Deux d’entre elles, le neurone et les alvéoles, servent chacune à deux leçons. Les planches et les ateliers suivent la référence « Après », avec des matières, des coupes et des repères qui aident à reconnaître ce qu’on observe.

La nutrition distingue l’étiquette de la quantité réellement consommée. La dialyse montre deux circulations en sens inverse et sépare le passage des solutés du retrait d’eau. Dans l’atelier du pilote automatique, le tracé distingue les mesures qui continuent et la commande automatique des gouvernes. La coupe du cyclone place la descente de l’air dans l’œil.

## Recette

- 380 pages et 1 136 activations pour les planches. Vérification au toucher à 320 px, puis au clic et avec Entrée à 1 280 px. Le texte dans le dessin s’affiche à partir de 12,6 px à la largeur la plus étroite. [Mesures](mesures.json) · [Captures indexées](index-captures.json)
- 20 pages et 76 activations pour les dix ateliers. Vérification des commandes, variantes, légendes, état mémorisé, clavier et mode de réduction des animations. Le texte dans le dessin s’affiche à partir de 12,27 px à 320 px. [Mesures des ateliers](ateliers-mesures.json) · [Captures indexées](index-ateliers.json)
- La recette Chromium contrôle le débordement, le chevauchement et le cadrage des textes, les identifiants et renvois SVG, ainsi que les erreurs de console. Des planches ont aussi été relues à l’œil.
- La comparaison des sorties SVG confirme 562 états modifiés et 1 873 états à l’identique dans le registre. Pour les ateliers, 38 états échantillonnés changent et les 39 autres restent identiques. [Registre](preservation.json) · [Ateliers](ateliers-preservation.json)

[Inventaire des décisions par référence de leçon](../refonte-visuelle-apres/inventaire.csv)
