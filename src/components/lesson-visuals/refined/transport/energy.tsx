import { specimen, motion, transfer, point, line, flow } from "../atlas/Parts";
import { block, fillPath, label, moved, oval, stroke } from "../../detail100/plate";

import {
  cold,
  dark,
  fastener,
  forest,
  gold,
  heat,
  link,
  paint,
  rotor,
  stream,
  surface,
  naturalistPlate,
} from "./plate";

function vessel(id: string, x: number, y: number, cutaway: boolean) {
  return moved(x, y, [
    surface(id, "M-43-22h77q20 1 20 24t-20 23h-77q-17-2-17-23t17-24Z", "steel", 1.5),
    oval(32, 2, 20, 23, paint(id, "iron"), dark),
    oval(32, 2, 15, 18, paint(id, "steel"), dark),
    oval(32, 2, 10, 12, paint(id, "glass"), dark),
    stroke("M-51-13h72m-69 29h65", "#e7f2f6", 1.3),
    stroke("M-49-16q-13 14-1 31m64-34v38m-35-36v34", "#7294aa", 1.15),
    oval(32, 2, 18, 21, "none", "#c5d9e3", 0.95),
    oval(32, 2, 12.5, 15, "none", "#668da2", 1.0),
    ...[-45, -25, -10, 11].flatMap((x) => fastener(x, 21, 1.35)),
    surface(id, "M-35-23h6v47h-6Zm40 0h6v47H5Z", "iron", 0.7),
    surface(id, "M-47 21h7v10h-7Zm62 0h7v10h-7Z", "copper", 0.85),
    cutaway && [
      surface(id, "M-28-15h34l-7 32h-34Z", "cream"),
      surface(id, "M-32 4h35l-4 13h-34Z", "glass", 0.65),
      stroke("M-25-13l-6 28m32-28-6 28", "#ad8958", 1.4),
    ],
  ]);
}

function electricDrive(id: string, x: number, y: number) {
  return moved(x, y, [
    surface(id, "M-43-25h76l13 11v29L33 27h-76Z", "iron", 1.3),
    surface(id, "M-40-18h55v37h-55Z", "steel"),
    ...[-36, -30, -24, -18, -12, -6, 0, 6].map((x) =>
      stroke(`M${x} -15v30`, x % 4 === 0 ? "#e4d7b7" : dark, 1.25),
    ),
    oval(30, 0, 14, 24, paint(id, "steel"), dark),
    oval(32, 0, 7, 13, paint(id, "iron"), dark),
    surface(id, "M32-3h39v6H32Z", "copper"),
    <g key="drive-blade" className={motion.rotorSide}>
      {surface(id, "M66-4Q57-41 64-47q11 13 10 43l-1 7q9 31 1 43-12-10-11-43Z", "steel")}
    </g>,
    oval(69, 0, 6, 5, paint(id, "copper"), dark),
    stroke("M-41-22h71m-66 44h54m15-37q9 15 0 32m-19-34v34", "#9eafbc", 1.1),
    stroke("M-34-10h42m-42 20h42m28-8h24", "#c9a674", 1.6),
    ...fastener(-36, -13),
    ...fastener(-36, 13),
  ]);
}

const hydrogenair = naturalistPlate(
  ["Isoler le réservoir", "Brûler l’hydrogène", "Alimenter une pile"],
  [
    "Le réservoir conserve un liquide très froid",
    "La combustion peut former des NOₓ",
    "La pile fournit aussi eau et chaleur",
  ],
  (s, id) =>
    s === 0
      ? [
          surface(
            id,
            "M34 140q-4-39 66-48l145-10 33-27h20l-7 53 24 21-4 12-29 6H69q-24 0-35-7Z",
            "steel",
            1.25,
          ),
          surface(id, "M77 106h159l21-9 12 33H81Z", "cream"),
          ...[91, 106, 121, 136, 151, 166, 181].map((x) =>
            oval(x, 116, 3.2, 2.85, "#5b7876", "#868c72"),
          ),
          moved(228, 115, [vessel(id, 0, 0, true)], 0.69),
          link(240, 66, "Isolation", "M224 73l11 30", cold),
          link(112, 165, "Cabine", "M112 154l24-27", gold),
        ]
      : [
          specimen("reservoir", 12, 49, 112, 107),
          transfer(119, 105, 163, 105, cold),
          label(72, 152, "H₂ liquide", cold),
          s === 1
            ? [
                surface(id, "M164 77l21-11h66l39 25v32l-39 24h-66l-21-9Z", "steel", 1.3),
                ...[187, 195, 203, 211].map((x, i) =>
                  oval(x, 105, 4, 19 - i * 1.6, paint(id, "iron"), dark),
                ),
                fillPath("M217 91h28l19 11-18 17h-29Z", "#ab6c44", dark, 1),
                fillPath("M224 108q4-14 15-11-1 7 11 8-7 3-7 8Z", "#edbc66", heat, 0.8),
                ...[267, 273].map((x) => oval(x, 105, 3, 14, paint(id, "copper"), dark)),
                transfer(291, 105, 329, 105, heat),
                stream(174, 60, 191, 83, cold),
                label(163, 56, "Air", cold),
                link(216, 167, "Turbine", "M229 155l41-32", heat),
                label(305, 68, "Gaz", heat),
              ]
            : [
                surface(id, "M164 77l10-8h35l12 9v49l-12 8h-45Z", "glass", 1.3),
                ...[169, 176, 183, 190, 197, 204, 211].map((x) =>
                  stroke(`M${x} 80v44`, "#e7e5cd", 1.55),
                ),
                label(191, 157, "Pile", cold),
                transfer(191, 58, 191, 76, cold),
                label(207, 54, "O₂", cold),
                transfer(221, 105, 244, 105, forest),
                <g key="drive">{electricDrive(id, 276, 112)}</g>,
                label(278, 169, "Moteur", forest),
              ],
        ],
);

