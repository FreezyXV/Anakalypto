import { specimen, motion, transfer, point, line, flow, water, amber, leaf } from "../atlas/Parts";
import { label, layers, moved, oval, stroke } from "../../detail100/plate";
import {
  cold,
  dark,
  fastener,
  gold,
  grounding,
  heat,
  link,
  paint,
  stream,
  surface,
  naturalistPlate,
} from "./plate";

// The same section is used to distinguish energy conversion and bypass ratio.
function engineCutaway(step: number, ratio: boolean) {
  const intake = step === 0;
  const split = ratio && step === 1;
  return (
    <>
      {specimen("reacteur", 45, 40, 258, 151)}
      {intake && (
        <>
          {transfer(6, 110, 52, 110)}
          {point(82, 49, ratio ? "Entrée" : "Soufflante", 90, 85)}
        </>
      )}
      {(!ratio || step > 0) && (
        <>
          {flow("M62 90Q94 68 159 73T295 88", water, 3.8)}
          {flow("M62 130Q105 159 166 152T295 138", water, 3.8)}
        </>
      )}
      {(ratio || step > 0) && flow("M73 109H170", water, 3)}
      {step > 0 && flow("M170 109H304", amber, 3.5)}
      {step === 1 && !ratio && (
        <>
          {point(72, 49, "Compression", 141, 99)}
          {point(280, 49, "Turbine", 237, 102)}
          {point(183, 195, "Combustion", 204, 119)}
        </>
      )}
      {split && (
        <>
          {point(264, 49, "Dérivation", 237, 79)}
          {point(171, 192, "Cœur", 179, 109)}
        </>
      )}
      {step === 2 && (
        <>
          {transfer(292, 87, 343, 87)}
          {transfer(292, 139, 343, 139)}
          {transfer(298, 110, 342, 110, amber)}
          {ratio ? (
            <>
              {point(252, 49, "Flux froid", 251, 82)}
              {point(301, 190, "Flux chaud", 310, 110)}
            </>
          ) : (
            <>
              {transfer(131, 188, 55, 188, leaf)}
              {line(92, 180, "Poussée")}
              {line(317, 68, "Air")}
            </>
          )}
        </>
      )}
    </>
  );
}
const jet = naturalistPlate(
  ["Entrée et dérivation", "Compresseur, chambre, turbine", "Accélération des deux flux"],
  [],
  (s) => engineCutaway(s, false),
);
export const dilutionJet = naturalistPlate(
  ["Air admis par la soufflante", "Deux chemins pour l’air", "Deux flux à la sortie"],
  [],
  (s) => engineCutaway(s, true),
);

function cylinderBlock(id: string, x: number, y: number, scale: number, mirror = false) {
  return moved(
    x,
    y,
    [
      <g key="opposed-cylinder" transform={`scale(${mirror ? -1 : 1} 1)`}>
        {surface(id, "M0-29h63l9 12v36l-11 10H0Z", "iron")}
        {layers(
          Array.from({ length: 9 }, (_, i) => [
            stroke(`M${i * 6 + 5} -28v56`, "#bcc3a9", 1.6),
            stroke(`M${i * 6 + 7} -28v56`, "#435952", 1),
          ]),
        )}
        {surface(id, "M49-24h15l8 7v36l-9 5H49Z", "steel")}
        {stroke("M7 17h42m8-25 7 4v13l-6 6", "#9eb2be", 1.4)}
        {stroke("M5-21h40m-41 4h42m4-8 10-1m-6 47h8", "#708493", 0.95)}
        {oval(61, 1, 3.8, 5.3, paint(id, "soot"), dark)}
        {layers(fastener(61, -13, 2))}
        {layers(fastener(61, 14, 2))}
      </g>,
    ],
    scale,
  );
}

const aeroengine = naturalistPlate(
  ["Cylindres opposés", "Du piston au vilebrequin", "L’hélice entraînée"],
  ["Les cylindres bordent le carter", "La bielle transmet l’effort", "L’hélice accélère l’air"],
  (s, id) => [
    grounding(id, 183, 173, 124),
    ...(s === 0
      ? [
          specimen("moteur", 75, 33, 212, 162),
          point(53, 66, "Cylindre", 123, 93),
          point(300, 173, "Carter", 193, 121),
        ]
      : s === 1
        ? [
            surface(id, "M121 64h116l10 10v75h-21V86h-94v63h-23V79Z", "iron"),
            ...[83, 93, 105, 117, 129, 141].map((y) =>
              stroke(`M111 ${y}h21m96 0h18`, "#b8c2a8", 1.3),
            ),
            surface(id, "M133 77h93v45h-93Z", "ember", 0.85),
            surface(id, "M132 118h96v16h-96Z", "steel"),
            stroke("M135 122h90m-89 4h89", "#435b70", 1.35),
            stroke("M135 116V84h86v32m-84-27h80m-48 31h27m-20 11-8 18", "#a98869", 1.05),
            ...[145, 153, 208, 216].map((x) => oval(x, 129, 1.65, 1.35, "#c0d0da", "#5f7688")),
            <g key="rod" className={motion.pulse}>
              {stroke("M180 129l-17 30", dark, 11)}
            </g>,
            stroke("M180 129l-17 30", paint(id, "steel"), 7.3),
            oval(174, 157, 24, 18, paint(id, "steel"), dark),
            ...fastener(165, 153, 3),
            stream(183, 94, 183, 113, heat),
            link(77, 102, "Piston", "M85 108l48 16", gold),
            link(265, 154, "Bielle", "M245 148l-70-11", gold),
          ]
        : [
            cylinderBlock(id, 161, 111, 0.96),
            cylinderBlock(id, 191, 113, 1),
            surface(id, "M120 85l32 4 8 19 1 39-41 5-17-21V99Z", "iron"),
            oval(131, 115, 27, 24, paint(id, "steel"), dark),
            surface(id, "M92 109h33v13H92Z", "copper"),
            <g key="air-screw" className={motion.rotor}>
              {specimen("helice", 13, 39, 153)}
            </g>,
            link(278, 70, "Moteur", "M252 79l-31 13", gold),
            stream(108, 150, 149, 150),
            stream(104, 171, 150, 171),
          ]),
  ],
);

