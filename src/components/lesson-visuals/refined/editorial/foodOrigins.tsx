import {
  type Study,
  automobile,
  cold,
  dark,
  duct,
  fillPath,
  forest,
  grounding,
  heat,
  label,
  link,
  moved,
  oval,
  paint,
  panel,
  stream,
  stroke,
  surface,
  tank,
  tile,
} from "./art";
import { printedPage } from "./mediaWorkshop";

export function sprig(
  id: string,
  x: number,
  y: number,
  scale: number,
  fruit = false,
  roots = false,
) {
  return moved(
    x,
    y,
    [
      stroke("M0 5q-4-35 1-62m-1 31-22-13m22 10 22-16", forest, 2.7),
      fillPath(
        "M-3-21q-27-28-31-11 8 17 31 14M2-33q24-28 35-18-7 16-35 21M1-48q-19-17-8-25 17 12 9 26Z",
        "#899a66",
        "#576e50",
        1.15,
      ),
      stroke("M-27-33l20 12m34-25-24 14", "#bec89b", 1.15),
      fruit && [
        oval(-16, -15, 8, 8, paint(id, "ember"), heat),
        oval(16, -23, 9, 8, paint(id, "ember"), heat),
        stroke("M-16-23l8-11m24 3-2-9", "#73835f", 1.8),
      ],
      roots &&
        stroke(
          "M0 3v30l-8 20m8-35-17 15-7 13m25-29 14 14 12 19m-22-20 2 17m-22-14-3 16m32-16 13 4",
          "#bd9b72",
          1.58,
        ),
    ],
    scale,
  );
}
export function produce(
  id: string,
  x: number,
  y: number,
  s: number,
  style: "tomato" | "grain" | "carrot" | "greens" | "apple",
) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 20, 35),
      style === "carrot"
        ? [
            surface(id, "M-23-14q13-29 31-12l11 10-7 17-38 32 1-25Z", "ember", 1.13),
            stroke("M-18-7l18 6m-24 4 18 7m-19 3 8 4", "#e3bb82", 1.35),
            fillPath(
              "M6-24q-3-22 7-25 3 8-1 16 10-16 22-12-3 8-19 17 11-6 21-1-9 9-24 11Z",
              "#789157",
              "#536e4f",
              1,
            ),
          ]
        : style === "grain"
          ? [
              [-18, 1],
              [-7, -8],
              [0, 12],
              [8, -1],
              [20, 11],
              [20, -10],
            ].map(([a, b], i) => [
              oval(a!, b!, 10, 5, paint(id, i % 2 ? "copper" : "cream"), "#a2855d"),
              stroke(`M${a! - 6} ${b! + 1}q5-4 10-1`, "#ad8959", 0.9),
            ])
          : style === "greens"
            ? [
                fillPath(
                  "M-32 2q-16-19 5-24 1-16 17-9 9-12 21-3 22-6 24 17 13 8-1 21-5 17-24 12-15 10-24 0-15 4-18-14Z",
                  "#8d9f68",
                  "#586f50",
                  1.16,
                ),
                stroke(
                  "M-22-17q26 14 22 35m-24-16 14-1m30-21-18 20m28-7-16 11m-33-10 9 4",
                  "#c1ca9f",
                  1.53,
                ),
              ]
            : [
                surface(
                  id,
                  "M0-18q19-13 29 4 11 21-3 31-10 13-26 4-14 8-26-7-13-22 1-32 10-6 25 0Z",
                  style === "tomato" ? "ember" : "copper",
                  1.25,
                ),
                fillPath("M-17-16 0-19l17 1-11 5 4 4-12-4-7 4 1-6Z", "#7f9058", "#566e51", 0.89),
                stroke("M0-17q0-9 7-13m-30 23q-4 10 2 15", "#d3bc87", 1.57),
              ],
    ],
    s,
  );
}
export function soilSlice(id: string, x: number, y: number, scale: number, fields = false) {
  return moved(
    x,
    y,
    [
      grounding(id, 7, 49, 137),
      surface(id, "M-129-7l58-38h173l39 30v51l-23 19H-129Z", "copper", 1.23),
      fillPath("M-129-7l58-38h173l39 30-23 12H-129Z", "#a0a785", "#687e5f", 1.15),
      fillPath("M-129-4h248v46h-248Z", "#a38760", "#7b6d50", 0.93),
      stroke("M-123 8q67-8 124 0t110-2m-232 14q40 4 99-1t132 1m-225 15h233", "#d5b98a", 1.33),
      ...Array.from({ length: 28 }, (_, i) =>
        oval(
          -117 + ((i * 37) % 225),
          4 + ((i * 17) % 34),
          i % 2 ? 1.6 : 2.6,
          1.1,
          i % 2 ? "#735f50" : "#bca573",
        ),
      ),
      fields && [-104, -65, -24, 20, 64].map((a) => stroke(`M${a} -8l44-31`, "#d9cba4", 2.3)),
    ],
    scale,
  );
}
function barn(id: string, x: number, y: number, scale: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 43, 62),
      surface(id, "M-53-9 2-42l47 25 15 13v41H-53Z", "cream", 1.22),
      surface(id, "M-56-6 3-46l49 25 17 21-44-5L0-36-46-5Z", "copper", 1.05),
      surface(id, "M-30-1h34v39h-34Z", "iron", 0.99),
      stroke("M-34 4h42m-48-6v37m53-35v36m19-39v35m12-33v33", "#aaa082", 1.1),
      fillPath("M19 2h20v15H19Z", "#82968a", "#5c786b", 0.9),
    ],
    scale,
  );
}
function crate(id: string, x: number, y: number, scale: number, empty = false) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 28, 70),
      ...(!empty
        ? [-38, -17, 7, 31, 45].map((a, i) =>
            produce(id, a, -21 + (i % 2) * 6, 0.42, i % 2 ? "apple" : "tomato"),
          )
        : []),
      surface(id, "M-61-12l15-6H48l12 10-7 34H-56Z", "copper", 1.2),
      stroke("M-53-4h105m-102 12h99m-97 11h94m-87-26 5 31m66-31-3 31", "#d3ad7a", 2.05),
      stroke("M-56 28h110", "#796247", 1),
    ],
    scale,
  );
}
function fish(id: string, x: number, y: number, s: number, shape: boolean) {
  return moved(
    x,
    y,
    [
      surface(
        id,
        shape
          ? "M-40 0-58-20l-1 34 21-10q25 26 58 5L39 0 24-11q-35-22-64 11Z"
          : "M-39 3-55-13l-4 29 20-6q34 19 68 1L42 1Q14-14-17-8Z",
        "glass",
        1.14,
      ),
      fillPath("M-6-9l14-19 13 19-15-4Z", "#819883", "#5d7869", 1),
      stroke("M-34 4q26 2 63-3m-26-7 7 16m-22-12 4 10", "#d5d7aa", 1.07),
      oval(28, 0, 2.8, 2.65, "#344d49"),
    ],
    s,
  );
}
function fridge(id: string, s: number) {
  return [
    grounding(id, 181, 166, 104),
    surface(id, "M111 49l15-8h107l18 10v111l-14 9H111Z", "steel", 1.32),
    panel(id, 121, 52, 109, 104, "glass"),
    stroke("M126 86h99m-100 31h97m-96 27h96", "#e1dcaa", 1.45),
    surface(id, "M233 57l25-10 38 12v88l-38 18-25-12Z", "iron", 1.22),
    stroke("M269 63v79m-36-29 48 7m-46 17 40 8", "#a2b59b", 1.75),
    ...(s === 0
      ? [
          surface(id, "M136 122h6v19h-6Z", "cream", 0.9),
          oval(139, 142, 5, 4, paint(id, "ember"), dark),
          link(72, 106, "Sonde", "M92 112l43 19", cold),
        ]
      : s === 1
        ? [
            surface(id, "M140 121h55l10 7v14h-65Z", "cream", 0.99),
            stroke("M139 123h59", "#7f9a80", 3.1),
            link(74, 106, "Fermé", "M93 110l52 18", cold),
          ]
        : [
            ...[145, 166, 191].map((a, i) =>
              oval(a, 99 + (i % 2) * 8, 5, 3.15, paint(id, "copper"), dark),
            ),
            link(72, 79, "Au froid", "M99 82l43 16", cold),
          ]),
  ];
}
export const foodOrigins = {
  detailOrganicParcel: {
    foot: [
      "Des cultures occupent des bandes",
      "Les cultures se succèdent",
      "La haie ajoute un habitat",
    ],
    draw: (s, id) => [
      soilSlice(id, 177, 124, 1, true),
      ...[0, 1, 2, 3].map((i) =>
        sprig(
          id,
          82 + i * 57,
          113 - (i % 2) * 9,
          s === 2 && i === 3 ? 0.9 : 0.53,
          s === 1 ? i % 2 === 0 : i % 2 === 1,
        ),
      ),
      s === 0
        ? label(250, 66, "Bandes", cold)
        : s === 1
          ? [stream(102, 62, 190, 62, forest), label(251, 63, "Rotation", cold)]
          : link(247, 59, "Haie", "M247 64l-8 15", forest),
    ],
  },
  localChains: {
    foot: [
      "Ferme et client échangent directement",
      "Un intermédiaire suffit ici",
      "Proche et court décrivent deux choses",
    ],
    draw: (s, id) => {
      const actors = s === 2 ? [132, 204] : s === 1 ? [175] : [];
      return [
        barn(id, 75, 118, 0.68),
        crate(id, 76, 144, 0.34),
        moved(280, 105, [
          oval(0, -19, 10, 11, paint(id, "cream"), dark),
          surface(id, "M-18 31v-18q0-18 12-18H8q11 0 11 18v18Z", "glass", 1.12),
          stroke("M-18 32h36m-21-31 4 9 7-10", "#c8caa4", 1.43),
        ]),
        ...actors.map((x) =>
          moved(x, 115, [
            panel(id, -21, -11, 41, 25, "steel"),
            surface(id, "M-24-11l8-12h30l9 12Z", "copper", 0.87),
            stroke("M-11-19v6m11-6v6m10-6v6", "#ebcca0", 1.12),
          ]),
        ),
        ...[99, ...actors].map((x, i) =>
          stream(x + (i ? 22 : 8), 114, (actors[i] ?? 280) - 23, 114, forest),
        ),
        label(75, 161, "Ferme", cold),
        label(280, 161, "Client", cold),
        label(180, 66, ["Vente directe", "Un intermédiaire", "Deux intermédiaires"][s]!, heat),
      ];
    },
  },
  hiddenWater: {
    foot: [
      "La pluie est stockée dans le sol",
      "Une source alimente la culture",
      "L’eau grise est un volume théorique",
    ],
    draw: (s, id) =>
      s === 2
        ? [
            tank(id, 72, 91, 67, 70, "glass"),
            tank(id, 225, 66, 74, 94, "steel"),
            duct("M130 130h98", cold),
            ...[
              [244, 127],
              [258, 103],
              [278, 134],
              [282, 113],
            ].map(([x, y]) => oval(x!, y!, 3, 3, "#ac744c")),
            label(174, 58, "Dilution", cold),
            label(265, 168, "Volume estimé", heat),
          ]
        : [
            soilSlice(id, 178, 127, 0.96),
            sprig(id, 195, 110, 0.85, false, true),
            s === 0
              ? [
                  stroke("M77 73q0-13 15-13 11-17 29-4 15-5 22 12v6Z", "#758f87", 3.1),
                  ...[85, 105, 125].map((x) => stream(x, 80, x - 3, 110, cold)),
                  label(249, 64, "Pluie", cold),
                ]
              : [
                  oval(98, 105, 43, 15, paint(id, "glass"), cold),
                  duct("M107 104v-18h85v16", cold),
                  stream(160, 86, 194, 86, cold),
                  label(102, 68, "Prélèvement", cold),
                ],
          ],
  },
  growingSeason: {
    foot: [
      "Les conditions suivent la saison",
      "Une serre peut fournir de la chaleur",
      "Le climat dépend du lieu",
    ],
    draw: (s, id) => [
      soilSlice(id, 177, 130, 0.96, true),
      sprig(id, 155, 117, 0.9, true),
      sprig(id, 217, 119, 0.8, true),
      s === 0
        ? [oval(92, 65, 12, 12, paint(id, "copper"), heat), label(243, 63, "Saison locale", forest)]
        : s === 1
          ? [
              fillPath("M113 124V77q67-63 132 0v47Z", "#b5cec28a", "#61877a", 1.8),
              stroke("M143 122V66m41 56V51m41 70V64", "#a1b39c", 1.35),
              duct("M118 131h117", heat),
              label(284, 71, "Serre", heat),
            ]
          : [
              automobile(id, 214, 114, 0.48, false, false, "copper"),
              link(255, 67, "Autre région", "M244 71l-36 16", cold),
            ],
    ],
  },
  detailLivingCover: {
    foot: [
      "Le couvert protège la surface",
      "Les racines atteignent divers niveaux",
      "Une part de l’eau peut s’infiltrer",
    ],
    draw: (s, id) => [
      soilSlice(id, 179, 123, 0.99, true),
      ...[0, 1, 2, 3].map((i) =>
        sprig(id, 85 + 55 * i, 109 - (i % 2) * 10, [0.61, 0.85, 0.7, 0.78][i]!, false, s > 0),
      ),
      ...(s === 0
        ? [label(252, 64, "Couvert", forest)]
        : s === 1
          ? [link(263, 155, "Racines", "M235 152l-34-8", heat)]
          : [
              stream(140, 66, 140, 98, cold),
              stream(240, 110, 240, 152, cold),
              label(268, 60, "Eau", cold),
            ]),
    ],
  },
  detailAnimalHousing: {
    foot: [
      "L’animal accède à l’eau",
      "Le repos demande un espace dédié",
      "Les interactions se lisent en contexte",
    ],
    draw: (s, id) => [
      barn(id, 214, 108, 1.02),
      tile(id, 49, 145, 264, 18, "iron", 10),
      ...[88, 157]
        .slice(0, s === 2 ? 2 : 1)
        .map((x, i) =>
          moved(
            x,
            115 + i * 9,
            [
              surface(
                id,
                "M-33-12q16-16 41-9l17 8 10 3 9 15-14 6-17-9-3 25H3l-6-20-16 2-2 18h-9l-1-29Z",
                "cream",
                1.1,
              ),
              fillPath("M-25-17q11 0 20 8L3 1l-17 3-6-7-11 3Z", "#8a7656", "#7e6d56", 0.75),
              stroke("M-31-9l-8 18m63-16 11 1m-27 3 10 11", "#8a7a5b", 1.24),
              oval(34, 1, 2, 2, "#344b44"),
            ],
            s === 1 ? 0.86 : 1,
          ),
        ),
      s === 0
        ? [tank(id, 246, 117, 62, 35, "glass", 0.66), label(269, 77, "Abreuvoir", cold)]
        : s === 1
          ? [stroke("M69 150h131", "#c0a972", 5, "4 3"), label(264, 70, "Litière", heat)]
          : [stream(101, 77, 171, 77, forest), label(252, 67, "Espace", cold)],
    ],
  },
  foodWaste: {
    foot: [
      "La production mobilise des ressources",
      "Des pertes peuvent précéder la vente",
      "Le gaspillage peut suivre l’achat",
    ],
    draw: (s, id) => [
      barn(id, 78, 116, 0.73),
      crate(id, 164, 125, 0.72, s === 1),
      stream(109, 113, 132, 112, forest),
      s === 0
        ? [tank(id, 247, 96, 55, 54, "glass"), label(266, 76, "Ressources", cold)]
        : [
            surface(id, "M241 102h61l-8 53h-45Z", "iron", 1.1),
            stroke("M235 100h73m-53 11 4 37m20-38-2 36", "#bbc3a0", 1.9),
            produce(id, 268, 91, 0.47, "apple"),
            stream(202, 117, 239, 117, heat),
            label(261, 63, s === 1 ? "Avant vente" : "Après achat", heat),
          ],
    ],
  },
  solardryer: {
    foot: [
      "Le capteur sombre reçoit le Soleil",
      "L’air chaud traverse les claies",
      "L’air humide s’évacue",
    ],
    draw: (s, id) => [
      tile(id, 45, 128, 136, 24, "soot", 14),
      stroke("M62 135h104", "#8da597", 1.95),
      surface(id, "M197 59l16-10h77l13 13v94l-13 10h-94Z", "iron", 1.26),
      surface(id, "M205 67h79v81h-79Z", "glass", 1.03),
      ...[84, 106, 129].map((y, i) => [
        stroke(`M211 ${y}h65`, "#6f7a61", 2),
        ...[222, 242, 263].map((x) =>
          oval(x, y - 2, s === 2 ? 4.2 : 6, 2.8, paint(id, i % 2 ? "cream" : "copper"), heat),
        ),
      ]),
      s === 0
        ? [
            oval(88, 67, 14, 14, paint(id, "copper"), heat),
            stream(100, 80, 133, 124, heat),
            label(94, 102, "Soleil", heat),
          ]
        : [
            duct("M179 140h33v-15", heat),
            stream(233, 130, 233, 77, heat),
            s === 2
              ? [stream(265, 72, 265, 41, cold), label(130, 71, "Air humide", cold)]
              : label(126, 79, "Air réchauffé", heat),
          ],
    ],
  },
  fridgezones: {
    foot: [
      "Mesurer dans la zone indiquée",
      "Un couvercle retient les jus du cru",
      "Le froid ralentit la multiplication",
    ],
    draw: (s, id) => fridge(id, s),
  },
  fishSelectivity: {
    foot: [
      "Plusieurs tailles et espèces cohabitent",
      "La capture peut mêler plusieurs tailles",
      "Une maille peut laisser passer des petits",
    ],
    draw: (s, id) => [
      panel(id, 38, 53, 284, 111, "glass"),
      stroke("M44 70q72-12 271 0m-264 80q58-13 249-3", "#c6d9b3", 1.3),
      fish(id, 94, 93, 0.62, true),
      fish(id, 139, 124, 0.44, false),
      fish(id, 209, 95, 0.81, false),
      fish(id, s === 2 ? 293 : 245, s === 2 ? 141 : 124, 0.37, true),
      s > 0 && [
        fillPath("M175 70l93 25 17 11-13 25-96 11Z", "#849d8965", "#527d70", 1.23),
        ...Array.from({ length: 8 }, (_, i) =>
          stroke(`M${173 + i * 11} ${74 + i * 2.5}l${4 + i * 2} ${61 - i * 6}`, "#d4d0ab", 0.92),
        ),
        stroke("M181 93l101 19m-104 6 97 6", "#cfd8b6", 1.15),
        s === 2 && stream(269, 122, 290, 140, heat),
      ],
    ],
  },
  fooddates: {
    foot: [
      "DLC · une limite de sécurité",
      "DDM · une qualité attendue",
      "Une règle propre après ouverture",
    ],
    draw: (s, id) => [
      tank(id, 63, 80, 91, 76, s === 0 ? "glass" : s === 1 ? "copper" : "steel", 0.63),
      printedPage(id, 240, 111, 0.98, "form", s + 2),
      link(238, 65, ["DLC", "DDM", "Après ouverture"][s]!, "M232 69v19", s === 0 ? heat : cold),
      s === 2 && [
        surface(id, "M69 68l76-16 11 9-75 17Z", "iron", 0.99),
        stream(155, 108, 184, 108, forest),
      ],
    ],
  },
} satisfies Record<string, Study>;
