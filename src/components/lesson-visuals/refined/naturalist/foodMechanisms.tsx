import {
  type Study,
  cold,
  dark,
  fillPath,
  forest,
  heat,
  label,
  link,
  moved,
  oval,
  paint,
  stream,
  stroke,
  surface,
} from "../editorial/art";
import { molecularChain } from "../editorial/nutritionStudies";
import { naturalistMeal, grainSection, printedPackage } from "./foodArt";
import { gradient } from "../material";

function fattyChain(id: string, x: number, y: number, n: number, turn: number) {
  const branch = Array.from(
    { length: n },
    (_, i) => [i * 15, (i % 2 === 0 ? -5 : 5) + (i >= turn ? (i - turn) * 3.3 : 0)] as const,
  );
  return moved(x, y, [
    stroke(branch.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(""), "#556b7c", 3.1),
    ...branch.map(([u, v], i) => [
      oval(
        u,
        v,
        4.8,
        4.7,
        paint(id, i === 0 ? "copper" : i === turn ? "ember" : "steel"),
        "#566a75",
        0.94,
      ),
      oval(u - 1.1, v - 1.2, 1.35, 1.15, i === turn ? "#ffe2ae" : "#d4e4e9", "none"),
    ]),
    turn < n &&
      stroke(
        `M${(turn - 1) * 15 + 2} ${branch[turn - 1]![1] + 4}l11 ${branch[turn]![1] - branch[turn - 1]![1] - 2}`,
        "#a4674e",
        1.3,
      ),
  ]);
}
function oil(id: string, x: number, y: number) {
  return moved(x, y, [
    surface(id, "M-13-43h26v12l20 18v48q-7 12-33 12t-33-12v-48l20-18Z", "glass", 1.35),
    surface(id, "M-30-8q29-6 59 0v41q-13 13-59 5Z", "copper", 1),
    oval(0, -7, 29, 4.2, paint(id, "copper"), "#81744c", 0.92),
    surface(id, "M-16-48h32v10h-32Z", "iron", 0.98),
    stroke(
      "M-23-8v39m6-35v33m-8 9q20 6 46 0m-34-82v7m5-7v7m5-7v7m5-7v7m5-7v7m5-7v7",
      "#e7dfb3",
      1.25,
    ),
    ...[14, 21, 28].map((v, i) => oval(18 - i * 2, v, 1.1, 0.95, "#f5dab5", "#a88b4b", 0.55)),
  ]);
}
function stomach(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      <defs key="stomach">
        {gradient(
          id + "-stomach-a2",
          [
            [0, "#efc1a8"],
            [0.58, "#d59180"],
            [1, "#96534f"],
          ],
          true,
        )}
      </defs>,
      fillPath(
        "M-21-46l14-4q8 11 8 24l-4 14q15-9 24-9 25 0 30 23 5 29-19 42-19 9-44-3-19-9-24-25-3-11 0-22l13-14q9-7 2-26Z",
        `url(#${id}-stomach-a2)`,
        "#995e57",
        1.45,
      ),
      fillPath(
        "M-12-2q12-9 35-8 17 2 17 19-1 19-20 27-19 4-36-5-14-10-12-24Z",
        "#ecd1b5",
        "#ac796a",
        1.1,
      ),
      stroke(
        "M-18 17q16-10 42 0m-38 12q18-8 31-2m-30-23q10 3 12 13m26-15-13 8m16 13-9 9m-45-69q12 11 9 23",
        "#b78674",
        1.18,
      ),
      ...[
        [-12, 8],
        [-1, 14],
        [12, 17],
        [24, 24],
        [7, 29],
        [-4, 22],
      ].map(([u, v], i) =>
        oval(u!, v!, 2 + (i % 2), 1.9, paint(id, i % 2 ? "ember" : "copper"), "#a77054", 0.75),
      ),
    ],
    s,
  );
}
function villi() {
  return [
    fillPath("M31 122q32 8 63 0t62 0 61 0 62 6 42-6v35H31Z", "#c08274", "#935c53", 1.15),
    ...[52, 96, 140, 184, 228, 272].map((x, i) =>
      moved(x, 124, [
        fillPath(
          `M0 11q-15-11-13-39 2-${20 + (i % 2) * 4} 11-27 9-8 16 6 9 19 3 39l-2 14Z`,
          "#e1ae9b",
          "#9a645a",
          1,
        ),
        stroke("M2 10q5-20-2-45m-3 5q-5 5-2 12m6 11 5-10", "#af6c65", 1.13),
        ...[-5, 0, 5].map((v) => oval(v, -38 + (v % 3), 1.35, 1.3, "#f0cbb6", "#b88474", 0.65)),
      ]),
    ),
    stroke("M40 143q22-10 42 0t46 0 49 1t55-3t82 3", "#aa625a", 2.5),
    stroke("M43 149q31 6 64-2t70 4q44 6 132-2", "#71959f", 2.1),
  ];
}
function labelCard(id: string, x: number, y: number, panelName: string, layersCount: number) {
  return moved(x, y, [
    surface(id, "M0 0h143v92H0Z", "cream", 1.45),
    fillPath("M1 1h141v18H1Z", "#e6eceb", "#9aa9a5", 0.78),
    label(72, 15, panelName, dark),
    stroke("M10 28h122m-122 58h122m-44-58v58m24-58v58", "#7d908c", 1.05),
    ...Array.from({ length: layersCount }, (_, i) => [
      stroke(`M12 ${31 + i * 10}h${49 + ((i * 7) % 23)}m33 0h15`, "#647877", i === 0 ? 1.5 : 1.04),
      stroke(`M88 ${31 + i * 10}h13m13 0h15`, "#5c6e70", 1.03),
      stroke(`M10 ${36 + i * 10}h121`, "#b8bab1", 0.75),
    ]),
  ]);
}
function coldBox(id: string, x: number, y: number, scale: number, shade: "cold" | "warm") {
  return moved(
    x,
    y,
    [
      surface(id, "M-42-21l14-10h59l12 9v43l-9 8h-76Z", "iron", 1.3),
      surface(id, "M-40-21h72v48h-72Z", shade === "cold" ? "glass" : "cream", 1.23),
      surface(id, "M-35-16h63v37h-63Z", shade === "cold" ? "glass" : "copper", 0.98),
      ...[-23, -7, 9].map((u, i) => [
        oval(u, 1 + (i % 2) * 2, 6, 5.3, paint(id, i % 2 ? "ember" : "cream"), "#987458", 0.85),
        stroke(`M${u} ${-4 + (i % 2) * 2}l2-2`, "#5d805f", 0.98),
      ]),
      stroke("M-34-14h57m-58 28h62m-64-30v36m68-36v36m7-41v40m-77-43h71", "#b9ccd3", 1.2),
      ...[-27, 20].map((u) => stroke(`M${u} -23v5m0 39v5`, "#5d7788", 1.2)),
    ],
    scale,
  );
}

