import {
  type Study,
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
  tile,
} from "./art";
import { produce, soilSlice, sprig } from "./foodOrigins";
import { microbe } from "./nutritionStudies";
import { headProfile } from "./mindAndNerves";
import { printedPage } from "./mediaWorkshop";

function body(id: string, x: number, y: number, s: number, lying = false) {
  return moved(
    x,
    y,
    [
      <g key="profile" transform={`rotate(${lying ? 90 : 0})`}>
        {oval(0, -53, 11, 12, paint(id, "cream"), "#817158")}
        {fillPath("M-7-56q-4-9 7-13 8 4 10 11-10-4-17 2Z", "#77674f", "#74664f", 0.9)}
        {stroke("M-6 9l-8 32-7 7m27-39 9 31 7 7", "#896f55", 8)}
        {surface(id, "M-16-37l9-5H8l12 11 1 27-7 21H-13l-3-27-12 17-5-9 13-23Z", "glass", 1.13)}
        {stroke("M-8-34q7 11 16 0m-9 10v30M20-28 31-3l-9 9", "#d9c6a0", 2.2)}
      </g>,
    ],
    s,
  );
}
function scope(id: string, x: number, y: number, s: number, soft = false) {
  return moved(
    x,
    y,
    [
      duct("M-24-39v25q0 20 22 20t19-20v-27", cold),
      duct("M-3 6v20q5 19 29 16 17-4 18-18", soft ? forest : cold),
      oval(44, 17, 10, 10, paint(id, "steel"), dark),
      oval(44, 17, 7, 6, paint(id, "iron"), dark),
      stroke("M-27-42v6m48-6v8", "#b4c8a7", 5),
    ],
    s,
  );
}
function deck(id: string, s: number) {
  return [
    fillPath("M42 136q134-18 275 0v27H42Z", "#7b9693", "#607c75", 1),
    surface(id, "M61 114h185l-19 33H80Z", "copper", 1.24),
    stroke("M67 121h170m-158 11h151m-35-19V55m-68 61V70", "#d9c39a", 1.62),
    fillPath("M130 69l17 35-43 0Zm67-14v50h-34Z", "#d9ceb1", "#8e8f72", 1.09),
    stroke("M148 70q15 18 4 33m41-43h-32", "#b3a888", 1.33),
    ...(s === 2 ? [produce(id, 281, 117, 0.76, "apple"), label(262, 74, "Agrumes", heat)] : []),
  ];
}
function trial(id: string, s: number, mode: "lind" | "blind" | "placebo" | "phases") {
  return [
    panel(id, 45, 57, 269, 109, "cream"),
    ...[89, 137, 210, 260].map((a, i) =>
      body(id, a, 119, 0.45, s === 2 && mode === "lind" && i < 2),
    ),
    stroke("M178 66v91", "#a19975", 1.59, "5 4"),
    ...(mode === "blind" && s === 1
      ? [
          surface(id, "M151 92h54v47h-54Z", "iron", 1.15),
          stroke("M162 92V82q16-19 31 0v10", "#9eaf94", 2.45),
          label(178, 155, "Attribution masquée", cold),
        ]
      : mode === "placebo" && s === 2
        ? [
            oval(117, 94, 7, 7, paint(id, "copper"), dark),
            oval(236, 96, 7, 7, paint(id, "copper"), dark),
            label(180, 155, "Plusieurs causes", cold),
          ]
        : [
            label(109, 155, "Groupe A", cold),
            label(244, 155, "Groupe B", heat),
            s === 2 && stream(141, 78, 219, 78, forest),
          ]),
  ];
}
export const labEvidence = {
  quorumlight: {
    foot: [
      "À faible densité, le signal reste diffus",
      "Le signal peut s’accumuler",
      "Un seuil peut déclencher la lumière",
    ],
    draw: (s, id) => [
      panel(id, 43, 56, 274, 110, "soot"),
      ...Array.from({ length: s === 0 ? 4 : 11 }, (_, i) =>
        microbe(
          id,
          69 + (i % 6) * 38,
          86 + Math.floor(i / 6) * 38 + (i % 2) * 9,
          0.51,
          s === 2 ? "cream" : "steel",
          i * 13,
        ),
      ),
      ...Array.from({ length: s === 0 ? 5 : 19 }, (_, i) =>
        oval(
          61 + ((i * 43) % 225),
          81 + ((i * 13) % 67),
          s === 2 ? 2.5 : 1.4,
          s === 2 ? 2.5 : 1.4,
          s === 2 ? "#d9d59e" : "#91aa89",
        ),
      ),
      label(176, 154, ["Signal diffus", "Signal plus concentré", "Lumière"][s]!, cold),
    ],
  },
  detailMaterialAxes: {
    foot: [
      "L’origine biologique décrit la matière",
      "Le milieu influence la dégradation",
      "Composter exige des conditions",
    ],
    draw: (s, id) => [
      tile(id, 44, 142, 269, 24, "iron", 10),
      tile(id, 172, 111, 107, 28, s === 0 ? "cream" : "glass", 13),
      s === 0
        ? [
            sprig(id, 87, 127, 0.83),
            stream(121, 104, 171, 104, forest),
            label(230, 67, "Matière", cold),
          ]
        : s === 1
          ? [soilSlice(id, 126, 126, 0.46), link(254, 68, "Milieu", "M231 74l-23 36", forest)]
          : [
              surface(id, "M89 83l9-9h55l14 9v64H89Z", "copper", 1.09),
              stroke("M97 96h62m-56 14h48m-49 10h43", "#dbc08a", 1.53),
              label(254, 69, "Conditions", heat),
            ],
    ],
  },
  ultrasoundecho: {
    foot: [
      "La sonde émet une impulsion",
      "Les interfaces renvoient des échos",
      "Le temps sert à estimer la profondeur",
    ],
    draw: (s, id) => [
      surface(id, "M47 91h238v26H47Z", "copper", 1.07),
      surface(id, "M47 117h238v22H47Z", "cream", 0.99),
      surface(id, "M47 139h238v19H47Z", "glass", 0.91),
      surface(id, "M104 63l8-16h40l7 18-9 30h-37Z", "steel", 1.17),
      stroke("M111 88h39m10 29q61-9 115 0m-116 21q58-8 118 0", "#b09a71", 1.4),
      s === 0
        ? [stream(130, 94, 130, 128, forest), label(244, 69, "Impulsion", cold)]
        : s === 1
          ? [
              stream(119, 96, 119, 130, cold),
              stream(145, 133, 145, 97, heat),
              label(244, 72, "Échos", heat),
            ]
          : [stroke("M218 93h22v45h-22", "#819d84", 2), label(246, 71, "Profondeur", cold)],
    ],
  },
  detailListeningTube: {
    foot: [
      "Un tube creux peut transmettre le son",
      "Le principe existe sous une forme rigide",
      "Le pavillon capte les vibrations",
    ],
    draw: (s, id) => [
      headProfile(id, 251, 111, 0.91, 0),
      s < 2
        ? [
            surface(
              id,
              s === 0 ? "M61 117l132-24 7 18-134 22Z" : "M67 114l31-17 106-7 2 16-110 13-20 8Z",
              s === 0 ? "cream" : "steel",
              1.22,
            ),
            stroke("M69 126l123-24", "#a0b394", 2.05),
            label(104, 76, s === 0 ? "Rouleau" : "Tube", cold),
          ]
        : [
            scope(id, 118, 103, 1.06, true),
            stroke("M177 145q30 6 43-21", "#99b39a", 1.8, "4 3"),
            label(101, 64, "Pavillon", cold),
          ],
    ],
  },
  detailPhysicalExam: {
    foot: [
      "Ce que dit le patient donne un contexte",
      "L’aspect et le mouvement sont observés",
      "Le contact apporte d’autres indices",
      "Des sons du corps peuvent être entendus",
    ],
    draw: (s, id) => [
      body(id, 135, 113, 0.91),
      body(id, 225, 111, 0.85),
      ...(s === 0
        ? [stroke("M159 77q18-11 39-3", "#78947a", 1.72, "5 3"), label(265, 67, "Récit", cold)]
        : s === 1
          ? [oval(134, 94, 26, 17, "none", "#86a286"), label(264, 61, "Observation", cold)]
          : s === 2
            ? [stream(199, 113, 159, 113, heat), label(253, 63, "Contact", heat)]
            : [scope(id, 175, 117, 0.48, true), label(247, 62, "Auscultation", cold)]),
    ],
  },
  detailImagingSlice: {
    foot: [
      "Une projection superpose les tissus",
      "Le scanner reconstruit des coupes",
      "L’échographie reçoit des échos",
      "Le champ et les ondes servent à l’IRM",
    ],
    draw: (s, id) => [
      tile(id, 51, 142, 261, 21, "iron", 11),
      body(id, 169, 115, 0.75, true),
      ...(s === 0
        ? [
            panel(id, 251, 66, 56, 74, "soot"),
            stream(70, 87, 129, 87, heat),
            label(109, 62, "Rayons X", cold),
          ]
        : s === 1
          ? [
              oval(186, 102, 59, 54, "none", "#809e8d"),
              oval(186, 102, 53, 48, "none", "#5e8b7f"),
              label(251, 56, "Coupe", cold),
            ]
          : s === 2
            ? [
                surface(id, "M176 64h43l5 19h-48Z", "steel", 1.03),
                stream(193, 82, 193, 114, forest),
                stream(210, 114, 210, 88, heat),
                label(264, 62, "Échos", cold),
              ]
            : [
                surface(id, "M215 66l10-10h65l17 12v74h-92Zm25 14v48h42V80Z", "iron", 1.09),
                stroke("M72 96q111-31 212 1", "#8db39c", 2, "5 3"),
                label(161, 65, "Champ", cold),
              ]),
    ],
  },
  editionLindTrial: {
    foot: [
      "Le scorbut touchait les marins",
      "De petits groupes reçoivent des soins",
      "Le groupe des agrumes s’améliore",
    ],
    draw: (s, id) =>
      s === 1
        ? trial(id, s, "lind")
        : [
            ...deck(id, s),
            s === 0 ? label(248, 69, "En mer", cold) : stream(238, 113, 258, 113, forest),
          ],
  },
  editionBlindTrial: {
    foot: [
      "Les participants sont répartis",
      "L’attribution peut être masquée",
      "La comparaison suit un plan établi",
    ],
    draw: (s, id) => trial(id, s, "blind"),
  },
  editionPlaceboTrial: {
    foot: [
      "Le contexte peut modifier le ressenti",
      "Le placebo sert parfois de référence",
      "Une amélioration a plusieurs causes",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            body(id, 115, 112, 0.92),
            body(id, 234, 113, 0.88),
            stroke("M143 89q28-16 57 0", "#9e976b", 1.66, "4 3"),
            label(180, 61, "Contexte", cold),
          ]
        : trial(id, s, "placebo"),
  },
  editionHandWashingHistory: {
    foot: [
      "Deux maternités sont comparées",
      "Le nettoyage des mains est introduit",
      "La mortalité baisse dans ce service",
    ],
    draw: (s, id) => [
      s === 0
        ? [...trial(id, 0, "phases"), label(175, 81, "Deux services", cold)]
        : s === 1
          ? [
              tile(id, 97, 131, 166, 37, "steel", 10),
              oval(178, 142, 62, 9, "#87aaa1", "#668879"),
              duct("M192 131V77q0-12-16-12h-15v16", cold),
              stream(163, 86, 163, 120, cold),
              label(252, 78, "Nettoyage", cold),
            ]
          : [
              panel(id, 55, 63, 248, 100, "cream"),
              stroke("M72 75v71h213", "#819476", 1.55),
              stroke("M80 91l28 10 37-8 25 15 20 24 44 2 40 7", "#a67a52", 2.15),
              label(237, 83, "Baisse", heat),
            ],
    ],
  },
  editionWillowMedicine: {
    foot: [
      "L’écorce a des usages historiques",
      "La salicine est différente de l’aspirine",
      "L’aspirine est une substance définie",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            surface(id, "M67 143l76-78 31 16-70 74Z", "copper", 1.21),
            stroke("M79 143l70-67m-60 72 70-65", "#d8b588", 1.45),
            sprig(id, 250, 137, 1.06),
            label(258, 65, "Saule", forest),
          ]
        : s === 1
          ? [
              oval(105, 110, 32, 31, paint(id, "cream"), dark),
              oval(247, 110, 32, 31, paint(id, "copper"), dark),
              label(100, 163, "Salicine", cold),
              label(243, 163, "Aspirine", heat),
              stroke("M155 104l38 16m-38 0 38-16", "#909675", 1.78),
            ]
          : [
              printedPage(id, 176, 108, 1.12, "form", 4),
              label(176, 170, "Substance définie", cold),
            ],
    ],
  },
  editionPhasesTrial: {
    foot: [
      "Les débuts explorent la sécurité",
      "Effets et tolérance sont explorés",
      "Un essai plus large compare",
      "Le suivi peut continuer après autorisation",
    ],
    draw: (s, id) => [
      tile(id, 53, 146, 252, 14, "steel", 10),
      ...[88, 145, 203, 265].map((a, i) =>
        surface(
          id,
          `M${a - 18} ${131 - i * 11}h36v${17 + i * 11}h-36Z`,
          s === i ? "copper" : "glass",
          0.92,
        ),
      ),
      printedPage(id, 184, 95, 0.7, "form", s + 3),
      label(186, 58, ["Sécurité", "Exploration", "Comparaison", "Suivi"][s]!, cold),
    ],
  },
  cellmap: {
    foot: [
      "La membrane délimite le cytoplasme",
      "Une bactérie possède une région d’ADN",
      "Le noyau contient de l’ADN",
    ],
    draw: (s, id) => [
      ...(s === 1
        ? [
            surface(id, "M91 68h162q38 1 38 40t-38 42H91q-28-1-28-42t28-40Z", "glass", 1.25),
            stroke("M115 100q34-23 57 11 19 18 36-2t40 0", "#a27853", 2.6),
            label(179, 63, "Région d’ADN", cold),
          ]
        : [
            oval(180, 108, 99, 52, paint(id, "glass"), dark),
            oval(180, 108, 91, 46, "none", "#b9c7a3"),
            s === 2
              ? [
                  oval(183, 109, 29, 24, paint(id, "copper"), heat),
                  stroke("M165 114q12-25 32-4", "#d4bc91", 2.1),
                  label(180, 172, "Noyau", cold),
                ]
              : [
                  link(257, 59, "Membrane", "M252 64l-18 11", cold),
                  label(172, 134, "Cytoplasme", cold),
                ],
          ]),
    ],
  },
  selectionbeetles: {
    foot: [
      "La population présente déjà des variantes",
      "Le fond modifie la visibilité",
      "La fréquence du caractère peut changer",
    ],
    draw: (s, id) => [
      panel(id, 48, 55, 263, 111, s === 0 ? "cream" : "soot"),
      ...Array.from({ length: 8 }, (_, i) => {
        const x = 84 + (i % 4) * 62,
          y = 88 + Math.floor(i / 4) * 38;
        return [
          oval(x, y, 14, 10, paint(id, (s === 2 && i > 0) || i % 2 ? "iron" : "cream"), dark),
          stroke(`M${x - 11} ${y}h21m-19 8-6 4m11-4-4 5m-1-21-4-5`, "#a1946d", 1.05),
        ];
      }),
      s === 1 && [
        oval(85, 88, 23, 17, "none", "#c5a976"),
        oval(207, 88, 23, 17, "none", "#c5a976"),
      ],
      label(182, 157, s === 0 ? "Variantes" : s === 1 ? "Visibilité" : "Descendants", cold),
    ],
  },
  abomarkers: {
    foot: [
      "Les globules ont des motifs de surface",
      "Le groupe AB porte les deux motifs",
      "A peut s’associer à B",
    ],
    draw: (s, id) => [
      ...[99, 181, 261].map((a, i) => [
        oval(a, 111, 30, 19, paint(id, "ember"), heat),
        oval(a, 109, 11, 6, "#926450", "#b98562"),
        ...(s === 1 && i === 1
          ? [stroke("M166 92v-10l-7-4m34 17v-14h9", "#798e76", 2.3)]
          : [stroke(`M${a - 13} 92v-9l-6-5m18 14v-9l6-6`, i % 2 ? "#769787" : "#a87b50", 2.13)]),
      ]),
      s === 2 ? [stream(107, 70, 169, 70, heat), stream(259, 70, 196, 70, cold)] : null,
      ...[99, 181, 261].map((a, i) => label(a, 150, ["A", "AB", "B"][i]!, cold)),
    ],
  },
} satisfies Record<string, Study>;
