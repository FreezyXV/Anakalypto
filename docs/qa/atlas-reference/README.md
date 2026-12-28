# Référence Atlas · aviation et engrenages

La première planche aéronautique choisie par le propriétaire fixe le niveau de finition à appliquer à chaque vue. La [liste des leçons](lecons.json) associe aux quatre sujets leurs références permanentes. Le propriétaire a choisi la direction artistique. Les nouvelles vues ont fait l’objet d’une recette interne.

![Neuf vues aéronautiques et trois positions de l’atelier](planches.jpg)

- **Hélicoptère** — Vue latérale, gros plan de la commande de pas et schéma de l’inclinaison du disque. Le plan de rotation en bleu et les vecteurs sont superposés à la vue de référence. Le trait indique une orientation schématique. Blender produit une vue de dessus des deux pales et du moyeu. Cette texture légère tourne autour du mât avant sa projection en vue latérale. La rotation est ralentie à des fins pédagogiques. Le test vérifie un quart de tour à 468,75 ms et l’immobilité avec réduction du mouvement.
- **Givrage** — La même coupe avant et après accumulation montre la rugosité sur le bord d’attaque. Les trajectoires illustrent le décollement de l’air, sans calcul de dynamique des fluides.
- **Traînée** — Trois exemples séparés montrent le frottement sur le fuselage, le sillage derrière un train sorti et les forces sur la voilure. Les rendus des objets sont des illustrations de synthèse.
- **Engrenages** — Rendu Blender des faces métalliques, des flasques, des perçages et des fixations. Les roues de 12 et 18 dents gardent le même module et le même entraxe. L’animation est calculée à partir des angles du modèle.

[Compléments mobiles et positions intermédiaires](complements.jpg) · [Mesures des 28 vues dans Chromium](mesures.json) sur le serveur local en lecture seule. Les trois leçons ont été parcourues dans chaque état, à 320 et 1 280 px. L’atelier a été contrôlé aux positions 0, 25, 50, 75 et 100 %, avec lecture automatique, pause et reprise. Les légendes tiennent dans la vue, les fichiers se chargent et la réduction du mouvement est respectée. Les tests de régression contrôlent les [empreintes des trois mécanismes](rendus.json). Pour l’atelier, les fichiers de texture sont suivis séparément du SVG.

Le statut READY de la file décrit la présence et la recette des rendus. La revue graphique de l’ensemble du catalogue selon la référence ci-dessus fait l’objet d’un suivi distinct. Les autres vues restent à examiner, même si elles ont une ancienne preuve de recette.