export const foodMechanisms = {
  essentialFat: {
    naturalist: true,
    foot: [
      "Une extrémité sert de repère",
      "Deux familles d’acides gras",
      "L’alimentation fournit ces acides gras",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            fattyChain(id, 70, 108, 15, 7),
            link(103, 66, "Extrémité oméga", "M96 73l-25 27", forest),
            link(263, 161, "Chaîne carbonée", "M248 150l-32-31", cold),
          ]
        : s === 1
          ? [
              fattyChain(id, 69, 87, 14, 3),
              fattyChain(id, 69, 136, 14, 6),
              label(304, 98, "Oméga-3", cold),
              label(304, 149, "Oméga-6", forest),
            ]
          : [
              oil(id, 96, 108),
              grainSection(id, 254, 104, 0.82),
              stream(137, 113, 196, 113, cold),
              label(91, 169, "Huile", heat),
              label(255, 169, "Graines", forest),
            ]),
    ],
  },
  detailGlycemicCurve: {
    naturalist: true,
    foot: [
      "Une courbe de référence",
      "Même quantité de glucides",
      "La portion change l’exposition",
    ],
    draw: (s) => [
      fillPath("M40 62H322V163H40Z", "#f6f7f4", "none"),
      ...[72, 96, 120, 143].map((y) => stroke(`M43 ${y}H319`, "#a8b8ba", 0.93, "3 5")),
      stroke("M44 61v102h276", "#506676", 1.6),
      fillPath(
        s === 0
          ? "M45 161q25-1 43-39 42-82 89-58 36 20 70 68 23 23 70 29Z"
          : "M45 161q35-2 60-27 41-41 74-29 34 8 62 31 48 30 76 25Z",
        s === 0 ? "#eac6ad" : "#c3dce4",
        "none",
      ),
      stroke(
        "M45 161q25-1 43-39 42-82 89-58 36 20 70 68 23 23 70 29",
        s === 0 ? heat : "#8c7764",
        s === 0 ? 2.45 : 1.7,
        s === 0 ? undefined : "5 4",
      ),
      s > 0 && stroke("M45 161q35-2 60-27 41-41 74-29 34 8 62 31 48 30 76 25", cold, 2.4),
      s === 2 && link(268, 87, "Portion", "M262 94l-41 27", cold),
      label(80, 54, "Glycémie", dark),
      label(287, 185, "Temps", dark),
    ],
  },
  essentialamino: {
    naturalist: true,
    foot: [
      "Les protéines se fragmentent",
      "Des unités passent dans le sang",
      "Chaque nouvelle protéine a sa séquence",
    ],
    draw: (s, id) => [
      s === 0 && [
        stomach(id, 91, 117, 0.97),
        molecularChain(id, 237, 85, 0.76, 0),
        stream(237, 103, 237, 126, heat),
        ...[217, 240, 265].map((x, i) =>
          oval(x, 137 + (i % 2) * 7, 5.9, 5.6, paint(id, i % 2 ? "ember" : "copper"), "#987353", 1),
        ),
        label(226, 171, "Acides aminés", cold),
      ],
      s === 1 && [
        villi(),
        ...[72, 121, 176, 232, 276].map((x, i) => [
          oval(x, 71 + (i % 2) * 12, 4.5, 4.4, paint(id, "copper"), "#86684f", 0.92),
          stream(x, 82 + (i % 2) * 12, x, 116, cold),
        ]),
        label(107, 190, "Passage vers le sang", cold),
      ],
      s === 2 && [
        ...[71, 97, 125].map((x, i) =>
          oval(x, 97 + (i % 2) * 9, 7, 6.6, paint(id, i % 2 ? "copper" : "ember"), "#7e6256", 1.05),
        ),
        stream(147, 106, 187, 106, forest),
        molecularChain(id, 256, 108, 1.01, 0),
        label(93, 157, "Unités", heat),
        label(254, 157, "Nouvelle chaîne", forest),
      ],
    ],
  },
  macroNutrients: {
    naturalist: true,
    foot: [
      "Les glucides ont plusieurs formes",
      "Les lipides comprennent des acides gras",
      "Les protéines sont faites d’acides aminés",
    ],
    draw: (s, id) => [
      s === 0
        ? [grainSection(id, 98, 107, 0.9), label(90, 158, "Grain", heat)]
        : s === 1
          ? [oil(id, 97, 104), label(93, 165, "Huile", heat)]
          : [naturalistMeal(id, 97, 112, 0.88, "vegetarian"), label(93, 166, "Œuf", heat)],
      s === 1
        ? fattyChain(id, 179, 103, 8, 4)
        : molecularChain(id, 240, 104, 0.97, s === 0 ? 1 : 0),
      link(244, 161, ["Sucres", "Acides gras", "Acides aminés"][s]!, "M243 150l-8-35", cold),
    ],
  },
  nutritionlabel: {
    naturalist: true,
    foot: [
      "Identifier la base de comparaison",
      "Comparer sur la même quantité",
      "Relier cette base à la portion",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            printedPackage(id, 89, 108, "#4f7d7b"),
            labelCard(id, 172, 70, "Pour 100 g", 5),
            stream(123, 109, 165, 109, cold),
          ]
        : s === 1
          ? [
              labelCard(id, 27, 73, "Produit A", 5),
              labelCard(id, 191, 73, "Produit B", 5),
              stroke("M40 106h268", "#bf7f52", 1.4, "4 3"),
            ]
          : [
              labelCard(id, 43, 72, "Pour 100 g", 5),
              naturalistMeal(id, 262, 109, 0.88, "grain"),
              label(266, 171, "Portion", cold),
            ]),
    ],
  },
  coldContinuity: {
    naturalist: true,
    foot: [
      "Plusieurs maillons maintiennent le froid",
      "Une interruption rompt la chaîne",
      "Le refroidissement reprend",
    ],
    draw: (s, id) => [
      ...[79, 178, 282].map((x, i) =>
        coldBox(id, x, 104, 0.79, s === 1 && i === 1 ? "warm" : "cold"),
      ),
      ...[116, 217].map((x, i) => stream(x, 106, x + 25, 106, s === 1 && i === 0 ? heat : cold)),
      stroke(
        s === 1 ? "M42 75h87m90 0h98" : "M41 74h277",
        s === 1 ? "#ac6c48" : "#5a879e",
        1.6,
        "4 3",
      ),
      s === 1 && stroke("M161 72l9 15 9-15 9 16 8-16", "#ae6746", 2),
      s === 2 && link(284, 55, "Refroidi", "M285 59v11", cold),
      ...[79, 178, 282].map((x, i) =>
        label(x, 158, ["Stockage", "Transport", "Réception"][i]!, dark),
      ),
    ],
  },
} satisfies Record<string, Study>;
