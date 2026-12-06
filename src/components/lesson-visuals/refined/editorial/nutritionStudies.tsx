import {
  type Study,
  type TransportTone,
  cold,
  dark,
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
} from "./art";
import { produce } from "./foodOrigins";

export function plateFood(id: string, x: number, y: number, s: number, kind: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 31, 59),
      oval(0, -1, 55, 38, paint(id, "cream"), "#938160"),
      oval(0, -1, 43, 30, "none", "#b6aa7f"),
      produce(id, -21, -2, 0.57, kind === 3 ? "grain" : "greens"),
      produce(id, 15, 5, 0.51, kind === 1 ? "grain" : "carrot"),
      kind !== 2
        ? oval(23, -16, 17, 9, paint(id, kind === 1 ? "cream" : "ember"), "#987553")
        : produce(id, 24, -16, 0.45, "grain"),
      stroke("M-41 14q36 21 75 1", "#e0d4a8", 1.6),
    ],
    s,
  );
}
export function microbe(
  id: string,
  x: number,
  y: number,
  s: number,
  tone: TransportTone = "ember",
  angle = 0,
) {
  return moved(
    x,
    y,
    [
      <g key="organism" transform={`rotate(${angle})`}>
        {surface(id, "M-14 0q0-7 7-7H9q8 0 8 7t-8 7H-7q-7 0-7-7Z", tone, 0.91)}
        {stroke("M-9-2q10-3 19 0M15-3q13-5 12 4m-40-6q-9-7-12-3", "#9a8664", 1.15)}
        {[-6, 1, 7].map((a) => (
          <circle key={a} cx={a} cy="2" r="1.1" fill="#76604c" />
        ))}
      </g>,
    ],
    s,
  );
}
function molecularChain(id: string, x: number, y: number, s: number, kind: number) {
  return moved(
    x,
    y,
    [
      stroke(kind === 0 ? "M-38 9-18-9l18 15 20-13 18 15" : "M-34 0h20m26 0h21", "#72917b", 3.1),
      ...(kind === 0
        ? [
            [-36, 9],
            [-18, -9],
            [0, 6],
            [20, -7],
            [38, 8],
          ]
        : [
            [-32, 0],
            [31, 0],
          ]
      ).map(([a, b], i) =>
        oval(a!, b!, 8.8, 8.6, paint(id, i % 2 ? "copper" : "glass"), "#65755d"),
      ),
      kind === 2 && stream(-11, 16, 14, 16, heat),
    ],
    s,
  );
}
function bowel(id: string, x: number, y: number, scale: number, highlight: boolean) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 51, 73),
      stroke("M-36 42V-26q0-11 13-11h54q13 0 13 11v57q0 10-10 10H10v20", "#765845", 16),
      stroke(
        "M-36 42V-26q0-11 13-11h54q13 0 13 11v57q0 10-10 10H10v20",
        paint(id, highlight ? "ember" : "copper"),
        12.8,
      ),
      stroke(
        "M-22-17q35-20 52-7 9 6-4 11l-41 2q-12 2-4 9l43 2q9 3 2 10l-42-1q-12 4-4 11l45 2",
        "#b78369",
        7.2,
      ),
      stroke("M-34-25h67m-63 58q-12-25-4-52M35-27q8 18 7 51", "#e3b792", 1.4, "4 3"),
    ],
    scale,
  );
}
export function eyeSection(id: string, x: number, y: number, scale: number, marked: boolean) {
  return moved(
    x,
    y,
    [
      grounding(id, 3, 54, 86),
      fillPath("M43-15l49-7 5 38-46 13Z", "#b99f7b", "#816d58", 1.2),
      surface(id, "M-61-19q15-32 49-34 51-1 66 42 16 50-28 67-51 17-83-23L-70 3Z", "cream", 1.35),
      fillPath(
        "M-52-18q30-26 63-20 43 12 39 48-5 35-35 41-41 7-67-27Z",
        "#ac9880",
        "#80745a",
        0.97,
      ),
      fillPath("M-58-21q-27 21-11 42l16 8 5-17-4-15Z", "#b3cec0", "#5e837c", 1),
      oval(-42, 4, 10, 22, paint(id, "glass"), cold),
      stroke("M9-39q51 10 42 55-4 23-34 36", "#cd936b", 2.65),
      marked && [oval(43, 14, 5.4, 5.4, "#d0a351", heat), stroke("M41 14h-28", "#e1cc9a", 1.1)],
    ],
    scale,
  );
}
function dental(id: string, s: number) {
  return [
    grounding(id, 177, 169, 84),
    fillPath("M108 132q66-17 146 0v34H108Z", "#b17d64", "#896a53", 0.98),
    surface(
      id,
      "M133 62q17-13 34-6l13 5 15-7q31-3 36 26 1 18-16 41l-8 39q-8 13-12-1l-10-31-9-5-15 6-8 26q-6 14-12-1l-10-35Q103 82 133 62Z",
      "cream",
      1.28,
    ),
    fillPath(
      "M139 71q15-7 42 0 22-10 37 8 7 16-12 35l-8 31-10-26-8-8-15 6-12 27-7-31q-22-21-7-42Z",
      "#c79b70",
      "#947953",
      1.02,
    ),
    stroke("M166 97q13-13 26 0-11 16-14 35l-5-22-7-12Z", "#a96f57", 1.8),
    s === 0
      ? link(259, 69, "Émail", "M235 75l-21 1", cold)
      : s === 1
        ? [
            ...[137, 174, 208].map((a) => stream(a, 43, a, 59, heat)),
            label(255, 78, "Acides", heat),
          ]
        : [
            stream(108, 84, 126, 84, forest),
            stream(239, 95, 265, 94, heat),
            label(268, 69, "Minéraux", cold),
          ],
  ];
}
function bone(id: string, x: number, y: number, scale: number, dense: boolean) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 34, 94),
      surface(
        id,
        "M-80-9q-10-12 0-23 15-11 29 4h105q15-14 29-3 10 10 0 24 11 12-1 23-14 12-28-2H-52q-14 13-27 4-12-11-1-27Z",
        "cream",
        1.26,
      ),
      fillPath("M-56-16H57l13 7-15 13H-54l-16-9Z", "#ae9774", "#7c7257", 1),
      stroke("M-59-21H53m-111 33H51", "#e1d1a3", 1.33),
      ...Array.from({ length: dense ? 28 : 17 }, (_, i) =>
        oval(
          -55 + ((i * 23) % 114),
          -14 + ((i * 9) % 17),
          1.85,
          1.5,
          i % 2 ? "#e5cb9a" : "#856e51",
        ),
      ),
    ],
    scale,
  );
}
function capsulePack(
  id: string,
  x: number,
  y: number,
  s: number,
  tone: TransportTone,
  type: number,
) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 44, 40),
      surface(id, "M-36-30l10-10h52l12 11v62l-8 9h-66Z", tone, 1.15),
      surface(id, "M-36-28h72v59h-72Z", "cream", 0.93),
      stroke(
        "M-26-16h40m-40 9h50m-50 8h35m-35 12h47m-47 6h35",
        "#978a68",
        1.35,
        type === 2 ? "4 2" : undefined,
      ),
      type === 1 && fillPath("M-28 2h55v13h-55Z", "#ae9a64", "#93815c", 1),
      stroke("M-32-37h61m-55 72h54", "#ccc299", 1.28),
    ],
    s,
  );
}
export const nutritionStudies = {
  detailWaterBalance: {
    naturalist: true,
    foot: ["Boissons et aliments apportent de l’eau", "Respiration, sueur et urine en éliminent"],
    draw: (s, id) => [
      ...(s === 0
        ? [
            surface(id, "M61 79h61l-7 78H69Z", "glass", 1.4),
            oval(91.5, 79, 31, 5, paint(id, "glass"), "#506f83", 1.2),
            fillPath("M67 103q24 6 50 0l-5 50H73Z", "#9bc9dd", "#628fa4", 1.03),
            stroke("M74 94l4 55m23-42q9 0 15-2m-42 45h37", "#e8f4fa", 1.75),
            ...[112, 120, 128, 136].map((y, i) =>
              stroke(`M${i % 2 ? 109 : 103} ${y}h9`, "#58839b", 0.95),
            ),
            plateFood(id, 228, 122, 1.14, 0),
            stroke("M168 149q31 21 87 18 42-3 54-22", "#b0a185", 1.25),
            link(79, 170, "Boissons", "M83 154l6-36", cold),
            link(247, 181, "Aliments", "M248 167l-13-31", forest),
          ]
        : [
            surface(
              id,
              "M155 142l14-37-4-23q-6-20 11-27 21-7 28 15l-4 24 11 15 17 20 18 15-11 13-27-13-5 25h-47l-3-31-18 17-11-6Z",
              "cream",
              1.15,
            ),
            stroke("M175 88l17-4m-15 19q13 6 23-5m-6 12 3 49m-37-20 16 21", "#9f8a73", 1.1),
            fillPath(
              "M179 106q-15 0-19 21-1 12 15 6l4-16Zm6 1q14-5 20 12 5 15-10 15l-7-11Z",
              "#bb756e",
              "#985755",
              1.05,
            ),
            stroke("M182 98v20m0-2-9 5m9-5 12 4", "#e5ae9e", 1.5),
            fillPath(
              "M171 141q-9-5-10 7-1 8 7 8 6-2 2-7l2-4Zm18 0q7-5 12 3 2 10-7 11-6-3-3-8l-3-3Z",
              "#9f6455",
              "#814c44",
              1.05,
            ),
            stroke("M169 153q4 9 10 8l5 8m11-15q-4 6-12 8", "#b07154", 1.05),
            stream(207, 87, 251, 73, cold),
            stream(222, 128, 270, 120, cold),
            stream(179, 162, 136, 172, cold),
            label(276, 65, "Respiration", cold),
            label(286, 118, "Sueur", cold),
            label(103, 173, "Urine", cold),
          ]),
    ],
  },
  detailThirstSignal: {
    foot: [
      "Moins d’eau, davantage de concentration",
      "Le cerveau participe au signal de soif",
      "Les premières gorgées modifient le signal",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            panel(id, 62, 66, 234, 92, "glass"),
            ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
              oval(85 + i * 23, 108 + (i % 2) * 9, 5, 5, paint(id, "copper"), heat),
            ),
            label(191, 148, "Solutés rapprochés", heat),
          ]
        : [
            fillPath(
              "M89 127q-17-24 5-45 3-24 31-27 22-13 48 8 27 2 37 25 2 25-27 39l1 28h-30l-8-22Z",
              "#cdb49a",
              "#836e58",
              1.25,
            ),
            stroke(
              "M104 82q22-16 41 4t34-8m-76 26q23-20 44 5m0-29q17-24 25-13m-18 57q8-15 26-13",
              "#9a735a",
              1.4,
            ),
            oval(155, 113, 7, 7, paint(id, "ember"), dark),
            s === 1
              ? link(265, 83, "Signal central", "M223 88l-65 20", cold)
              : [
                  tank(id, 249, 99, 46, 55, "glass", 0.65),
                  stream(248, 111, 211, 109, cold),
                  label(264, 69, "Gorgée", cold),
                ],
          ],
    ],
  },
  dietfibre: {
    foot: [
      "Des fibres résistent à la digestion",
      "Des microbes fermentent certaines fibres",
      "Des produits peuvent nourrir des cellules",
    ],
    draw: (s, id) => [
      bowel(id, 112, 108, 0.99, s > 0),
      molecularChain(id, 253, s === 0 ? 95 : 75, 0.78, 0),
      s === 0
        ? label(250, 137, "Fibres", cold)
        : s === 1
          ? [
              microbe(id, 246, 116, 1, "ember", -12),
              microbe(id, 274, 141, 0.87, "copper", 16),
              label(204, 157, "Fermentation", forest),
            ]
          : [
              panel(id, 208, 107, 108, 51, "glass"),
              ...[226, 245, 266, 284].map((a) => oval(a, 131, 5, 5, paint(id, "copper"), dark)),
              label(265, 164, "Produits", cold),
            ],
    ],
  },
  editionFibreColon: {
    foot: [
      "Le prébiotique fournit un substrat",
      "Le probiotique apporte des microbes",
      "Substrat et organismes sont distincts",
    ],
    draw: (s, id) => [
      s !== 1 && molecularChain(id, s === 0 ? 159 : 102, 105, 1, 0),
      s !== 0 && [
        microbe(id, s === 1 ? 164 : 242, 103, 1.25, "ember", 18),
        microbe(id, s === 1 ? 214 : 286, 123, 0.94, "copper", -17),
      ],
      s === 0
        ? label(176, 153, "Substrat", cold)
        : s === 1
          ? label(185, 150, "Organismes vivants", forest)
          : [
              stroke("M178 63v98", "#a49d78", 1.1, "4 3"),
              label(104, 148, "Substrat", cold),
              label(248, 148, "Organismes", forest),
            ],
    ],
  },
  detailMineralBinding: {
    foot: [
      "Un grain contient plusieurs composés",
      "Des minéraux peuvent s’associer",
      "Les composés du repas interagissent",
    ],
    draw: (s, id) => [
      s === 0
        ? [produce(id, 161, 109, 1.51, "grain"), link(248, 76, "Grains", "M224 80l-46 18", cold)]
        : s === 1
          ? [
              molecularChain(id, 156, 107, 1.15, 0),
              ...[188, 226, 257].map((x, i) =>
                oval(x, 110 + i * 9, 8, 8, paint(id, "copper"), dark),
              ),
              label(248, 66, "Minéraux", heat),
              label(112, 155, "Phytates", cold),
            ]
          : [plateFood(id, 177, 111, 1.38, 3), link(257, 75, "Repas", "M248 81l-29 20", forest)],
    ],
  },
  carrotVision: {
    foot: [
      "La carotte fournit du bêta-carotène",
      "Un dérivé de la vitamine A agit dans l’œil",
      "Voir demande un signal lumineux",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            produce(id, 125, 111, 1.16, "carrot"),
            surface(id, "M205 94q28-23 64 6-27 39-64-6Z", "ember", 1.03),
            link(249, 65, "Pigment", "M251 69l-12 24", heat),
          ]
        : [
            eyeSection(id, 173, 111, 0.98, true),
            s === 1
              ? link(278, 76, "Rétine", "M254 81l-44 25", heat)
              : [stream(65, 106, 113, 106, heat), label(75, 78, "Lumière", cold)],
          ]),
    ],
  },
  detailMicroNutrients: {
    foot: [
      "B et C se dissolvent dans l’eau",
      "A, D, E et K sont liposolubles",
      "Fer et calcium sont des minéraux",
    ],
    draw: (s, id) => [
      s < 2
        ? [
            tank(id, 65, 81, 62, 69, s === 0 ? "glass" : "copper", 0.73),
            molecularChain(id, 230, 110, 1.13, s === 0 ? 1 : 0),
            label(96, 61, s === 0 ? "Eau" : "Matière grasse", cold),
            label(236, 152, s === 0 ? "B · C" : "A · D · E · K", heat),
          ]
        : [
            panel(id, 66, 67, 231, 83, "cream"),
            oval(120, 105, 22, 22, paint(id, "iron"), dark),
            oval(235, 105, 22, 22, paint(id, "steel"), dark),
            label(120, 111, "Fe"),
            label(236, 111, "Ca"),
            label(121, 145, "Fer", cold),
            label(236, 145, "Calcium", cold),
          ],
    ],
  },
  detailToothFood: {
    foot: [
      "L’émail recouvre la couronne",
      "L’acidité peut retirer des minéraux",
      "La surface échange avec son milieu",
    ],
    draw: (s, id) => dental(id, s),
  },
  detailBoneMatrix: {
    foot: [
      "Matrice et minéraux composent le tissu",
      "La phase minérale apporte de la rigidité",
      "La vitamine D favorise l’absorption",
    ],
    draw: (s, id) => [
      s < 2
        ? [
            bone(id, 169, 115, 1.2, s === 1),
            link(252, 72, s === 0 ? "Matrice" : "Minéraux", "M245 77l-43 23", cold),
          ]
        : [
            bowel(id, 93, 107, 0.61, false),
            bone(id, 242, 113, 0.64, true),
            stream(132, 107, 177, 107, cold),
            label(148, 70, "Calcium", cold),
            label(242, 155, "Tissu osseux", heat),
          ],
    ],
  },
  detailRetinaNutrients: {
    foot: ["La rétine tapisse le fond de l’œil", "Des pigments se trouvent dans la macula"],
    draw: (s, id) => [
      eyeSection(id, 117, 114, 0.98, s === 1),
      s === 0
        ? link(247, 79, "Rétine", "M222 84l-60 27", cold)
        : [
            oval(265, 114, 39, 34, paint(id, "ember"), heat),
            oval(265, 114, 11, 9, "#c29e5c", "#866246"),
            stroke("M238 101q12 16 28 12t28 7m-31-22 2 28", "#e2c085", 1.5),
            link(262, 66, "Macula", "M260 71l4 30", cold),
          ],
    ],
  },
  lactase: {
    foot: [
      "Le lactose relie deux unités",
      "La lactase peut les séparer",
      "Une partie peut gagner le côlon",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            molecularChain(id, 178, 104, 1.32, 1),
            stroke("M174 103h10", "#a67a56", 3),
            label(182, 153, "Lactose", cold),
          ]
        : s === 1
          ? [
              molecularChain(id, 175, 102, 1.22, 2),
              surface(id, "M150 65q27-17 51 0l-3 19-22-9-23 11Z", "steel", 1.02),
              label(177, 57, "Lactase", cold),
            ]
          : [
              bowel(id, 129, 105, 1, true),
              microbe(id, 256, 107, 1.15, "copper", -18),
              microbe(id, 231, 137, 0.85),
              label(255, 67, "Fermentation", heat),
            ],
    ],
  },
  editionMediterraneanTable: {
    foot: [
      "Les végétaux forment la base",
      "Huile d’olive et autres aliments possibles",
      "Les repas varient dans la durée",
    ],
    draw: (s, id) => [
      plateFood(id, s === 2 ? 101 : 145, 116, 1.02, s === 0 ? 2 : 1),
      s === 0
        ? link(259, 76, "Végétaux", "M235 82l-47 22", forest)
        : s === 1
          ? [tank(id, 235, 77, 50, 74, "copper", 0.68), label(263, 164, "Huile d’olive", heat)]
          : [
              plateFood(id, 251, 116, 1.05, 3),
              stroke("M162 108h31", "#9a8b66", 1.4, "4 3"),
              label(179, 63, "Deux repas", cold),
            ],
    ],
  },
  editionPlantTable: {
    foot: [
      "Deux repas, deux compositions",
      "Les aliments végétaux peuvent varier",
      "La vitamine B12 demande une attention",
    ],
    draw: (s, id) => [
      plateFood(id, 99, 115, 1, s === 0 ? 1 : 2),
      plateFood(id, 254, 114, 1, s === 0 ? 2 : 3),
      s === 0
        ? [label(96, 158, "Végétarien", cold), label(253, 158, "Végétalien", forest)]
        : s === 1
          ? [stream(154, 111, 199, 111, forest), label(178, 62, "Variété", cold)]
          : [panel(id, 147, 55, 64, 32, "cream"), label(178, 79, "B12", heat)],
    ],
  },
  editionMorningMeal: {
    foot: [
      "Le repas peut apporter divers nutriments",
      "Les apports se répartissent sur la journée",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            plateFood(id, 169, 109, 1.25, 1),
            produce(id, 263, 110, 0.66, "apple"),
            label(199, 163, "Un repas", cold),
          ]
        : [
            ...[76, 177, 279].map((x, i) => plateFood(id, x, 112, 0.74, i)),
            stroke("M50 151h260", "#968561", 1.43, "4 3"),
            label(179, 170, "Journée", cold),
          ],
    ],
  },
  detailScoreLabel: {
    foot: [
      "Comparer des produits d’une famille",
      "Le score résume des caractéristiques",
      "Les ingrédients complètent la lecture",
    ],
    draw: (s, id) => [
      capsulePack(id, 113, 113, 1.18, "glass", s),
      capsulePack(id, 248, 111, 1.18, "copper", s),
      s === 1
        ? [label(114, 137, "B", forest), label(249, 137, "D", heat)]
        : s === 2
          ? [link(175, 69, "Ingrédients", "M157 75l-42 21m73-21 51 20", cold)]
          : label(181, 63, "Même famille", cold),
    ],
  },
} satisfies Record<string, Study>;
