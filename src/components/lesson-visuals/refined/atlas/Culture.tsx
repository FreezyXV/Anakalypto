import styles from "./Culture.module.css";
import { specimen, line, transfer, motion, trace } from "./Parts";
import type { LessonDiagramSpec } from "@/lib/lesson-visuals/registry";

type View = [string, string] | [string, string, string, string, boolean];
const plates: Record<string, View[]> = {
  detailToothFood: [
    ["email-dent", "Coupe de dent"],
    ["plaque-dent", "Plaque", "email-dent", "Émail exposé", true],
    ["email-dent", "Échanges minéraux"],
  ],
  editionMediterraneanTable: [
    ["graines-seches", "Légumineuses", "salade", "Végétaux", false],
    ["huile", "Huile d’olive", "maquereau", "Poisson", false],
    ["salade", "Premier repas", "soupe", "Autre repas", false],
  ],
  osmotickeeping: [
    ["eau", "Milieu dilué", "germes", "Microbe", false],
    ["germes", "Perte d’eau", "sel-bol", "Milieu salé", false],
    ["sucre-sac", "Sucre", "germes", "Activité réduite", false],
  ],
  freezefood: [
    ["tissu-vert", "Cellules intactes"],
    ["tissu-glace", "Cristaux", "fraise-gelee", "Fruit congelé", false],
    ["tissu-rompu", "Parois lésées", "fraise-molle", "Jus libéré", true],
  ],
  dryingSmoking: [
    ["frais", "Fruit frais"],
    ["frais", "Eau retirée", "abricots-secs", "Fruits séchés", true],
    ["fumoir", "Exposition à la fumée"],
  ],
  editionPreservationModes: [
    ["frigo", "Froid", "germes", "Activité réduite", false],
    ["abricots-secs", "Eau peu disponible"],
    ["laiterie", "Traitement", "lait-bouteille", "Protection", true],
  ],
  fermentedFoods: [
    ["lait-bouteille", "Lait", "bocal-chou", "Chou", false],
    ["levures-bourgeon", "Levures", "mie-ouverte", "Bulles de gaz", true],
    ["yaourt", "Ferments", "miche", "Après cuisson", false],
  ],
  yogurtculture: [
    ["lait-bouteille", "Lait", "bacteries-lait", "Ferments", true],
    ["bacteries-lait", "Acidification"],
    ["lait-gel", "Protéines en réseau"],
  ],
  vinegarair: [
    ["carafe-vin", "Vin"],
    ["carafe-vin", "Air en surface", "flore", "Bactéries", false],
    ["carafe-vin", "Alcool", "vinaigre-mere", "Acide acétique", true],
  ],
  lactojar: [
    ["bocal-chou", "Légumes immergés"],
    ["bacteries-lait", "Acidification", "bocal-chou", "Saumure", true],
    ["bocal-chou", "Milieu acide", "germes", "Frein microbien", false],
  ],
  cassavaSafety: [
    ["racine-manioc", "Racine brute"],
    ["racine-manioc", "Transformation", "manioc-blanc", "Racine préparée", true],
    ["manioc-blanc", "Procédé adapté", "farine-manioc", "Produit transformé", false],
  ],
  emulsionAdditive: [
    ["phases-huile", "Deux phases"],
    ["phases-huile", "Mélange", "mayonnaise", "Dispersion", true],
    ["mayonnaise", "Émulsion stabilisée"],
  ],
  seaweedLayers: [
    ["varech-brun", "Algue marine"],
    ["soleil-detail", "Lumière", "varech-brun", "Photosynthèse", true],
    ["varech-brun", "Algue comestible"],
  ],
  detailIngredientStages: [
    ["grain-coupe", "Grain brut"],
    ["grain-coupe", "Blé", "miche", "Pain", true],
    ["biscuits-cacao", "Produit formulé"],
  ],
  wheatflour: [
    ["grain-coupe", "Enveloppe et germe"],
    ["meule-pierre", "Mouture", "tamis-farine", "Tamisage", true],
    ["farine-ble", "Farine complète", "tamis-farine", "Tamisat clair", false],
  ],
  editionSupplementLabel: [
    ["gelules", "Composition"],
    ["gelules", "Par unité", "gelules", "Dose totale", false],
    ["gelules", "Complément A", "gelules", "Complément B", false],
  ],
  cookingRetention: [
    ["brocoli", "Tissu végétal"],
    ["brocoli", "Aliment", "cuisson-verte", "Eau de cuisson", true],
    ["cuisson-verte", "Chauffage"],
  ],
  sweetnessDose: [
    ["sucres-morceaux", "Sucre", "pastilles-sucre", "Édulcorant", false],
    ["sucre-sac", "Sucre", "pastilles-sucre", "Dose réduite", false],
    ["biscuits-cacao", "Volume et texture"],
  ],
  editionFatGeometry: [
    ["chaine-cis", "Forme cis"],
    ["chaine-trans", "Forme trans"],
    ["chaine-cis", "Même côté", "chaine-trans", "Côtés opposés", false],
  ],
  palmFruit: [
    ["regime-palme", "Régime de fruits"],
    ["drupe-palme", "Pulpe", "huile", "Huile de palme", true],
    ["drupe-palme", "Amande centrale"],
  ],
  edibleInsects: [
    ["vers-farine", "Ténébrion"],
    ["vers-farine", "Élevage", "graines-seches", "Alimentation", false],
    ["vers-farine", "Larves", "poudre-insecte", "Après broyage", true],
  ],
  pulseRoots: [
    ["racines-pois", "Racines"],
    ["racines-pois", "Nodosités", "germes", "Bactéries", false],
    ["racines-pois", "Gousses", "graines-seches", "Graines sèches", false],
  ],
  saltIngredients: [
    ["pain-son", "Pain", "sel-bol", "Sel incorporé", false],
    ["pesee", "100 g", "sel-bol", "1,2 g de sel", false],
    ["pesee", "50 g", "sel-bol", "0,6 g de sel", false],
  ],
  sugarPortion: [
    ["sauce-rouge", "Sauce A", "sauce-noire", "Sauce B", false],
    ["sauce-rouge", "8 g pour 100 g", "sauce-noire", "4 g pour 100 g", false],
    ["sauce-rouge", "20 g · 1,6 g", "sauce-noire", "100 g · 4 g", false],
  ],
  cellCulturedFood: [
    ["cellules-culture", "Prélèvement"],
    ["cellules-culture", "Cellules", "bioreacteur", "Multiplication", true],
    ["bioreacteur", "Culture", "viande-fibres", "Fibres musculaires", true],
  ],
  musicscore: [
    ["violon-bois", "Hauteur"],
    ["metronome", "Durée"],
    ["piano-noir", "Mesure"],
  ],
  fluteair: [
    ["embouchure", "Biseau"],
    ["flute-argent", "Colonne longue"],
    ["flute-argent", "Trou ouvert"],
  ],
  pitchfork: [
    ["fourche-acier", "Vibration"],
    ["diapason-socle", "440 Hz"],
    ["diapason-socle", "Référence", "violon-bois", "Accord", false],
  ],
  twelvepart: [
    ["piano-noir", "Octave"],
    ["piano-noir", "Demi-tons"],
    ["piano-noir", "Quinte"],
  ],
  audiogroove: [
    ["pointe-graveur", "Pointe", "cylindre-son", "Gravure", true],
    ["cylindre-cire", "Cylindre", "sillon-pointe", "Sillon", false],
    ["sillon-pointe", "Relief", "cylindre-son", "Lecture", true],
  ],
  timbre: [
    ["fourche-acier", "Son pur"],
    ["flute-argent", "Deux composantes"],
    ["violon-bois", "Trois composantes"],
  ],
  operaStage: [
    ["soprano", "Voix 1", "baryton", "Voix 2", false],
    ["baryton", "Récitatif", "violoncelle", "Continuo", false],
    ["opera-italien", "Scène", "soprano", "Chant", false],
  ],
  shadowstage: [
    ["lampe-huile", "Source", "pantin", "Silhouette", false],
    ["pantin", "Marionnette", "ecran-toile", "Ombre", false],
    ["marionnette", "Bras articulé"],
  ],
  balletPose: [
    ["opera-italien", "Spectateurs", "ballerine", "Danse", false],
    ["ballerine", "Talons joints"],
    ["arabesque", "Arabesque"],
  ],
  stageChorus: [
    ["theatre-grec", "Gradins", "choeur-grec", "Chœur", false],
    ["acteur-grec", "Acteur", "choeur-grec", "Réponse", false],
    ["acteur-grec", "Acteur", "theatre-grec", "Dialogue", false],
  ],
  leadtype: [
    ["plomb-b", "Lettre inversée"],
    ["plombs", "Composition", "presse-encre", "Impression", true],
    ["lettre-email", "Contour de la lettre"],
  ],
  wayfindingSign: [
    ["escalier", "Escalier réel"],
    ["escalier", "Marches", "panneau-pieton", "Flèche", false],
    ["panneau-pieton", "Flèche et marche"],
  ],
  engraving: [
    ["matrice-arbre", "Relief conservé"],
    ["rouleau-encre", "Encrage", "matrice-arbre", "Relief", true],
    ["presse-encre", "Pression", "arbre-imprime", "Épreuve", true],
  ],
  letterForms: [
    ["plume-oie", "Plume taillée"],
    ["pointe-cuivre", "Gravure"],
    ["lettre-email", "Grille de pixels"],
  ],
  claykiln: [
    ["tour-argile", "Argile humide"],
    ["tour-argile", "Séchage"],
    ["four-terre", "Cuisson"],
  ],
  perspective: [
    ["allee-cypres", "Point de fuite"],
    ["allee-cypres", "Espacements"],
    ["allee-cypres", "Distance apparente"],
  ],
  pigmentbinder: [
    ["bols-pigments", "Pigments en poudre"],
    ["bols-pigments", "Poudre", "molette-bleue", "Broyage", true],
    ["palette-peintre", "Pâte", "couche-toile", "Film de peinture", true],
  ],
  pigmentLayers: [
    ["bols-pigments", "Pigment", "couche-toile", "Support", false],
    ["couche-toile", "Écailles de peinture"],
    ["couche-toile", "Écailles", "labo", "Analyse", false],
  ],
  paintingAuction: [
    ["portrait-cadre", "Portrait fictif", "dossier", "Provenance", false],
    ["portrait-cadre", "Œuvre", "loupe", "Attribution", false],
    ["portrait-cadre", "Tableau", "marteau-vente", "Enchère", false],
  ],
  syncsound: [
    ["film-optique", "Pellicule", "gramophone", "Disque", false],
    ["film-optique", "Image", "gramophone", "Son retardé", false],
    ["film-optique", "Piste optique"],
  ],
  pinholebox: [
    ["chambre-noire", "Rayon supérieur"],
    ["chambre-noire", "Rayon inférieur"],
    ["chambre-noire", "Image inversée"],
  ],
  camera: [
    ["chambre-noire", "Du haut vers le bas"],
    ["chambre-noire", "Du bas vers le haut"],
    ["soufflet-photo", "Appareil", "daguerreotype", "Image fixée", false],
  ],
  earlyCinema: [
    ["cinematographe", "Prise de vues"],
    ["film-optique", "Image par image"],
    ["cinematographe", "Projection", "ecran-toile", "Écran", false],
  ],
};
function Staff({ frame }: { frame: number }) {
  const notes = frame === 0 ? [0, 1, 2] : frame === 1 ? [1, 1, 1] : [1, 1, 1, 1];
  return (
    <g transform="translate(145 80)" stroke="#17293a" strokeWidth="2">
      {[0, 1, 2, 3, 4].map((n) => (
        <path key={n} d={`M0 ${n * 14}h194`} />
      ))}
      <text fontSize="75" x="0" y="46" fontFamily="serif" stroke="none" fill="#17293a">
        𝄞
      </text>
      {notes.map((n, i) => (
        <g
          key={i}
          transform={`translate(${59 + i * (notes.length === 3 ? 52 : 37)} ${56 - 7 * n})`}
        >
          <ellipse
            rx="9"
            ry="6"
            transform="rotate(-24)"
            fill={frame === 1 && i === 0 ? "white" : "#17293a"}
            strokeWidth={3}
          />
          <path d="M8 0V-45" />
        </g>
      ))}
      {frame === 2 && <path d="M194 0v56" />}
    </g>
  );
}
function Wave({ partials, cycles = 3 }: { partials: number; cycles?: number }) {
  const d = Array.from({ length: 225 }, (_, i) => {
    const t = (i / 224) * 2 * Math.PI * cycles;
    const v =
      Math.sin(t) +
      (partials > 1 ? 0.48 * Math.sin(2 * t) : 0) +
      (partials > 2 ? 0.33 * Math.sin(3 * t) : 0);
    return (i === 0 ? "M" : "L") + (136 + i * 0.94) + " " + (89 - 37 * v).toFixed(2);
  }).join(" ");
  return (
    <>
      <path d="M136 89h211" stroke="#90a5b4" />
      {trace(d, "#12698c", 3)}
    </>
  );
}
function OpticalBench({ frame }: { frame: number }) {
  return (
    <>
      {specimen("chambre-noire", 78, 22, 270, 169)}
      {specimen("tour-argile", 3, 65, 63, 86)}
      {frame === 2 && (
        <g transform="rotate(180 263 129)">{specimen("tour-argile", 241, 100, 44, 58)}</g>
      )}
      <g strokeWidth={2.25} strokeLinecap="round" fill="none" className={motion.trace}>
        {frame !== 1 && (
          <path data-pinhole-top="true" d="M38 92L170 125 262 148" stroke="#ae3613" />
        )}
        {frame !== 0 && (
          <path
            data-pinhole-bottom="true"
            d="M38 147L170 125 262 109.66666666666667"
            stroke="#115b7c"
          />
        )}
      </g>
      <circle cx="170" cy="125" r="3.1" fill="#192634" stroke="#fff" />
      {line(56, 198, "Objet")}
      {line(266, 198, "Écran")}
    </>
  );
}
function Pitch({ frame }: { frame: number }) {
  const count = [12, 12, 7][frame]!;
  return (
    <>
      {specimen("piano-noir", 5, 15, 155, 148)}
      {Array.from({ length: 13 }, (_, i) => (
        <g key={i}>
          <rect
            x={169 + i * 14}
            y={140 - i * 7}
            width="12"
            height={10 + i * 7}
            fill={frame === 1 || i === 0 || i === count ? "#a34818" : "#b9c9cf"}
            rx={2}
          />
        </g>
      ))}
      {line(80, 191, ["Octave", "Demi-tons", "Quinte"][frame]!)}
      {line(263, 191, ["× 2", "12 pas égaux", "7 demi-tons"][frame]!)}
    </>
  );
}
function focusArt(key: string, frame: number, source: string) {
  if (key === "musicscore")
    return (
      <>
        {specimen(source, 3, 12, 134, 157)}
        <Staff frame={frame} />
        {line(183, 195, ["Mi · Fa · Sol", "Blanche = 2 noires", "4 pulsations"][frame]!)}
      </>
    );
  if (key === "timbre" || (key === "pitchfork" && frame === 1))
    return (
      <>
        {specimen(source, 3, 10, 124, 151)}
        <Wave partials={key === "timbre" ? frame + 1 : 1} cycles={key === "pitchfork" ? 4 : 3} />
        {line(
          180,
          192,
          key === "pitchfork"
            ? "4 cycles en 9,09 ms"
            : ["Fréquence f", "f + 2f", "f + 2f + 3f"][frame]!,
        )}
      </>
    );
  if (key === "twelvepart") return <Pitch frame={frame} />;
  if (key === "pinholebox" || (key === "camera" && frame < 2))
    return <OpticalBench frame={frame} />;
  if (key === "perspective")
    return (
      <>
        {specimen(source, 56, 4, 248, 166)}
        {trace("M98 161 L179 87 L261 161")}
        {frame === 1 &&
          [92, 99, 110, 128, 154].map((y) => (
            <path
              key={y}
              d={`M${179 - (y - 87)} ${y}h${(y - 87) * 2}`}
              stroke="#fff"
              strokeWidth="2"
            />
          ))}
        {frame === 2 && (
          <>
            {specimen("acteur-grec", 119, 97, 46, 60)}
            {specimen("acteur-grec", 182, 86, 16, 20)}
          </>
        )}
        {line(180, 193, ["Point de fuite", "Intervalles", "Même taille réelle"][frame]!)}
      </>
    );
  return null;
}
export function culturePlate(spec: LessonDiagramSpec, frame: number) {
  const key = spec.id;
  const view = Object.hasOwn(plates, key) ? plates[key]?.[frame] : undefined;
  if (!view) return null;
  const [left, label, right, other, flow] = view;
  const top = ((spec.canvasHeight ?? 210) - 210) / 2;
  const special = focusArt(key, frame, left);
  const waterLoss = key === "osmotickeeping" && frame === 1;
  const measure = key === "editionSupplementLabel" && frame === 1;
  const ferment = key === "yogurtculture" && frame === 1;
  const pulse = key === "pulseRoots" && frame === 1;
  const dry = key === "claykiln" && frame === 1;
  const optical = key === "syncsound" && frame === 2;
  const pivot = key === "pitchfork" && frame === 0;
  const split = key === "fluteair" && frame > 0;
  const shadow = key === "shadowstage";
  const crystal = key === "freezefood" && frame === 1;
  const chain = key === "editionFatGeometry";

  return (
    <g key={key + frame} transform={`translate(0 ${top})`}>
      {special ?? (
        <>
          <g className={pivot ? styles.vibrate : undefined}>
            {specimen(
              left,
              right ? 6 : 23,
              ferment || measure ? 36 : 9,
              right ? 151 : 314,
              ferment || measure ? 117 : 153,
            )}
          </g>
          {right && specimen(right, 203, measure ? 36 : 9, 151, measure ? 109 : 153)}
          {flow && transfer(159, 84, 198, 84)}
          {waterLoss && (
            <>
              {transfer(71, 58, 71, 7)}
              {transfer(114, 91, 178, 91)}
              {transfer(71, 121, 71, 162)}
            </>
          )}
          {measure && (
            <>
              {line(81, 22, "1 gélule")}
              {line(278, 22, "2 gélules")}
              {specimen("gelules", 265, 69, 88, 84)}
            </>
          )}
          {ferment && <g className={motion.rise}>{line(180, 33, "Lactose → acide lactique")}</g>}
          {pulse && (
            <g>
              <circle cx={82} cy={110} r="18" stroke="#975615" strokeWidth="2" fill="none" />
              {transfer(97, 105, 155, 105)}
            </g>
          )}
          {dry && transfer(79, 75, 79, 6)}
          {optical && trace("M188 110H294", "#b23c12", 3)}
          {key === "detailToothFood" && frame === 0 && transfer(34, 28, 138, 41)}
          {key === "detailToothFood" && frame === 2 && (
            <>
              {transfer(40, 50, 140, 50)}
              {transfer(145, 66, 46, 66)}
            </>
          )}
          {key === "dryingSmoking" && frame === 1 && transfer(86, 38, 86, 2)}
          {key === "lactojar" && frame === 0 && transfer(42, 25, 156, 58)}
          {key === "emulsionAdditive" && frame === 0 && (
            <>
              {transfer(38, 20, 155, 62)}
              {transfer(38, 134, 155, 110)}
            </>
          )}
          {key === "cookingRetention" && frame === 2 && (
            <>
              {transfer(154, 133, 154, 50)}
              {transfer(211, 133, 211, 50)}
            </>
          )}
          {key === "cellCulturedFood" && frame === 0 && transfer(90, 6, 169, 86)}
          {key === "leadtype" && frame === 2 && (
            <path d="M142 128L180 36L218 128" stroke="#012d44" strokeDasharray="3 4" fill="none" />
          )}
          {key === "earlyCinema" && frame === 2 && (
            <g className={motion.rise}>{specimen("arbre-imprime", 233, 47, 94, 83)}</g>
          )}

          {crystal && <g className={motion.rise}>{specimen("cristaux", 97, 91, 52, 50)}</g>}

          {chain && frame === 2 && (
            <path d="M70 86H99M264 86H293" stroke="#a7491c" strokeWidth="2" strokeDasharray="3 4" />
          )}
          {split && (
            <g>
              {trace(frame === 1 ? "M112 154L248 17" : "M112 154L185 82", "#16668a", 3)}
              {frame === 2 && transfer(185, 82, 184, 39)}
            </g>
          )}
          {key === "fluteair" && frame === 0 && trace("M36 21Q100 30 133 74T206 109")}
          {key === "vinegarair" && frame === 1 && transfer(82, 6, 82, 52)}
          {key === "palmFruit" && frame === 2 && transfer(42, 92, 181, 81)}
          {key === "syncsound" && frame < 2 && (
            <g>
              <path d="M16 162H340" stroke="#839195" />
              {[80, frame ? 280 : 80].map((x, i) => (
                <circle key={i} cx={x} cy={160 + i * 6} r="5" fill={i ? "#b84613" : "#105c80"} />
              ))}
            </g>
          )}
          {shadow && frame === 1 && (
            <g className={motion.rise}>{specimen("ombre-pantin", 225, 25, 103, 114)}</g>
          )}
          {key === "letterForms" &&
            frame === 2 &&
            Array.from({ length: 11 }, (_, n) => (
              <path
                key={n}
                stroke="#26415b"
                opacity=".6"
                d={`M100 ${12 + 15 * n}h160M${100 + 16 * n} 12v150`}
              />
            ))}
          {key === "earlyCinema" && frame === 1 && (
            <g className={motion.rise}>{specimen("film-optique", 205, 45, 74, 108)}</g>
          )}
          {line(right ? 82 : 180, 193, label)}
          {other && line(278, 193, other)}
        </>
      )}
    </g>
  );
}
