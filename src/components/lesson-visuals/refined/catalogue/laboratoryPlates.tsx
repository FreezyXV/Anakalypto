import { whiteLabel, whiteLink } from "../transport/plate";
import {
  block,
  cold,
  dark,
  fillPath,
  grounding,
  heat,
  moved,
  oval,
  paint,
  stream,
  stroke,
  surface,
  type Study,
} from "../editorial/art";
import { gradient } from "../material";

function cell(id: string, x: number, y: number, size: number, angle = 0) {
  return moved(
    x,
    y,
    <g transform={`rotate(${angle})`}>
      {fillPath(
        "M-13 0q0-9 10-10 9-4 14 3 7 5 4 11-4 9-15 9-12-2-13-13Z",
        `url(#${id}-cell-membrane)`,
        "#84604d",
        0.9,
      )}
      {oval(1, 0, 5.1, 4.1, `url(#${id}-cell-nucleus)`, "#784b4a")}
      {stroke("M-10 3q4-11 13-10m1 16q5 0 8-7", "#f4d3b1", 0.8)}
      {oval(-6, 4, 1.3, 0.8, "#ad795c", "none")}
      {oval(7, -4, 1.6, 1.05, "#c08664", "none")}
    </g>,
    size,
  );
}

function cellPaint(id: string) {
  return (
    <defs key="cell-paints">
      {gradient(
        id + "-cell-membrane",
        [
          [0, "#fce6ba"],
          [0.47, "#d3a381"],
          [1, "#a16e5d"],
        ],
        true,
      )}
      {gradient(
        id + "-cell-nucleus",
        [
          [0, "#ce9381"],
          [1, "#7d494d"],
        ],
        true,
      )}
      {gradient(
        id + "-culture-fluid",
        [
          [0, "#08615e"],
          [0.47, "#4f9b8d"],
          [1, "#b7d1ac"],
        ],
        true,
      )}
      {gradient(
        id + "-tissue",
        [
          [0, "#ebbc8a"],
          [0.49, "#b77555"],
          [1, "#874e43"],
        ],
        true,
      )}
    </defs>
  );
}

function tissueSlice(id: string, x: number, y: number, scale: number) {
  const end = 57;
  return moved(
    x,
    y,
    [
      grounding(id, -5, 36, 70),
      fillPath(
        `M-68 10q30-31 57-32l${end + 9} -7 21 8 6 27-19 20-57 9-43-4Z`,
        `url(#${id}-tissue)`,
        "#855340",
        1.35,
      ),
      ...Array.from({ length: 7 }, (_, i) =>
        stroke(
          `M${-62 + i * 2} ${12 + i * 2}Q-33 ${-6 + i * 3} -11 ${-12 + i * 4}T${end} ${-27 + i * 7}`,
          i % 2 ? "#f1bd93" : "#99604b",
          i % 3 ? 1.2 : 2,
        ),
      ),
      fillPath(`M${end} -27q21-8 25 17 6 23-19 33-12-2-13-21Z`, "#aa755c", "#824f45", 1.3),
      ...[
        [-3, -10],
        [7, -12],
        [1, 0],
        [9, 3],
        [-1, 11],
      ].map(([a, b], i) => [
        oval(end + a!, b!, 2.8 + (i % 2), 2.7, i % 2 ? "#d29d79" : "#ddac8a", "#8e5a50"),
        oval(end + a!, b!, 0.9, 0.95, "#9b5a51", "none"),
      ]),
      stroke(`M${end - 7} -20l20 24m-20 -9l14 18m-17-8l11 14`, "#efc58e", 0.65),
      stroke("M-49 17q41-13 68-19", "#d99e78", 2.05),
    ],
    scale,
  );
}

function separateFibres(id: string) {
  return [
    grounding(id, 100, 133, 61),
    ...[-17, -4, 10, 23].map((offset, index) =>
      moved(97, 98 + offset, [
        fillPath(
          `M-57 4q39-18 ${90 + index * 4} -18l9 4 2 10q-63-2-100 9Z`,
          `url(#${id}-tissue)`,
          "#825749",
          1,
        ),
        stroke(`M-55 5q38-14 ${89 + index * 4}-16`, "#f3ba92", 1.05),
        oval(35 + index * 4, -8, 5.6, 6.2, "#d69b78", "#8a5d4d"),
        ...[-3, 0, 3].map((dx) =>
          oval(35 + index * 4 + dx, -7 + dx * 0.25, 0.75, 1.8, "#8f5e50", "none"),
        ),
      ]),
    ),
  ];
}

