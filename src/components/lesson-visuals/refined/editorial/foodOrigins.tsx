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
      stroke("M-34 4h42m-48-6v37m53-35v36m19-39v35m12-33v33", "#a38a6b", 1.15),
      stroke(
        "M-47-10L2-41 43-19m-85 6L2-35l39 20m-80 17v34m13-34v34m10-34v36m17-35v33",
        "#c89e73",
        1.07,
      ),
      stroke("M-41 23h89m-72-6v18m18-18v18m12-17v17", "#e4cba3", 1.1),
      fillPath("M19 2h20v15H19Z", "#9eb8b6", "#577770", 0.9),
      stroke("M29 2v15m-10-8h20m-68-10 33 32m-32 0 31-31", "#b8c2ad", 1.14),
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
      stroke(
        "M-51-8q11-4 31-2m22 13q19 1 45-2m-96 12 10-2m18 9q20-4 38-1m-50 5h8",
        "#976b4b",
        1.02,
      ),
      ...[-50, -37, 32, 49].map((a) => oval(a, 18, 1.3, 1.14, "#d4ba91", "#7a6457")),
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
      stroke("M-34 4q26 2 63-3m-26-7 7 16m-22-12 4 10", "#dce9e2", 1.07),
      stroke(
        "M-34 0q26-9 53-4m-22-7 7-14m5 14 3-10m-57 17-11-8m12 13-13 5M24-7q-8 7-2 14l4 4",
        "#678996",
        1.12,
      ),
      ...[-27, -20, -12, -4, 4, 12].map((x, i) =>
        stroke(`M${x} ${i % 2 ? -4 : 1}q3 2 0 4`, "#a3bcc0", 0.82),
      ),
      oval(28, 0, 3.2, 3.1, "#d5bf89", "#6f7a72", 0.95),
      oval(28.7, -0.2, 1.8, 1.95, "#283940"),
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
    stroke("M269 63v79m-36-29 48 7m-46 17 40 8", "#b4c8ce", 1.75),
    stroke(
      "M115 58v100m10-94h98m-89 16h83m-84 30h84m-84 29h84m29-78 20-7 21 8v77m-30-78v94m-19-54 44 8m-43 28 40 7",
      "#668693",
      1.14,
    ),
    ...[73, 81, 91, 99].map((y) => stroke(`M201 ${y}h15`, "#7695a2", 1.45)),
    ...[154, 166, 183, 195].map((x, i) => [
      oval(x, 78, 4.2, 3.8, paint(id, i % 2 ? "ember" : "cream"), "#856c4f"),
      stroke(`M${x} 74l1-2`, "#5b7d53", 1.1),
    ]),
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
function fieldPlant(id: string, x: number, y: number, scale: number, fruit = false, roots = false) {
  return moved(
    x,
    y,
    [
      roots && [
        stroke(
          "M1 0q1 23-5 41l-7 11m12-40 12 16 12 11M-1 16l-19 18-3 10m35-14 3 19m-24-9-11 7m31-9 12 6m-43-13-7-2",
          "#d7ac77",
          1.3,
        ),
        stroke("M1 12l-9 14m-7 4-5 7m16 0 4 8m13-19 10-1m-2 12 7 11m-34-8 0 11", "#f0c992", 0.79),
      ],
      stroke("M1 3Q-3-18 2-59m-2 43-21-26m23 9 23-14", "#326249", 2.5),
      fillPath(
        "M0-20q-35 2-38-27 21 3 37 25ZM2-36q10-26 39-21-7 22-38 25ZM2-48q-19-14-12-29 17 10 13 29Z",
        "#4c8759",
        "#386349",
        1.2,
      ),
      fillPath("M1-20q-17-2-29-11 6-4 18 2M4-34q16-15 33-21-11 15-33 21Z", "#77a570", "none"),
      stroke(
        "M-32-43Q-16-33-2-22m-19-13-1-6m8 10-6 2m25-8 30-16m-18 12 0-5m8 1 4 2m-30-10-6-15",
        "#bfd1a2",
        0.96,
      ),
      fruit && [
        fillPath(
          "M-20-25q11-5 16 3 5 10-6 16-11 2-15-6-3-8 5-13ZM17-34q11-5 17 3 4 8-3 16-12 5-18-3-5-7 4-16Z",
          paint(id, "ember"),
          "#8f493d",
          1.08,
        ),
        stroke("M-16-24l8-5m29-4 2-7m0 7 6-2m-49 14q-4 4 2 7m37-15q-3 4 3 7", "#f2bb8a", 1.22),
      ],
    ],
    scale,
  );
}