function battery(id: string, x: number, y: number, charge: number, scale = 1) {
  return moved(
    x,
    y,
    [
      surface(id, "M-56-25l14-10h85l14 10v53l-13 9h-100Z", "iron", 1.1),
      surface(id, "M-57-25h113v53H-57Z", "glass", 1.3),
      block(-49, -18, 98, 37, paint(id, "soot"), dark, 2),
      ...[-43, -27, -11, 5, 21, 37].map((x, i) => [
        surface(id, `M${x} -12h11v24h-11Z`, i < charge ? "glass" : "iron", 0.75),
        stroke(`M${x + 2} -11v21m3-22v-3`, "#e7f2f4", 1),
        stroke(
          `M${x + 4} -7h4m-4 3h4m-4 4h4m-4 4h4m-4 4h4`,
          i < charge ? "#568382" : "#566c7b",
          0.85,
        ),
      ]),
      ...fastener(-51, -20, 1.8),
      ...fastener(51, 22, 1.8),
      surface(id, "M55-8h11v13H55Z", "copper", 1),
      stroke("M-48-20h94m-95 43h93m14-27h5m-5 5h5", "#b8cbd7", 1.25),
    ],
    scale,
  );
}

const electricair = naturalistPlate(
  ["De la batterie à l’hélice", "Décharger la batterie", "Une architecture hybride"],
  [
    "Le moteur électrique fait tourner l’hélice",
    "La masse reste pratiquement la même",
    "Le générateur alimente aussi le moteur",
  ],
  (s, id) =>
    s === 0
      ? [
          specimen("batterie", 21, 48, 129, 117),
          transfer(152, 107, 213, 107, forest),
          specimen("electrique", 207, 44, 138, 117),
          label(87, 165, "Batterie", cold),
          label(260, 169, "Moteur", forest),
        ]
      : s === 1
        ? [
            battery(id, 93, 105, 6, 1),
            battery(id, 260, 105, 1, 1),
            flow("M123 155h110", dark, 1.3),
            label(93, 165, "Chargée", cold),
            label(266, 165, "Déchargée", dark),
          ]
        : [
            battery(id, 76, 83, 4, 0.63),
            moved(75, 144, [
              surface(id, "M-36-17 19-17l17 11v18l-16 11h-53Z", "steel"),
              rotor(id, -12, 4, 17, "copper"),
              oval(25, 4, 9, 16, paint(id, "iron"), dark),
              stroke("M-28-10h41m-29 28h31", "#d7cba7", 1.3),
            ]),
            transfer(120, 83, 173, 110, forest),
            stream(115, 145, 173, 115, forest),
            block(174, 100, 26, 26, paint(id, "glass"), dark, 3),
            transfer(201, 112, 234, 112, forest),
            specimen("electrique", 229, 56, 111, 103),
            label(82, 176, "Générateur", heat),
            label(274, 177, "Moteur", forest),
          ],
);

const zeroe = naturalistPlate(
  ["Concept à turbosoufflantes", "Concept à turbopropulseurs", "Concept à aile intégrée"],
  [
    "Le stockage est prévu derrière la cabine",
    "Le dessin d’origine garde une aile haute",
    "Le corps et les ailes forment un volume",
  ],
  (s) => [
    specimen(["zero-jet", "zero-helice", "zero-aile"][s]!, 17, 39, 326, 145),
    s === 0 && point(68, 183, "Réservoir", 143, 121),
    s === 1 && point(292, 60, "Hélice", 237, 92),
    s === 2 && point(54, 159, "Cabine", 164, 134),
  ],
);

const saf = naturalistPlate(
  ["Des huiles usagées", "Des résidus végétaux", "Des molécules de synthèse"],
  [
    "La matière première est transformée",
    "La provenance des résidus compte",
    "La synthèse demande de l’énergie",
  ],
  (s) => [
    s === 2
      ? [line(61, 98, "CO₂"), line(61, 133, "H₂")]
      : specimen(s === 0 ? "friture" : "paille", 12, 65, 88),
    line(57, 171, ["Huiles", "Résidus", "Réactifs"][s]!),
    transfer(98, 109, 128, 109),
    specimen("raffinage", 128, 48, 107, 115),
    line(181, 183, "Conversion"),
    transfer(233, 109, 264, 109),
    specimen("avion", 263, 49, 93, 119),
    line(298, 171, "Carburant"),
  ],
);

export const energyPlates = { hydrogenair, electricair, zeroe, saf };
