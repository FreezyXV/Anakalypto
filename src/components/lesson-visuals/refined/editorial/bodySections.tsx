import {
  type Study,
  block,
  cold,
  dark,
  duct,
  fillPath,
  forest,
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
} from "./art";
import { arrow } from "../../detail100/plate";

const red = "#965a4a",
  blue = "#467181";
const bloodCell = (id: string, x: number, y: number, s: number) => (
  <g key={x + ":" + y} data-blood-cell="true" transform={`translate(${x} ${y}) scale(${s})`}>
    {oval(0, 0, 9, 5.4, paint(id, "ember"), "#865c4b")}
    {oval(0, -0.5, 3.9, 2.1, "#985e49", "#b08a66")}
  </g>
);
function heart(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      duct("M-16-25v-23m31 20V-55", red),
      surface(
        id,
        "M-38-9q1-22 26-26l15 9 14-9q29 1 29 31 1 27-32 57-12 0-27-13Q-35 21-38-9Z",
        "ember",
        1.26,
      ),
      fillPath("M-27-7q14-9 23 4L1 30q-8 9-23-13Z", "#a99791", "#786c64", 1.1),
      fillPath("M7-5q21-8 27 6 3 17-16 42l-5-17-8-25Z", "#c88467", "#8b6753", 0.94),
      stroke("M2-22l2 18 9 28m-43-26q15-5 25 4m7-4q15-7 26-1", "#edc69e", 1.75),
    ],
    s,
  );
}
function lungs(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      ...[-1, 1].map((a) =>
        moved(
          a * 24,
          0,
          [
            surface(id, "M0-22q-14-5-24 17-11 22-3 30 15 6 27-5Z", "copper", 1.02),
            stroke("M-2-6l-11 9-7 11m5-14-5-3", "#dcb18a", 1.12),
          ],
          a === -1 ? 1 : -1,
        ),
      ),
      stroke("M2-32v25l-18 12m18-12L21 5", "#7f8881", 4.9),
    ],
    s,
  );
}
function bone(id: string, x: number, y: number, s: number, plate: boolean) {
  return moved(
    x,
    y,
    [
      surface(
        id,
        "M-37-46q12-11 26-1 8 4 22-1 16-7 24 6 4 17-13 26v44q15 8 13 20-4 11-19 11H-19q-21-5-15-18l11-11v-43q-18-11-14-33Z",
        "cream",
        1.19,
      ),
      stroke("M-20-27q20-15 38 0m-35 15v40m32-42v43m-30 10h28", "#b39a71", 1.35),
      plate && fillPath("M-24-21q25-9 48 0l-3 8q-25-4-43 2Z", "#83a69a", "#547669", 1),
    ],
    s,
  );
}
function skull(id: string, x: number, y: number, s: number, infant: boolean) {
  return moved(
    x,
    y,
    [
      surface(
        id,
        "M-47 21q-20-28-8-48 22-31 64-26 42 1 53 32 10 27-22 46L24 49H-8l-13-19-18 4Z",
        "cream",
        1.27,
      ),
      oval(24, 11, 9.9, 8.1, paint(id, "iron"), dark),
      fillPath("M35 19l9 10-13 1Z", "#8b8363", "#726954", 0.86),
      stroke("M-33 20q22-2 32 18l34 5m-48-4 12 13h23", "#a69573", 1.46),
      stroke("M-15-49l9 9-8 7 11 13-8 10 10 11m-51-18q22-8 36 0", "#9c8f6c", infant ? 3.4 : 1.4),
      infant && fillPath("M-14-43l12 5 4 11-13 12-10-14Z", "#a9c1a7", "#6f8975", 1),
    ],
    s,
  );
}
function villus(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      fillPath(
        "M-56 47q-5-39 16-74 12-22 27-24 30-4 42 38 10 35 26 60Z",
        "#c88f73",
        "#896c56",
        1.26,
      ),
      stroke("M-44 40q0-36 14-59 10-25 21-25 20 9 29 40l14 47", "#edd0a0", 6),
      stroke("M-24 53v-32q0-36 15-40 17 1 17 20v43", "#a36b58", 3.8),
      stroke("M-12 53V9q0-7 8-19M7 22l12 12", "#789982", 4),
      ...[-33, -24, -15, -6, 5, 16, 25].map((a, i) =>
        oval(a, -13 - Math.sin((i / 6) * Math.PI) * 25, 2.7, 3.6, "#99775e"),
      ),
    ],
    s,
  );
}
function lungSac(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      stroke("M-42-40-33-10-9 7", "#8f8168", 13),
      stroke("M-42-40-33-10-9 7", "#d9b48b", 7),
      ...[
        [-18, 9],
        [5, -5],
        [25, 8],
        [18, 29],
        [-8, 32],
      ].map(([a, b]) => oval(a!, b!, 16, 14, paint(id, "copper"), "#947658")),
      stroke("M-40 24q12 34 39 33 31 1 43-39", "#547c80", 8),
      stroke("M-40 23q13 34 39 34 31 1 43-39", "#a8beb2", 3),
    ],
    s,
  );
}
export const bodySections = {
  detailGrowingSkeleton: {
    foot: [
      "Des espaces souples entre certains os",
      "Des jonctions plus fines se dessinent",
      "Le cartilage permet l’allongement",
    ],
    draw: (s, id) => [
      s < 2
        ? [
            skull(id, 152, 110, 1.07, s === 0),
            link(262, 73, s === 0 ? "Fontanelle" : "Suture", "M230 78l-72 6", cold),
          ]
        : [
            bone(id, 160, 109, 1.05, true),
            link(252, 84, "Cartilage", "M218 88l-39 4", forest),
            stream(104, 137, 104, 93, cold),
          ],
    ],
  },
  heartloop: {
    foot: [
      "Le sang revient au cœur droit",
      "Les poumons relient les deux côtés",
      "Le cœur gauche irrigue les organes",
    ],
    draw: (s, id) => [
      heart(id, 181, 111, 1.03),
      lungs(id, 181, 65, 0.51),
      block(139, 153, 86, 18, paint(id, "cream"), dark, 3),
      label(183, 168, "Organes"),
      duct("M141 161H89V109h55", blue, s !== 1),
      duct("M145 128h-31V70h39", blue, s === 1),
      duct("M211 70h37v26h-32", red, s === 1),
      duct("M218 129h59v31h-51", red, s === 2),
      s === 0
        ? [stream(94, 109, 136, 109, blue), label(92, 71, "Retour", cold)]
        : s === 1
          ? [
              stream(116, 70, 151, 70, blue),
              stream(243, 95, 222, 95, red),
              label(266, 62, "Poumons", cold),
            ]
          : [
              stream(263, 160, 228, 160, red),
              stream(101, 109, 136, 109, blue),
              label(276, 100, "Départ", heat),
            ],
    ],
  },
  clotmesh: {
    foot: [
      "Une brèche ouvre la paroi",
      "Les plaquettes forment un bouchon",
      "La fibrine consolide le bouchon",
    ],
    draw: (s, id) => [
      fillPath("M43 97h109l16 14 8-11 27-4h112v60H43Z", "#cca58b", "#8e6b53", 1.3),
      fillPath("M43 109h114l11 13 11-10 22-3h114v34H43Z", "#eed1a9", "#b18668", 1),
      ...[72, 112, 242, 287].map((x, i) => bloodCell(id, x, 127 + (i % 2) * 5, 0.51)),
      s === 0
        ? [
            bloodCell(id, 170, 88, 0.57),
            bloodCell(id, 183, 73, 0.48),
            link(241, 76, "Brèche", "M214 80l-34 20", heat),
          ]
        : [
            ...[
              [159, 99],
              [169, 107],
              [183, 103],
              [194, 98],
              [176, 96],
            ].map(([x, y]) => oval(x!, y!, 5, 4.4, paint(id, "copper"), "#967e56")),
            s === 1
              ? label(234, 75, "Plaquettes", heat)
              : [
                  ...[0, 1, 2, 3, 4].map((i) =>
                    stroke(`M${152 + i * 7} 97q18 ${19 - i * 9} ${44 - i * 6} 11`, "#d0b478", 1.22),
                  ),
                  label(232, 74, "Fibrine", heat),
                ],
          ],
    ],
  },
  pulsewave: {
    foot: [
      "La paroi se distend localement",
      "L’onde se déplace plus que les cellules",
      "On peut sentir l’artère sous la peau",
    ],
    draw: (s, id) => {
      const c = s === 0 ? 100 : 241;
      return s < 2
        ? [
            <path
              key="artery-wall"
              data-pulse-crest={c}
              d={`M42 102H${c - 38}Q${c} 62 ${c + 38} 102H316v46H${c + 38}Q${c} 167 ${c - 38} 148H42Z`}
              fill={paint(id, "copper")}
              stroke="#925e50"
              strokeWidth="1.45"
            />,
            stroke(
              `M47 114H${c - 36}Q${c} 79 ${c + 36} 114H308m-261 22H${c - 41}Q${c} 158 ${c + 39} 136H309`,
              "#ead0a4",
              2,
            ),
            ...[66, 128, 196, 276].map((x, i) => bloodCell(id, x + s * 6, 125 + (i % 2) * 3, 0.61)),
            link(c + s * 14, 67, s === 0 ? "Distension" : "Onde", "M" + c + " 71v13", cold),
          ]
        : [
            fillPath("M61 82q111-21 236 0v66H61Z", "#cca887", "#8f765d", 1.24),
            bone(id, 130, 117, 0.62, false),
            stroke("M92 96q87-12 171-3", "#aa6a55", 10),
            stroke("M90 94q86-11 171-4", "#eab98d", 1.75),
            link(234, 62, "Artère", "M214 65l-21 25", heat),
          ];
    },
  },
  gutabsorption: {
    foot: [
      "Les enzymes fragmentent des molécules",
      "Des molécules traversent la villosité",
      "Sang et lymphe sont deux voies",
    ],
    draw: (s, id) => [
      villus(id, 179, 110, 1.05),
      s === 0
        ? [
            stroke("M104 80l18-9 16 8m-17-3 8-20", "#7d936f", 2.2),
            ...[
              [102, 80],
              [121, 71],
              [139, 77],
              [128, 56],
            ].map(([x, y]) => oval(x!, y!, 5, 5, paint(id, "copper"), dark)),
            label(249, 66, "Découpage", cold),
          ]
        : s === 1
          ? [
              stream(119, 87, 146, 92, forest),
              stream(225, 88, 205, 102, forest),
              label(261, 65, "Paroi", cold),
            ]
          : [
              link(94, 86, "Sang", "M114 91l42 28", heat),
              link(267, 69, "Lymphe", "M243 76l-47 37", forest),
            ],
    ],
  },
  gastricbarrier: {
    foot: [
      "La muqueuse est protégée",
      "Le mucus recouvre les cellules",
      "Le bicarbonate tamponne l’acidité",
    ],
    draw: (s, id) => [
      fillPath("M48 77q61-17 133 0 72-12 131 2v88H48Z", "#bf9274", "#8d6a54", 1.25),
      fillPath(
        "M49 79q61-17 133 0 71-12 129 0v28q-54-12-129-3-78-15-133 1Z",
        "#e5c297",
        "#a38059",
        1,
      ),
      stroke("M49 109q64-14 133 0 63-12 130 1", s === 0 ? "#aaac83" : "#83a498", 5),
      ...Array.from({ length: 13 }, (_, i) =>
        oval(
          59 + i * 19,
          137 + (i % 2) * 5,
          7,
          14,
          paint(id, i % 2 ? "ember" : "copper"),
          "#956c56",
        ),
      ),
      s === 0
        ? label(168, 68, "Contenu acide", heat)
        : s === 1
          ? link(263, 67, "Mucus", "M248 71l-29 37", forest)
          : [
              ...[89, 116, 149, 173].map((x) => oval(x, 103, 3, 3, "#8eb28f", dark)),
              link(247, 67, "Bicarbonate", "M224 72l-63 27", cold),
            ],
    ],
  },
  liverlobule: {
    foot: [
      "Deux vaisseaux apportent du sang",
      "Le sang va vers la veine centrale",
      "La bile gagne les canaux périphériques",
    ],
    draw: (s, id) => {
      const around = [
        [101, 94],
        [139, 66],
        [219, 66],
        [259, 94],
        [222, 149],
        [139, 149],
      ] as const;
      return [
        fillPath("M99 94l39-33h84l39 33-39 59h-84Z", "#caac89", "#8a775c", 1.26),
        oval(181, 109, 15, 13, paint(id, "steel"), dark),
        ...around.map(([a, b], i) => [
          oval(a, b, 7.6, 8, paint(id, i % 2 ? "iron" : "copper"), dark),
          s > 0 &&
            (s === 1
              ? stream(
                  a + (181 - a) * 0.28,
                  b + (109 - b) * 0.28,
                  181 + (a - 181) * 0.27,
                  109 + (b - 109) * 0.27,
                  blue,
                )
              : stream(
                  181 + (a - 181) * 0.26,
                  109 + (b - 109) * 0.26,
                  a + (181 - a) * 0.3,
                  b + (109 - b) * 0.3,
                  forest,
                )),
        ]),
        s === 0
          ? [duct("M53 110h43m-42 15h37", red), label(84, 145, "Arrivées", heat)]
          : label(
              s === 1 ? 179 : 276,
              169,
              s === 1 ? "Veine centrale" : "Canal biliaire",
              s === 1 ? cold : forest,
            ),
      ];
    },
  },
  alveoli: {
    foot: [
      "L’air atteint les alvéoles",
      "O₂ et CO₂ passent en sens opposés",
      "Les globules rouges transportent l’O₂",
    ],
    draw: (s, id) => [
      lungSac(id, 158, 104, 1.23),
      s === 0
        ? [stream(103, 60, 130, 101, forest), link(246, 70, "Alvéole", "M220 76l-38 30", cold)]
        : s === 1
          ? [
              stream(161, 122, 158, 156, red),
              stream(194, 145, 192, 117, blue),
              label(113, 149, "O₂", heat),
              label(231, 128, "CO₂", cold),
            ]
          : [
              bloodCell(id, 225, 142, 0.54),
              bloodCell(id, 259, 132, 0.63),
              stream(266, 133, 292, 117, red),
              label(246, 89, "O₂ transporté", heat),
            ],
    ],
  },
  detailAltitudeLung: {
    foot: [
      "La proportion d’oxygène change peu",
      "La pression d’oxygène diminue",
      "L’adaptation peut être progressive",
    ],
    draw: (s, id) => [
      fillPath(
        "M49 151l34-28 25 11 43-61 25 20 23-28 35 48 64 34v17H49Z",
        "#a4aa85",
        "#758b70",
        1.03,
      ),
      stroke("M134 97l17-24 25 20m9-11 14-17 20 27", "#d9d6ae", 1.8),
      lungs(id, 80, 122, 0.64),
      lungs(id, 253, s === 0 ? 108 : 91, 0.7),
      s === 0
        ? [label(82, 71, "O₂", cold), label(257, 61, "O₂", cold)]
        : s === 1
          ? [stream(270, 115, 270, 145, heat), label(250, 64, "Pression moindre", cold)]
          : [
              stroke("M127 132q31-31 80-25", "#c0ba8b", 2, "4 3"),
              label(160, 57, "Adaptation", forest),
            ],
    ],
  },
  dialyser: {
    foot: [
      "Le sang et le dialysat contre-circulent",
      "Des solutés traversent la membrane",
      "Un gradient de pression retire de l’eau",
    ],
    draw: (s, id) => [
      surface(id, "M54 81l16-10h221l15 12v68l-15 12H54Z", "iron", 1.3),
      surface(id, "M58 87h232v64H58Z", "glass", 0.96),
      ...[102, 119, 136].map((y) => (
        <g key={y} data-hollow-fibre={y}>
          {stroke(`M57 ${y}h232`, "#8d6552", 10.9)}
          {stroke(`M58 ${y}h230`, "#e2b696", 8.9)}
        </g>
      )),
      <g key="filter-blood" data-filter-fluid="blood">
        {arrow(30, 119, 52, 119, red)}
        {arrow(304, 119, 327, 119, red)}
      </g>,
      <g key="filter-dialysate" data-filter-fluid="dialysate">
        {arrow(260, 83, 222, 83, blue)}
        {arrow(152, 153, 109, 153, blue)}
      </g>,
      ...[
        [86, 102],
        [127, 119],
        [176, 136],
        [217, 102],
        [262, 119],
      ].map(([x, y]) => bloodCell(id, x!, y!, 0.5)),
      s === 0
        ? label(183, 63, "Contre-courant", cold)
        : [
            stream(174, 117, 174, 90, forest),
            ...[170, 185, 200].map((x, i) =>
              oval(x, 94 + (i % 2) * 5, 2.8, 2.8, s === 1 ? "#ad8559" : "#92b0a6"),
            ),
            label(179, 62, s === 1 ? "Solutés" : "Eau", cold),
          ],
    ],
  },
  editionCellCycleControl: {
    foot: [
      "Des signaux contrôlent la division",
      "Certaines réponses peuvent changer",
      "Une population peut s’accumuler",
    ],
    draw: (s, id) => [
      panel(id, 44, 57, 272, 111, "glass"),
      ...Array.from({ length: s === 2 ? 11 : s === 1 ? 4 : 2 }, (_, i) => {
        const x = 96 + (i % 5) * 34 + (s === 2 && i > 5 ? 6 : 0),
          y = 103 + Math.floor(i / 5) * 18 + (i % 2) * 7;
        return [
          oval(x, y, 16, 12, paint(id, i % 3 ? "cream" : "copper"), "#708571"),
          oval(x + 2, y, 5, 4, "#9c8a69", "#6e7158"),
        ];
      }),
      s < 2 && stream(239, 112, 283, 112, s === 0 ? forest : heat),
      label(224, 82, ["Contrôle", "Réponse altérée", "Accumulation"][s]!, cold),
    ],
  },
} satisfies Record<string, Study>;