function fieldSlice(id: string, x: number, y: number, scale: number, rows = false) {
  return moved(
    x,
    y,
    [
      soilSlice(id, 0, 0, 1, rows),
      fillPath("M-128-6q38-6 81-1t83-2 83-1v16q-53 4-99 0t-148 3Z", "#786448", "#917958", 0.85),
      stroke(
        "M-128 8q51-7 105-2t142-2m-248 22q54-6 122-4t127-4m-245 13q37-6 88-4t155-4",
        "#c5a881",
        1.2,
      ),
      ...Array.from({ length: 34 }, (_, i) =>
        oval(
          -120 + ((i * 29) % 232),
          3 + ((i * 11) % 38),
          i % 3 ? 1.38 : 2.55,
          i % 3 ? 0.8 : 1.15,
          i % 3 ? "#caa580" : "#755845",
        ),
      ),
      rows &&
        Array.from({ length: 5 }, (_, i) => [
          stroke(`M${-110 + 42 * i} -12l43-29`, "#795f42", 1.4),
          stroke(`M${-104 + 42 * i} -13l39-27`, "#b2ae78", 1.0, "3 3"),
        ]),
    ],
    scale,
  );
}

function cow(id: string, x: number, y: number, scale: number, resting = false, opposite = false) {
  return moved(
    x,
    y,
    [
      <g key="cow-profile" transform={opposite ? "scale(-1 1)" : undefined}>
        {fillPath(
          resting
            ? "M-30 6l51 3 12 13-27 4-36-8Z"
            : "M-26 0l11 1-3 15 3 18h-7l-4-18-4-9Zm35 0 11 1-3 17 2 15h-7L9 18Z",
          "#c0a789",
          "#786854",
          1.15,
        )}
        {fillPath(
          resting
            ? "M-43-10q18-20 47-15l29 10 10-7 12 1 11 10L63 1l-17 3-15-6Q12 14-14 11l-28-5Z"
            : "M-44-11q14-18 37-17 22 0 35 12l12-10 15 3 8 10-1 13-16 4-16-9-6 39H17l-2-26-19 4-14-2-7 23h-9l2-30Z",
          paint(id, "cream"),
          "#52483e",
          1.45,
        )}
        {fillPath(
          "M-33-19q13-9 23 0l10 9-7 12-15 1-7-10-10 1Zm31-5q16 0 26 9l2 11-11 0-5-7-10-7Z",
          "#695547",
          "#574c42",
          0.9,
        )}
        {fillPath("M31-19l7-9 14-2 2 6-14 1-4 9Z", "#987b62", "#705e50", 0.88)}
        {fillPath("M48-3q9-5 15 0l-2 6-11 2-4-3Z", "#c79187", "#8c655d", 0.9)}
        {stroke(
          resting
            ? "M-43-10l-6 13 3 7m-28 0 15-2m62 9 23 1"
            : "M-43-11l-6 17 3 11m19 14h-6m56 2h-6m-36-20 12 2",
          "#58493c",
          1.25,
        )}
        {stroke("M-37-15q9-9 20-9m28 12 11 4m15-3 3 4m-10 3 11 5", "#d3b99a", 1.18)}
        {oval(52, -12, 2.1, 1.9, "#27332e", "#cbb69f", 0.81)}
        {oval(59, 0, 1.25, 1.02, "#865a54", "#a7796d", 0.7)}
      </g>,
    ],
    scale,
  );
}

function hedgerow(id: string, x: number, y: number) {
  return moved(x, y, [
    stroke("M-20 16l2-25m17 23v-37m15 35 6-28m-18 11-12-12", "#675944", 2.3),
    ...[
      [-23, -10, 12, 8],
      [-15, -22, 13, 11],
      [-1, -23, 14, 14],
      [16, -15, 14, 13],
      [25, -10, 11, 8],
      [-4, -9, 16, 11],
    ].map(([u, v, rx, ry], i) => [
      oval(u!, v!, rx!, ry!, i % 2 ? "#5c885c" : "#739967", "#496b52", 0.82),
      stroke(`M${u! - 5} ${v! + 3}l8-6`, "#afbe86", 0.85),
    ]),
    oval(4, -19, 2, 2, paint(id, "ember"), "#795553"),
    oval(20, -12, 2, 2, paint(id, "ember"), "#795553"),
  ]);
}