const turboprop = naturalistPlate(
  ["Du compresseur aux gaz chauds", "Arbre et réducteur", "L’air accéléré par l’hélice"],
  [
    "La combustion fournit de l’énergie",
    "La turbine transmet sa rotation",
    "Le flux de l’hélice va vers l’arrière",
  ],
  (s) => [
    specimen("turbopropulseur", 22, 37, 309, 155),
    s === 0 && [
      flow("M106 111H204", water, 3.2),
      flow("M204 111H330", amber, 3.5),
      point(227, 59, "Combustion", 235, 111),
    ],
    s === 1 && [
      transfer(256, 116, 88, 116, amber),
      point(91, 63, "Réducteur", 89, 98),
      line(181, 180, "Arbre moteur"),
    ],
    s === 2 && [
      transfer(14, 79, 84, 79),
      transfer(14, 153, 84, 153),
      point(264, 70, "Turbine", 270, 108),
      flow("M16 84Q52 94 118 84"),
      flow("M16 159Q66 167 119 159"),
    ],
  ],
);

const magnetos = naturalistPlate(
  ["Deux allumages actifs", "La voie A est indisponible", "La voie B est indisponible"],
  [
    "Deux sources alimentent deux bougies",
    "B continue d’alimenter sa bougie",
    "A continue d’alimenter sa bougie",
  ],
  (s, id) => [
    grounding(id, 180, 167, 133),
    surface(id, "M138 76h85l10 13v60l-10 10h-87l-7-12V89Z", "iron"),
    surface(id, "M141 88h77v57h-77Z", "ember"),
    ...[89, 101, 116, 132, 147].map((y) => stroke(`M130 ${y}h8m84 0h9`, "#c4c6a9", 1.55)),
    <g opacity={s === 1 ? 0.4 : 1} key="a">
      {specimen("magneto", 23, 81, 91, 82)}
    </g>,
    <g opacity={s === 2 ? 0.4 : 1} key="b">
      {specimen("magneto", 251, 81, 91, 82)}
    </g>,
    stroke("M77 98V72q0-9 10-9h72v24", "#e6dcc0", 4.4),
    stroke("M295 98V72q0-9-10-9h-85v24", "#e6dcc0", 4.4),
    stroke(
      "M77 98V72q0-9 10-9h72v24",
      s === 1 ? "#747f74" : cold,
      2.4,
      s === 1 ? "4 3" : undefined,
    ),
    stroke(
      "M295 98V72q0-9-10-9h-85v24",
      s === 2 ? "#747f74" : heat,
      2.4,
      s === 2 ? "4 3" : undefined,
    ),
    ...[159, 200].map((x) => [
      surface(id, `M${x - 4} 77h8v20h-8Z`, "cream", 0.82),
      stroke(`M${x - 4} 84h8m-8 3h8m-8 3h8m-8 3h8`, "#8f7353", 0.84),
      stroke(`M${x - 4} 96h8m-2 0v5`, "#486271", 1.3),
    ]),
    s !== 1 && (
      <g key="spark-a" className={motion.flash}>
        {stroke("M159 98l5 4-8 2 4 5", cold, 2.4)}
      </g>
    ),
    s !== 2 && (
      <g key="spark-b" className={motion.flash}>
        {stroke("M200 98l5 4-8 2 4 5", heat, 2.4)}
      </g>
    ),
    s === 1 && stroke("M85 58l10 10m0-10-10 10", heat, 2.25),
    s === 2 && stroke("M265 58l10 10m0-10-10 10", cold, 2.25),
    label(70, 170, "Magnéto A", cold),
    label(290, 170, "Magnéto B", heat),
  ],
);

const landingbrakes = naturalistPlate(
  ["Freiner les roues", "Déployer les aérofreins", "Détourner le flux"],
  [
    "Les disques dissipent de l’énergie",
    "L’aile porte moins après le toucher",
    "Une partie de l’air est déviée",
  ],
  (s) => [
    specimen(["train", "spoilers", "inverseur"][s]!, 44, 33, 267, 159),
    s === 0 && [
      point(59, 162, "Pneu", 130, 158),
      point(292, 114, "Frein", 196, 142),
      <circle
        key="rotating"
        cx={196}
        cy={142}
        r={20}
        fill="none"
        stroke="#98492c"
        strokeWidth="2.7"
        strokeDasharray="35 6"
        className={motion.rotor}
      />,
    ],
    s === 1 && [
      point(66, 60, "Panneaux", 167, 97),
      flow("M42 126Q81 107 110 64T215 43"),
      transfer(191, 42, 217, 44),
    ],
    s === 2 && [
      transfer(21, 112, 89, 112),
      flow("M186 70L156 43L105 48", amber),
      transfer(153, 43, 104, 48, amber),
      flow("M188 153L159 185L108 182", amber),
      transfer(160, 185, 109, 182, amber),
      point(303, 55, "Grille", 201, 92),
    ],
  ],
);

export const enginePlates = { jet, aeroengine, turboprop, magnetos, landingbrakes };