function sampleDish(id: string) {
  return [
    grounding(id, 196, 148, 111),
    oval(184, 108, 118, 45, "#cad6c5", "#667d72"),
    oval(184, 95, 118, 44, "#e5e8d9", "#81988b"),
    oval(185, 103, 107, 36, `url(#${id}-culture-fluid)`, "#57847b"),
    stroke("M73 96q22-32 89-38m17 84q76 0 115-28", "#f5f2dc", 2.5),
    stroke("M91 119q22 17 58 21m73-5q43-8 65-26", "#a0bcac", 1.1),
    ...[
      [128, 104, 0.82, -26],
      [149, 96, 1.3, -12],
      [167, 113, 1.11, 40],
      [187, 90, 0.8, -22],
      [204, 106, 1.3, 12],
      [222, 97, 0.95, -10],
      [246, 114, 0.8, 35],
      [186, 120, 0.73, -40],
    ].map(([x, y, r, a]) => cell(id, x!, y!, r!, a)),
    whiteLink(264, 160, "Cellules", "M243 153l-18-34"),
  ];
}

function vessel(id: string) {
  return [
    grounding(id, 179, 182, 122),
    surface(id, "M69 172l20-10h186l15 9-14 10H70Z", "soot"),
    stroke("M110 142v24m102-24v24m28-23v24", "#66746d", 6),
    stroke("M110 144v19m101-20v19m29-20v19", "#a4ada3", 2),
    surface(id, "M98 62h131v74q-4 28-64 28t-67-28Z", "steel", 1.45),
    oval(164, 62, 66, 16, paint(id, "steel"), "#5a675e"),
    oval(164, 58, 62, 14, paint(id, "iron"), "#4a5c51"),
    oval(164, 57, 39, 8.5, paint(id, "steel"), "#9aada1"),
    surface(id, "M128 74q33 9 75 0v60q-8 20-38 20t-37-20Z", "glass", 1.7),
    fillPath(
      "M134 104q31 17 63 0v29q-7 17-32 17t-31-15Z",
      `url(#${id}-culture-fluid)`,
      "#57847b",
      1.25,
    ),
    ...Array.from({ length: 8 }, (_, i) =>
      stroke(`M${118 + (i % 2) * 78} ${80 + i * 7}l7 3`, "#c9d7d2", 0.9),
    ),
    stroke("M135 104q28 14 61 0m-61-23v51m55-52v51", "#c9d8bd", 1.25),
    stroke("M161 50v78m-16 0q17 10 34 0", "#d2b893", 3.0),
    stroke("M160 51v75m-11 4q13 5 25 0", "#f1dbad", 1.15),
    ...[
      [141, 117],
      [151, 111],
      [176, 137],
      [187, 119],
      [171, 112],
      [151, 140],
    ].map(([a, b], i) => cell(id, a!, b!, 0.14 + (i % 3) * 0.04, i * 23)),
    surface(id, "M145 44h34v12h-34Z", "steel"),
    surface(id, "M153 30h19l3 5v12h-24V34Z", "iron"),
    ...[107, 128, 199, 220].map((x) => oval(x, 58, 3.6, 2.4, paint(id, "steel"), dark)),
    stroke("M230 70h25v29h-27m-130 18H75V78H55", "#5d6e69", 6.1),
    stroke("M230 70h25v29h-27m-130 18H75V78H55", "#a6bbb0", 2.4),
    stream(58, 78, 74, 78, cold),
    surface(id, "M228 99h28v30h-28Z", "iron"),
    oval(247, 82, 12, 12, paint(id, "cream"), "#6a7467"),
    stroke("M243 84l6-6m-9 3h1m9 1h2", "#66766d", 1.15),
    whiteLink(278, 145, "Milieu", "M256 141l-48-13"),
  ];
}

function assayPaint(id: string) {
  return (
    <defs key="assay-paints">
      {gradient(
        id + "-assay-glass",
        [
          [0, "#eef3df"],
          [0.5, "#abc5af"],
          [1, "#668b85"],
        ],
        true,
      )}
      {gradient(
        id + "-assay-gel",
        [
          [0, "#b6b280"],
          [0.45, "#a7a175"],
          [1, "#888962"],
        ],
        true,
      )}
      {gradient(
        id + "-assay-mould",
        [
          [0, "#c5c39b"],
          [0.55, "#527366"],
          [1, "#3f5550"],
        ],
        true,
      )}
      {gradient(
        id + "-assay-vial",
        [
          [0, "#5b655a"],
          [0.27, "#a6ac90"],
          [0.48, "#e6dfba"],
          [1, "#75795d"],
        ],
        false,
      )}
    </defs>
  );
}