export const foodOrigins = {
  detailOrganicParcel: {
    naturalist: true,
    foot: [
      "Des cultures occupent des bandes",
      "Les cultures se succèdent",
      "La haie ajoute un habitat",
    ],
    draw: (s, id) => [
      fieldSlice(id, 177, 124, 1, true),
      ...Array.from({ length: s === 2 ? 3 : 4 }, (_, i) => i).map((i) =>
        fieldPlant(id, 82 + i * 57, 113 - (i % 2) * 9, 0.56, s === 1 ? i % 2 === 0 : i % 2 === 1),
      ),
      s === 0
        ? label(250, 66, "Bandes", cold)
        : s === 1
          ? [stream(102, 62, 190, 62, forest), label(251, 63, "Rotation", cold)]
          : [hedgerow(id, 247, 94), link(280, 53, "Haie", "M279 60l-20 21", forest)],
    ],
  },
  localChains: {
    naturalist: true,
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
          stroke("M-18 32h36m-21-31 4 9 7-10", "#c9e0db", 1.43),
          stroke("M-12 14v16m25-16v16m-20-42q8-11 15-2m-5 7h3m-9 5q6 4 9-1", "#6a7d7e", 1.01),
          fillPath("M-10 13l7-1 3 10h-8Z", "#e5ccb0", "#8ba499", 0.84),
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
    naturalist: true,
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
            stroke(
              "M81 134h46m-46 7h46m103-15q30 6 65 0m-65 9q30 6 65 0m-60-62v67m52-61v65",
              "#ace0e7",
              1.1,
            ),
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
            fieldSlice(id, 178, 127, 0.96),
            fieldPlant(id, 195, 110, 0.85, false, true),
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
  plateEmissions: {
    naturalist: true,
    foot: ["Production", "Transformation", "Transport"],
    draw: (step, id) => {
      const heights = [
        [36, 11, 8],
        [24, 22, 10],
        [21, 12, 26],
      ][step]!;
      return [
        barn(id, 72, 93, 0.7),
        fieldSlice(id, 73, 125, 0.31, true),
        moved(179, 105, [
          surface(id, "M-36 8v-39L-14-42v19L9-39v18l22-12V8Z", "steel", 1.3),
          surface(id, "M16-29h9l3-32H19Z", "iron", 1),
          stroke("M-29-12h53m-53 11h53m-53-20 12-5m18 4 14-7m1-29h12", "#91a6af", 1.15),
          ...[-24, -8, 8, 24].map((x) => fillPath(`M${x} -15h8v9h-8Z`, "#6b8c99", "#456674", 0.9)),
        ]),
        moved(285, 91, [
          surface(id, "M-44-13h62v31h-62Z", "cream", 1.3),
          surface(id, "M19-8h14l13 13v13H17Z", "steel", 1.1),
          fillPath("M24-3h7l9 8H24Z", "#638b9f", "#3c5a6c", 1),
          stroke("M-40-7h53m-53 4h53m-53 5h53m-53 5h53m25 3h7", "#a89c83", 1.1),
          ...[-28, 29].map((x) => [
            oval(x, 20, 7.2, 7.2, "#293d49", "#4a5661"),
            oval(x, 20, 3, 3, "#a7bac5", "#5d7583"),
          ]),
        ]),
        stroke("M30 166h303m-303-36v36m0-16h303m-303-17h303", "#a8b7b9", 0.95),
        ...[72, 179, 285].map((x, i) => [
          fillPath(
            `M${x - 25} 166v-${heights[i]}h50v${heights[i]}Z`,
            i === step ? "#7598a8" : "#dadfda",
            i === step ? "#476d80" : "#84978f",
            1.05,
          ),
          stroke(`M${x - 21} ${167 - heights[i]!}h42`, i === step ? "#b9d1da" : "#eef2ee", 1.2),
          label(x, 187, ["Ferme", "Usine", "Trajet"][i]!, dark),
        ]),
      ];
    },
  },
  growingSeason: {
    naturalist: true,
    foot: [
      "Les conditions suivent la saison",
      "Une serre peut fournir de la chaleur",
      "Le climat dépend du lieu",
    ],
    draw: (s, id) => [
      fieldSlice(id, 177, 130, 0.96, true),
      fieldPlant(id, 155, 117, 0.9, true),
      fieldPlant(id, 217, 119, 0.8, true),
      s === 0
        ? [oval(92, 65, 12, 12, paint(id, "copper"), heat), label(243, 63, "Saison locale", forest)]
        : s === 1
          ? [
              fillPath("M113 124V77q67-63 132 0v47Z", "#b5cec28a", "#61877a", 1.8),
              stroke("M143 122V66m41 56V51m41 70V64", "#86a2a3", 1.35),
              stroke(
                "M115 91q68-30 129 0m-129 16q68-25 129 0m-91-30-28 25m60-47-31 35m71-17-28 24",
                "#d9ecee",
                1.25,
              ),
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
    naturalist: true,
    foot: [
      "Le couvert protège la surface",
      "Les racines atteignent divers niveaux",
      "Une part de l’eau peut s’infiltrer",
    ],
    draw: (s, id) => [
      fieldSlice(id, 179, 123, 0.99, true),
      ...[0, 1, 2, 3].map((i) =>
        fieldPlant(id, 85 + 55 * i, 109 - (i % 2) * 10, [0.61, 0.85, 0.7, 0.78][i]!, false, s > 0),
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
    naturalist: true,
    foot: [
      "L’animal accède à l’eau",
      "Le repos demande un espace dédié",
      "Les interactions se lisent en contexte",
    ],
    draw: (s, id) => [
      barn(id, 214, 108, 1.02),
      tile(id, 49, 145, 264, 18, "iron", 10),
      ...[0, 1, 2, 3, 4, 5].map((i) =>
        stroke(`M${65 + i * 29} 153l13-3m-12 5 9-3`, "#ac9a79", 1.04),
      ),
      cow(id, 97, s === 1 ? 138 : 123, s === 1 ? 0.93 : 1.04, s === 1),
      s === 2 && cow(id, 191, 134, 0.84, false, true),
      s === 0
        ? [tank(id, 246, 117, 62, 35, "glass", 0.66), label(269, 77, "Abreuvoir", cold)]
        : s === 1
          ? [
              stroke("M62 149q24-2 113 0m-113 4q44 3 113 0", "#ba9f68", 2.2, "3 3"),
              label(264, 70, "Litière", heat),
            ]
          : [stream(101, 77, 171, 77, forest), label(252, 67, "Espace", cold)],
    ],
  },
  foodWaste: {
    naturalist: true,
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
            stroke("M235 100h73m-53 11 4 37m20-38-2 36", "#bcc8ce", 1.9),
            stroke("M242 102l9-8h42l10 8M251 107l4 41m31-41-4 41m-28 2h38", "#b1c2cb", 1.2),
            oval(251, 156, 3, 2.1, "#42515c"),
            oval(289, 157, 3, 2.1, "#42515c"),
            produce(id, 268, 91, 0.47, "apple"),
            stream(202, 117, 239, 117, heat),
            label(261, 63, s === 1 ? "Avant vente" : "Après achat", heat),
          ],
    ],
  },
  solardryer: {
    naturalist: true,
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
      stroke(
        "M201 62l13-10h73l11 12m-90 1v83m81-83v84m4-81v80m-81-65h66m-66 23h66m-66 23h66m-128 6h37m-105-3h98",
        "#cbdae0",
        1.05,
      ),
      ...[84, 106, 129].map((y, i) => [
        ...[213, 221, 231, 241, 251, 261, 274].map((x) => stroke(`M${x} ${y}v2.6`, "#819ba1", 0.9)),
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
    naturalist: true,
    foot: [
      "Mesurer dans la zone indiquée",
      "Un couvercle retient les jus du cru",
      "Le froid ralentit la multiplication",
    ],
    draw: (s, id) => fridge(id, s),
  },
  fishSelectivity: {
    naturalist: true,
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
        stroke("M181 93l101 19m-104 6 97 6", "#d8dfce", 1.15),
        stroke(
          "M175 75l53 62m-39-58 52 54m-37-49 51 46m-39-42 52 37m-38-32 44 27m-32-22 35 17m-92 35 62-30m-50 28 63-23m-49 13 59-23",
          "#77928b",
          1.07,
        ),
        s === 2 && stream(269, 122, 290, 140, heat),
      ],
    ],
  },
  fooddates: {
    naturalist: true,
    foot: [
      "DLC · une limite de sécurité",
      "DDM · une qualité attendue",
      "Une règle propre après ouverture",
    ],
    draw: (s, id) => [
      tank(id, 63, 80, 91, 76, s === 0 ? "glass" : s === 1 ? "copper" : "steel", 0.63),
      printedPage(id, 240, 111, 0.98, "form", s + 2),
      fillPath("M75 112q34 9 64-2l-1 25q-32 11-63 2Z", "#e2d9be", "#8c8875", 0.95),
      stroke("M83 117l40 1m-41 4 24 1m-28 10 47-3m-48-41 65 0m-59-3 54 0", "#9e9271", 1.03),
      ...[88, 91, 95, 98, 102, 107].map((x, i) =>
        stroke(`M${x} 127v${i % 2 ? 4 : 5}`, "#4f5c5b", i % 2 ? 1.08 : 0.72),
      ),
      link(238, 65, ["DLC", "DDM", "Après ouverture"][s]!, "M232 69v19", s === 0 ? heat : cold),
      s === 2 && [
        surface(id, "M69 68l76-16 11 9-75 17Z", "iron", 0.99),
        stream(155, 108, 184, 108, forest),
      ],
    ],
  },
} satisfies Record<string, Study>;
