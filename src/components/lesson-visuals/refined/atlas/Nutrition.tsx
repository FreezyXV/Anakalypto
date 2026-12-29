import { specimen, line, transfer, motion } from "./Parts";
import type { LessonDiagramSpec } from "@/lib/lesson-visuals/registry";

type View = [string, string] | [string, string, string, string, boolean];
const plates: Record<string, View[]> = {
  essentialFat: [
    ["huile", "Dans l’huile", "lipide1", "Chaîne simplifiée", true],
    ["maquereau", "Oméga-3", "huile", "Oméga-6", false],
    ["huile", "Huile végétale", "maquereau", "Poisson gras", false],
  ],
  editionLipidRoutes: [
    ["ldl", "LDL", "sang-rouge", "Vers les tissus", true],
    ["hdl", "HDL", "foie-atlas", "Foie", true],
    ["ldl", "Particules LDL", "plaque-fibre", "Dépôt artériel", false],
  ],
  detailGlycemicCurve: [
    ["eau", "Glucose dissous", "glycemie-atlas", "Glycémie", false],
    ["fibres", "Glucides", "pesee", "Même quantité", false],
    ["pomme", "Petite portion", "pomme", "Grande portion", false],
  ],
  essentialamino: [
    ["boite-viande", "Protéines", "digestion-fibre", "Digestion", true],
    ["villosites", "Intestin", "globules", "Circulation", true],
    ["fibres", "Céréales", "lentilles", "Légumineuses", false],
  ],
  macroNutrients: [
    ["epis", "Amidon", "sucre1", "Glucose", true],
    ["huile", "Huile", "lipide1", "Acides gras", true],
    ["cabillaud", "Chair de poisson", "villosite-coupe", "Absorption", true],
  ],
  editionFibreColon: [
    ["fibres", "Prébiotique", "flore", "Microbiote", true],
    ["yaourt", "Ferments", "flore", "Microbes vivants", true],
    ["fibres", "Substrat", "flore", "Organismes", false],
  ],
  detailMineralBinding: [
    ["epis", "Grain entier"],
    ["fibres", "Phytates", "cristaux", "Minéraux", false],
    ["fibres", "Céréales", "frais", "Vitamine C", false],
  ],
  antioxidantEvidence: [
    ["labo", "Essai in vitro"],
    ["frais", "Aliment entier"],
    ["dossier", "Étude clinique"],
  ],
  editionIronCarrier: [
    ["foie-atlas", "Réserve de fer"],
    ["globules", "Hémoglobine"],
    ["foie-atlas", "Stock en baisse", "globules", "Transport préservé", false],
  ],
  carrotVision: [
    ["carottes", "Bêta-carotène"],
    ["retine-atlas", "Fond de l’œil"],
    ["carottes", "Apport", "retine-atlas", "Vision nocturne", false],
  ],
  detailMicroNutrients: [
    ["eau", "Hydrosolubles", "frais", "Vitamine C", false],
    ["huile", "Liposolubles", "carottes", "Provitamine A", false],
    ["yaourt", "Calcium", "globules", "Fer", false],
  ],
  editionHairFollicle: [
    ["derme-atlas", "Follicule pileux"],
    ["derme-atlas", "Tige pilaire"],
  ],
  nutritionDefense: [
    ["salade", "Repas varié"],
    ["leucocyte", "Globule blanc"],
    ["assiette-repas", "Apports réduits", "leucocyte", "Défense", false],
  ],
  detailBoneMatrix: [
    ["femur", "Os en coupe"],
    ["femur", "Trame osseuse", "yaourt", "Source de calcium", false],
    ["yaourt", "Calcium", "villosite-coupe", "Absorption", true],
  ],
  editionSkinBarrier: [
    ["cornee-peau", "Surface cutanée"],
    ["cornee-peau", "Renouvellement"],
    ["soleil-detail", "Rayonnement", "derme-atlas", "Barrière", false],
  ],
  detailRetinaNutrients: [
    ["retine-atlas", "Rétine"],
    ["retine-atlas", "Macula", "frais", "Pigments", false],
  ],
  dietInflammation: [
    ["soupe", "Un repas"],
    ["salade", "Habitudes", "maquereau", "Sur la durée", false],
    ["globules", "Prélèvement", "labo", "Analyse", true],
  ],
  childhoodTable: [
    ["carottes", "Entières", "soupe", "Texture mixée", false],
    ["assiette-repas", "Petite portion", "salade", "Plat partagé", false],
    ["assiette-repas", "Restes"],
  ],
  athleteFuel: [
    ["fibres", "Glucides", "course", "Réserves", true],
    ["course", "Effort", "eau", "Hydratation", false],
    ["yaourt", "Protéines", "fruits", "Glucides", false],
  ],
  dietMentalHealth: [
    ["salade", "Alimentation", "cerveau", "Humeur", false],
    ["assiette-repas", "Groupe A", "soupe", "Groupe B", false],
    ["dossier", "Résultats", "cerveau", "Interprétation", false],
  ],
  pregnancyNutrition: [
    ["salade", "Apports variés"],
    ["frais", "Folates", "lentilles", "Fer", false],
    ["frigo", "Froid", "casserole", "Cuisson", false],
  ],
  editionFoodReactions: [
    ["leucocyte", "Immunité"],
    ["lait-bouteille", "Lactose", "villosites", "Enzyme digestive", true],
    ["leucocyte", "Allergie", "colon", "Malabsorption", false],
  ],
  editionGlutenVillous: [
    ["villosites", "Villosités"],
    ["atrophie", "Relief réduit"],
  ],
  fastingWindow: [
    ["assiette-repas", "Premier repas", "soupe", "Dernier repas", true],
    ["salade", "À midi", "salade", "À 16 h", false],
    ["soupe", "Un bol", "soupe", "Deux portions", false],
  ],
  lactase: [
    ["lait-bouteille", "Lait", "sucre2", "Lactose", true],
    ["sucre2", "Lactose", "sucre1", "Deux sucres", true],
    ["sucre2", "Lactose", "flore", "Fermentation", true],
  ],
  sleepAndMeals: [
    ["soleil-detail", "Lumière", "cerveau", "Horloge interne", false],
    ["tasse-cafe", "Caféine", "cerveau", "Vigilance", true],
    ["soupe", "Repas", "cerveau", "Sommeil", false],
  ],
  ageingNutrition: [
    ["cabillaud", "Protéines"],
    ["assiette-repas", "Petite portion"],
    ["course", "Activité", "salade", "Alimentation", false],
  ],
  fodmapReintroduction: [
    ["fibres", "Glucides", "flore", "Fermentation", true],
    ["pomme", "Un aliment", "colon", "Tolérance", true],
    ["legumes", "Choix adapté"],
  ],
  editionPlantTable: [
    ["lentilles", "Végétal", "yaourt", "Produit laitier", false],
    ["fibres", "Graines", "salade", "Légumineuses", false],
    ["cabillaud", "Source de B12", "legumes", "Végétaux bruts", false],
  ],
  editionMorningMeal: [
    ["fruits", "Fruit", "yaourt", "Produit laitier", false],
    ["salade", "Déjeuner", "soupe", "Dîner", false],
  ],
  nutritionlabel: [
    ["yaourt", "10 g / 100 g", "yaourt", "6 g / 100 g", false],
    ["yaourt", "10 g de sucres", "yaourt", "6 g de sucres", false],
    ["pesee", "30 g de produit", "sucre1", "3 g de sucres", false],
  ],
  detailScoreLabel: [
    ["yaourt", "Produit A", "yaourt", "Produit B", false],
    ["yaourt", "Score synthétique"],
    ["ouvert", "Ingrédients", "frais", "Fruit", false],
  ],
  weeklyFoodGuide: [
    ["legumes", "Légumes", "maquereau", "Poisson", false],
    ["maquereau", "Sur la semaine", "fibres", "Céréales", false],
    ["pain-blanc", "Pain", "pain-son", "Pain complet", true],
  ],
  coldContinuity: [
    ["camion", "Transport", "frigo", "Réfrigération", true],
    ["boite-viande", "Hors du froid", "germes", "Multiplication", true],
    ["frigo", "Retour au froid", "germes", "Survivants", false],
  ],
  editionFoodHazards: [
    ["germes", "Agent biologique"],
    ["chimique", "Substance chimique"],
    ["ouvert", "Aliment", "eclats-verre", "Corps étranger", false],
  ],
  editionKitchenSurfaces: [
    ["cru-planche", "Viande crue", "germes", "Contamination", true],
    ["cru-planche", "Zone crue", "salade", "Zone propre", false],
    ["evier", "Nettoyage"],
  ],
  foodborneExposure: [
    ["salade", "Aliment", "germes", "Microbes", false],
    ["soupe", "Plat partagé", "assiette-repas", "Portion", true],
    ["dossier", "Enquête", "salade", "Aliment commun", false],
  ],
  canningSafety: [
    ["bocal-legumes", "Contenant étanche"],
    ["bocal-legumes", "Milieu sans air"],
    ["bocal-legumes", "Aspect normal", "germes", "Risque invisible", false],
  ],
  foragedLookalikes: [
    ["ail-sauvage", "Ail des ours", "colchique", "Colchique", false],
    ["ail-sauvage", "Récolte", "colchique", "Intrus toxique", false],
    ["loupe", "Indices", "ail-sauvage", "Plante entière", false],
  ],
  editionFishTrophic: [
    ["juvenile", "Proie", "maquereau", "Prédateur", true],
    ["maquereau", "Accumulation"],
    ["cabillaud", "Cabillaud", "maquereau", "Maquereau", false],
  ],
  grainMycotoxins: [
    ["epis", "Grains", "moisi", "Moisissures", false],
    ["moisi", "Champignons", "labo", "Mycotoxines", false],
    ["epis", "Échantillon", "labo", "Contrôle", true],
  ],
  foodContact: [
    ["boite-viande", "Contact direct"],
    ["sang-rouge", "Circulation"],
    ["conserve", "Emballage", "eau", "Eau", false],
  ],
  editionPesticideResidue: [
    ["plant-tomate", "Culture", "cagette", "Prélèvement", true],
    ["cagette", "Échantillon", "labo", "Analyse", true],
    ["labo", "Résidu mesuré", "dossier", "Limite applicable", false],
  ],
  crossboard: [
    ["cru-planche", "Poulet cru", "germes", "Surface", true],
    ["cru-planche", "Planche souillée", "salade", "Contamination", true],
    ["cru-planche", "Zone du cru", "salade", "Zone du propre", false],
  ],
  sealedPreserve: [
    ["boite-ouverte", "Récipient"],
    ["centrale-lait", "Traitement industriel"],
    ["conserve", "Fermeture étanche"],
  ],
  honeywater: [
    ["fleur", "Nectar", "osmie", "Abeille", false],
    ["miel-rayon", "Sucres concentrés"],
    ["eau", "Humidité", "miel-pot", "Miel ouvert", true],
  ],
  barrierpack: [
    ["boite-viande", "Barrière fermée"],
    ["saumon-vide", "Air extrait"],
    ["saumon-vide", "Sous vide", "germes", "Risque persistant", false],
  ],
  saltWaterActivity: [
    ["cabillaud", "Eau disponible"],
    ["cristaux", "Sel", "cabillaud", "Eau moins libre", true],
    ["germes", "Sensibilité variable", "cristaux", "Sel", false],
  ],
  cellarRoots: [
    ["sol-racinaire", "Sol", "carottes", "Réserve", false],
    ["cagette", "Aération"],
    ["carottes", "État des racines"],
  ],
  pasteurheat: [
    ["lait-bouteille", "Lait cru", "germes", "Microbes", false],
    ["centrale-lait", "Chauffage", "germes", "Spores possibles", false],
    ["laiterie", "Traitement", "lait-bouteille", "Conditionnement", true],
  ],
};