function cultureDish(id: string, x: number, y: number, inhibition: boolean, scale: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 3, 61, 84),
      oval(0, 6, 82, 60, `url(#${id}-assay-glass)`, "#6a867e"),
      oval(0, 0, 82, 60, "#e7ebd4", "#608177"),
      oval(0, 0, 77, 54, `url(#${id}-assay-gel)`, "#8a8d69"),
      oval(0, -1, 73, 51, "none", "#c5c6a3"),
      inhibition && [
        fillPath(
          "M-38 2q-2-15 14-24 18-9 39-4 20 6 24 17 9 18-8 29-16 11-40 9t-29-27Z",
          "#ddc997",
          "#c3b283",
          0.85,
        ),
        fillPath(
          "M-39 2q-2-18 14-25 15-8 36-5 27 5 33 24 5 15-15 26-20 13-43 8t-25-28Z",
          "none",
          "#e5d3a5",
          0.8,
        ),
      ],
      ...Array.from({ length: 105 }, (_, i) => {
        const angle = i * 2.4;
        const radius = Math.sqrt((i + 3) / 108);
        const a = Math.cos(angle) * radius * 70;
        const b = Math.sin(angle) * radius * 49;
        if (inhibition && (a * a) / 43 ** 2 + (b * b) / 33 ** 2 < 1) return null;
        const r = 0.9 + ((i * 11) % 13) * 0.15;
        return oval(
          a,
          b,
          r + 0.25,
          r * 0.76,
          i % 5 ? "#decc8b" : "#bda065",
          i % 7 ? "#ac9765" : "#e8d59a",
        );
      }),
      inhibition && [
        fillPath(
          "M-11-1q-5-7 3-11 5-6 12-4 6-1 8 5 8 1 8 10 3 6-6 11-8 5-16 2-9 2-13-5-2-4 4-8Z",
          `url(#${id}-assay-mould)`,
          "#72877a",
          0.85,
        ),
        ...Array.from({ length: 19 }, (_, i) => {
          const t = i * 2.76,
            x = Math.cos(t) * (4 + (i % 6) * 1.85),
            y = Math.sin(t) * (3 + (i % 5) * 1.5);
          return stroke(
            `M0 -1Q${x * 0.6} ${y * -0.15} ${x} ${y}`,
            i % 2 ? "#aeba94" : "#546f5c",
            0.55,
          );
        }),
      ],
      stroke("M-79-9Q-65-49-18-57m-51 86q23 30 75 29m43-11q25-10 32-37", "#fbf6dd", 2),
      stroke("M-69-26q-5 16-4 24m26 44q-15-8-20-15", "#dee5cb", 0.85),
    ],
    scale,
  );
}

function clinicalVial(id: string) {
  return [
    grounding(id, 253, 169, 53),
    fillPath(
      "M223 99l12-10h36l13 12v54q-6 13-31 13t-30-13Z",
      `url(#${id}-assay-vial)`,
      "#697063",
      1.35,
    ),
    surface(id, "M235 74h35v19q-18 7-35 0Z", "steel"),
    oval(252.5, 74, 17.5, 5.7, paint(id, "steel"), dark),
    stroke("M239 77v10m5-9v10m5-9v10m5-9v10m5-9v10m5-9v10", "#d9d3b9", 1.15),
    fillPath("M226 112q29-5 55 0v33q-26 5-55 0Z", "#eee5ca", "#919273", 1),
    stroke("M231 121h44m-44 5h27m-27 9h38m-39 4h35", "#969572", 1.1),
    block(229, 114, 7, 30, "#799a91", "none", 1),
    stroke("M228 104v9m51-10v8m-50 38q24 7 49 0", "#e7dfbd", 1.6),
  ];
}

export const cellCulturedFood: Study = {
  whiteBackground: true,
  foot: [
    "Un prélèvement fournit des cellules",
    "Le milieu nourrit les cellules",
    "L’organisation donne une texture",
  ],
  draw: (step, id) => [
    cellPaint(id),
    step === 0
      ? sampleDish(id)
      : step === 1
        ? vessel(id)
        : [
            separateFibres(id),
            tissueSlice(id, 247, 104, 0.88),
            stream(167, 102, 185, 102, heat),
            whiteLink(99, 153, "Fibres", "M101 145l-6-21"),
            whiteLink(253, 153, "Tissu", "M251 145l16-24"),
          ],
  ],
};

export const penicillinObservation: Study = {
  whiteBackground: true,
  foot: [
    "Une zone sans croissance visible",
    "La comparaison aide à tester l’effet",
    "De l’observation au médicament",
  ],
  draw: (step, id) => [
    assayPaint(id),
    step === 0
      ? [
          cultureDish(id, 151, 107, true, 1.06),
          whiteLink(272, 69, "Moisissure", "M229 73l-72 31"),
          whiteLink(270, 148, "Zone claire", "M226 144l-43-21"),
        ]
      : step === 1
        ? [
            cultureDish(id, 96, 105, true, 0.82),
            cultureDish(id, 264, 105, false, 0.82),
            whiteLabel(96, 173, "Halo présent"),
            whiteLabel(264, 173, "Comparaison"),
          ]
        : [
            cultureDish(id, 100, 112, true, 0.79),
            clinicalVial(id),
            stream(170, 115, 209, 115, cold),
            whiteLabel(97, 174, "Observation"),
            whiteLabel(254, 183, "Médicament"),
          ],
  ],
};