export function nutritionPlate(spec: LessonDiagramSpec, frame: number) {
  const view = Object.hasOwn(plates, spec.id) ? plates[spec.id]?.[frame] : undefined;
  if (!view) return null;
  const [left, label, right, other, flow] = view;
  const h = spec.canvasHeight ?? 210;
  const top = (h - 210) / 2;
  const single = !right;
  const split = spec.id === "lactase" && frame === 1;
  const small = spec.id === "detailGlycemicCurve" && frame === 2;
  const double = spec.id === "fastingWindow" && frame === 2;

  const clock = spec.id === "fastingWindow" && frame === 1;

  const pointer =
    spec.id === "editionHairFollicle"
      ? [
          [155, 114],
          [177, 29],
        ][frame]
      : spec.id === "detailRetinaNutrients"
        ? [
            [230, 46],
            [136, 77],
          ][frame]
        : undefined;
  const timeline = spec.id === "editionSkinBarrier" && frame === 1;
  const graph = spec.id === "detailGlycemicCurve" && frame < 2;
  const axis = spec.id === "detailScoreLabel" && frame === 1;
  const warning = spec.id === "crossboard" && frame === 1;
  const baseY = graph ? 56 : clock ? 40 : 8;
  const size = graph ? 98 : clock ? 120 : split || double ? 108 : 156;
  const y = small ? 56 : baseY;
  const inset = small ? 98 : size;
  return (
    <g key={spec.id + frame} transform={`translate(0 ${top})`}>
      {specimen(left, single ? 32 : 84 - inset / 2, y, single ? 296 : inset, single ? 158 : inset)}
      {right && specimen(right, split || double ? 199 : 276 - size / 2, baseY, size, size)}
      {flow && transfer(161, 90, 197, 90)}
      {split && <g className={motion.rise}>{specimen("sucre1", 279, 75, 72, 72)}</g>}
      {double && specimen("soupe", 255, 80, 97, 85)}
      {pointer && (
        <g className={motion.trace}>
          <path d={`M18 146 L${pointer[0]} ${pointer[1]}`} stroke="white" strokeWidth="4" />
          <path d={`M18 146 L${pointer[0]} ${pointer[1]}`} stroke="#185a76" strokeWidth="2" />
          <circle cx={pointer[0]} cy={pointer[1]} r="4" fill="#185a76" stroke="white" />
        </g>
      )}
      {warning && specimen("germes", 106, 78, 57, 51)}
      {graph && (
        <g fill="none" strokeLinecap="round">
          <path d="M24 7V52H337" stroke="#718594" strokeWidth="1.5" />
          <path
            d="M25 47 C65 47 64 10 101 10 S164 47 324 47"
            stroke="#925023"
            strokeWidth="3"
            className={motion.trace}
          />
          {frame === 1 && (
            <path
              d="M25 47 C99 47 90 23 140 23 S234 47 324 47"
              stroke="#116e9b"
              strokeWidth="3"
              className={motion.trace}
            />
          )}
        </g>
      )}
      {clock &&
        [84, 276].map((x, i) => (
          <g key={x} transform={`translate(${x} 23)`}>
            <circle r="19" fill="white" stroke="#33485c" strokeWidth="2" />
            <path
              d={i ? "M0 -15V0L12 8" : "M0 -15V0"}
              fill="none"
              stroke="#1b617b"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        ))}
      {timeline &&
        [130, 180, 230].map((x) => (
          <g key={x} className={motion.rise}>
            {transfer(x, 120, x, 40)}
          </g>
        ))}
      {axis && (
        <g transform="translate(100 108)">
          {["A", "B", "C", "D", "E"].map((letter, i) => (
            <g key={letter} transform={`translate(${i * 32} 0)`}>
              <rect
                width="32"
                height="32"
                fill={["#126843", "#51821b", "#f9d338", "#df7620", "#a92021"][i]}
              />
              <text
                x="16"
                y="23"
                textAnchor="middle"
                fontSize="19"
                fontWeight="bold"
                fill={i === 2 || i === 3 ? "#171717" : "white"}
              >
                {letter}
              </text>
            </g>
          ))}
        </g>
      )}
      {line(single ? 180 : 84, 193, label)}
      {other && line(276, 193, other)}
    </g>
  );
}
