import {
  type Study,
  block,
  cold,
  dark,
  duct,
  fillPath,
  forest,
  grounding,
  heat,
  joint,
  label,
  link,
  motor,
  moved,
  oval,
  paint,
  panel,
  rotor,
  stream,
  stroke,
  surface,
  tank,
  tile,
  tire,
} from "./art";
import { imagePrint, printedPage, screen } from "./mediaWorkshop";
import { headProfile } from "./mindAndNerves";
import { runner } from "./sportMotion";

function radarDish(id: string, emitting: boolean) {
  return [
    grounding(id, 83, 153, 49),
    surface(id, "M43 145h76l8 7H42Z", "iron"),
    surface(id, "M72 145l11-41h14l9 41Z", "steel"),
    stroke("M83 112l14 25m-2-26-16 29", "#597a89", 1.4),
    surface(id, "M56 77q-1 35 33 46l11-9Q74 99 68 70Z", "steel", 1.1),
    stroke("M67 77q4 22 24 33", "#e7f2f0", 1.8),
    stroke("M75 91l30-8m-14 17 14-17", "#557583", 1.75),
    oval(108, 82, 4.5, 4.5, paint(id, "copper"), dark),
    emitting && [stroke("M118 73q9 9 0 18m6-23q14 14 0 28", cold, 1.3)],
  ];
}

function radarAircraft(id: string) {
  return [
    surface(
      id,
      "M266 99l-20-24 8-3 27 23 25 1 11 8-10 6h-27l-27 21-8-4 20-21-19-2-10 9-7-2 5-11-6-10 7-2 10 10Z",
      "steel",
      1.1,
    ),
    fillPath("M300 97l8 2 6 5-8 2-6-2Z", "#557783", "#496473", 0.8),
    stroke("M248 102h46m-25-3-15-17m16 24-16 16", "#edf3ef", 1.05),
  ];
}

function atoms(id: string, x: number, y: number, items: "NN" | "HH" | "NHHH") {
  const coords =
    items.length === 2
      ? [
          [-11, 0],
          [11, 0],
        ]
      : [
          [0, -10],
          [-20, 6],
          [0, 12],
          [19, 5],
        ];
  return moved(x, y, [
    ...coords
      .slice(1)
      .map(([a, b]) => stroke(`M${coords[0]![0]} ${coords[0]![1]}L${a} ${b}`, "#879479", 2.2)),
    ...items
      .split("")
      .map((atom, i) => (
        <circle
          key={i}
          data-nitrogen={atom === "N" ? "true" : undefined}
          data-hydrogen={atom === "H" ? "true" : undefined}
          cx={coords[i]![0]}
          cy={coords[i]![1]}
          r={atom === "N" ? 9 : 6}
          fill={paint(id, atom === "N" ? "glass" : "copper")}
          stroke={dark}
          strokeWidth="1"
        />
      )),
  ]);
}
function chamber(id: string, s: number, landscape: boolean) {
  const water = s === 0 ? 123 : 88,
    boatY = water - 6;
  return [
    surface(id, "M31 144h304v25H31Z", "copper", 1.15),
    surface(id, "M31 68h304v81H31Z", landscape ? "copper" : "iron", 1.28),
    <rect key="upstream" x="32" y="88" width="72" height="61" fill="#779c9b" />,
    <rect
      key="chamber"
      data-lock-water="chamber"
      x="104"
      y={water}
      width="151"
      height={149 - water}
      fill="#779c9b"
    />,
    <rect key="downstream" x="255" y="123" width="78" height="26" fill="#779c9b" />,
    stroke(`M34 88h67m6 ${water - 88}h146m5 ${123 - water}h74`, "#d3ddaf", 1.68),
    s !== 2 ? (
      <path key="upstream-gate" d="M97 70h10v79H97Z" fill={paint(id, "steel")} stroke={dark} />
    ) : (
      stroke("M97 146h13", "#d7cd9e", 3)
    ),
    s !== 0 ? (
      <path
        key="downstream-gate"
        data-lock-gate="downstream"
        d="M247 70h10v79h-10Z"
        fill={paint(id, "steel")}
        stroke={dark}
      />
    ) : (
      stroke("M247 146h12", "#d7cd9e", 3)
    ),
    moved(s === 0 ? 249 : s === 1 ? 181 : 111, boatY, [
      surface(id, "M-26-1h55l-11 10h-38Z", "copper", 1),
      surface(id, "M-7-16h21l6 14H-7Z", "cream", 0.93),
      stroke("M0-12h11m-10 5h8", "#9a9b78", 1.12),
    ]),
    s === 0
      ? [stream(286, 111, 252, 111, forest), label(304, 99, "Aval", cold)]
      : s === 1
        ? [
            stroke("M63 142v14h88v-42", "#b6d0a6", 2, "4 3"),
            stream(182, 123, 182, 99, cold),
            label(176, 61, "Remplissage", cold),
          ]
        : [stream(171, 75, 139, 75, forest), label(63, 76, "Amont", cold)],
  ];
}
function arm(id: string, x: number, y: number, s: number, pose: number) {
  return moved(
    x,
    y,
    [
      tile(id, -31, 29, 59, 14, "iron", 8),
      surface(id, "M-15 30l9-44h14l8 44Z", "steel", 1.1),
      stroke("M1-11l21-34", dark, 12),
      stroke("M1-11l21-34", paint(id, "copper"), 8.8),
      stroke(`M22-45 ${pose === 1 ? 67 : 51} ${pose === 1 ? -38 : -13}`, dark, 11),
      stroke(`M22-45 ${pose === 1 ? 67 : 51} ${pose === 1 ? -38 : -13}`, paint(id, "steel"), 7.8),
      ...joint(id, 1, -12, 7, "copper"),
      ...joint(id, 22, -45, 7, "steel"),
      stroke(
        pose === 1 ? "M65-36v14l8 3m-15-17v12l-9 1" : "M50-11v12l9 3m-15-15v13l-9 4",
        "#658577",
        2.7,
      ),
    ],
    s,
  );
}
function rover(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 31, 49),
      surface(id, "M-45-13l15-11h58l18 12v30h-91Z", "steel", 1.19),
      ...[-27, 27].map((a) => tire(id, a, 20, 11)),
      surface(id, "M-15-30v-18h27v18Z", "iron", 0.99),
      oval(0, -40, 6, 4, paint(id, "glass"), dark),
      stroke("M-38-14h74m-58 12h18m12 0h18", "#cbd2a7", 1.35),
    ],
    s,
  );
}
function rotMap(id: string, s: number) {
  return [
    panel(id, 43, 53, 272, 111, "glass"),
    rover(id, 95, 120, 0.61),
    ...Array.from({ length: 8 }, (_, i) =>
      oval(
        178 + (i % 4) * 31,
        82 + Math.floor(i / 4) * 33 + (i % 2) * 10,
        2.9,
        2.9,
        "#758f79",
        dark,
      ),
    ),
    ...(s === 0
      ? [
          stroke("M101 95l139-24M102 97l151 30", "#b6c8a2", 1.56, "5 3"),
          label(257, 63, "Mesures", cold),
        ]
      : s === 1
        ? [stroke("M190 72h84v50h-84Z", "#829c7c", 1.8), label(257, 65, "Objet estimé", cold)]
        : [
            stroke("M129 129q63 27 124 11l29-11", "#b48c54", 2.6, "6 4"),
            label(252, 63, "Zone libre", cold),
          ]),
  ];
}
export const technologyFinal = {
  ammoniasynthesis: {
    foot: [
      "N₂ et H₂ apportent les atomes",
      "Les atomes se réorganisent en NH₃",
      "Les gaz non réagis sont recyclés",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            atoms(id, 83, 112, "NN"),
            ...[149, 206, 265].map((a) => atoms(id, a, 112, "HH")),
            label(84, 75, "N₂", cold),
            label(229, 75, "3 H₂", heat),
          ]
        : s === 1
          ? [
              atoms(id, 114, 113, "NHHH"),
              atoms(id, 244, 113, "NHHH"),
              label(177, 69, "2 NH₃", cold),
            ]
          : [
              tank(id, 55, 86, 59, 68, "steel"),
              tank(id, 237, 86, 58, 68, "copper"),
              duct("M87 85V65h189v22", forest),
              duct("M249 139v21H101v-15", cold),
              stream(211, 160, 168, 160, cold),
              label(182, 105, "Séparation", cold),
              label(181, 146, "Retour", heat),
            ],
    ],
  },
  editionAlkaliCompare: {
    foot: [
      "Les deux sels ont le même carbonate",
      "Deux ions positifs compensent sa charge",
      "Les usages dépendent du procédé",
    ],
    draw: (s, id) => [
      oval(181, 106, 24, 24, paint(id, "glass"), dark),
      ...[
        [-24, 15],
        [24, 15],
        [0, -24],
      ].map(([a, b]) => oval(181 + a!, 104 + b!, 9, 9, paint(id, "copper"), heat)),
      s === 0
        ? label(178, 157, "Carbonate", cold)
        : s === 1
          ? [
              oval(97, 106, 16, 16, paint(id, "steel"), dark),
              oval(263, 106, 16, 16, paint(id, "steel"), dark),
              label(97, 112, "+", cold),
              label(263, 112, "+", cold),
              label(176, 157, "Deux ions", cold),
            ]
          : [
              tank(id, 59, 114, 43, 40, "steel"),
              tank(id, 255, 113, 43, 40, "copper"),
              label(180, 67, "Procédés", forest),
            ],
    ],
  },
  sharedStandard: {
    foot: [
      "Les pièces peuvent mal s’ajuster",
      "Une norme fixe des exigences communes",
      "Le contrôle mesure les écarts",
    ],
    draw: (s, id) => [
      surface(id, "M59 87h74v58H59Z", "steel", 1.19),
      oval(101, 116, 13, 15, paint(id, "soot"), dark),
      surface(id, s === 0 ? "M198 92h102v42H198Z" : "M201 100h102v27H201Z", "copper", 1.18),
      oval(202, 113, s === 0 ? 12 : 8, s === 0 ? 22 : 13, paint(id, "copper"), dark),
      s === 0
        ? [stroke("M148 103l24 29m0-29-24 29", heat, 2.27), label(179, 66, "Incompatible", heat)]
        : s === 1
          ? [printedPage(id, 170, 85, 0.53, "form", 3), label(255, 73, "Norme", cold)]
          : [
              stroke("M219 85h66v63h-65m14-63v7m14-7v7m14-7v7", "#9cb48f", 1.76),
              label(241, 70, "Mesure", forest),
            ],
    ],
  },
  magnetLoop: {
    foot: [
      "Certains moteurs utilisent des aimants",
      "La filière isole les pièces d’intérêt",
      "Une matière peut être réutilisée",
    ],
    draw: (s, id) => [
      motor(id, 106, 111, 0.96),
      rotor(id, 243, 110, s === 0 ? 41 : 34, s === 1 ? "copper" : "steel"),
      s === 0
        ? link(253, 64, "Rotor", "M251 69l-12 16", cold)
        : s === 1
          ? [stream(157, 110, 196, 110, forest), label(253, 66, "Aimants", heat)]
          : [tile(id, 185, 143, 121, 18, "copper", 9), label(253, 65, "Matière", forest)],
    ],
  },
  stormcharges: {
    foot: [
      "Des particules de glace se rencontrent",
      "Le nuage sépare des charges",
      "Un canal peut joindre le nuage au sol",
    ],
    draw: (s, id) => [
      fillPath(
        "M45 111q-7-18 31-24-2-25 34-28 15-24 40-10 20-12 44 0 39-4 45 23 32-8 52 12 21 4 24 25Z",
        "#a7b7ad",
        "#66847d",
        1.24,
      ),
      stroke("M49 155q117-13 261 0", "#829676", 2.1),
      ...(s === 0
        ? [
            stream(148, 104, 148, 72, forest),
            stream(205, 71, 207, 103, cold),
            ...[102, 131, 229, 257].map((a, i) =>
              oval(a, 81 + (i % 2) * 17, 4, 3.7, paint(id, "cream"), dark),
            ),
          ]
        : [
            ...[103, 152, 204, 253].map((a) => [
              stroke(`M${a - 4} 67h8m-4-4v8m-4 28h8`, "#648777", 1.64),
            ]),
            s === 2 && stroke("M177 108l-18 14 14 5-17 18", "#d4b16a", 3.4),
          ]),
      label(s === 2 ? 264 : 255, s === 2 ? 146 : 131, ["Glace", "Charges", "Décharge"][s]!, cold),
    ],
  },
  canallock: {
    foot: [
      "L’eau du sas est au niveau de l’aval",
      "Les portes se ferment et le sas monte",
      "L’amont s’ouvre à niveau égal",
    ],
    draw: (s, id) => chamber(id, s, true),
  },
  lock: {
    foot: [
      "Le bateau entre depuis l’aval",
      "L’eau remplit le sas fermé",
      "Même niveau avant l’ouverture amont",
    ],
    draw: (s, id) => chamber(id, s, false),
  },
  editionNanoScale: {
    foot: [
      "1 nm = 10⁻⁹ m",
      "Une couche fine peut couvrir une surface",
      "Taille et structure modifient les propriétés",
    ],
    draw: (s, id) => [
      tile(id, 60, 123, 237, 35, "iron", 22),
      tile(id, 79, 92, 204, s === 0 ? 23 : 14, "glass", 17),
      stroke(
        "M79 104h194m-179-18v12m25-12v12m26-12v12m25-12v12m25-12v12m25-12v12",
        "#d8d3a6",
        1.54,
      ),
      ...(s === 0
        ? [label(178, 70, "1 nm · 10⁻⁹ m", cold)]
        : s === 1
          ? [stroke("M294 104h14v18h-14", "#7c9a80", 1.8), label(255, 70, "Épaisseur", cold)]
          : [
              ...[106, 133, 162, 190, 219, 246].map((x, i) =>
                oval(x, 98, 3 + i * 0.6, 3 + i * 0.6, paint(id, "copper"), heat),
              ),
              label(165, 69, "Structure", forest),
            ]),
    ],
  },
  assistExoskeleton: {
    foot: [
      "L’appareil se porte près des articulations",
      "Un élément élastique rend de l’énergie",
      "Un moteur aide au mouvement",
    ],
    draw: (s, id) => [
      runner(id, 139, 111, 1.11, s === 0 ? 0 : 1, "glass"),
      stroke("M137 111l29 12 18 26", "#597969", 5.5),
      ...joint(id, 167, 123, 8, "steel"),
      s === 0
        ? link(251, 74, "Appui", "M223 79l-58 39", cold)
        : s === 1
          ? [
              stroke("M163 110l14 2-9 5 13 2-8 5 13 3", "#aa8554", 2.3),
              label(250, 72, "Élasticité", heat),
            ]
          : [
              motor(id, 256, 114, 0.56),
              stream(207, 123, 179, 123, forest),
              label(249, 69, "Moteur", cold),
            ],
    ],
  },
  robotSensing: {
    foot: [
      "Un capteur mesure des valeurs",
      "Le traitement peut délimiter un objet",
      "Le robot estime où il peut passer",
    ],
    draw: (s, id) => rotMap(id, s),
  },
  radarecho: {
    foot: [
      "Le radar émet une impulsion",
      "Une partie de l’énergie revient",
      "La distance utilise le temps aller-retour",
    ],
    draw: (s, id) => [
      radarDish(id, s === 0),
      radarAircraft(id),
      s === 0
        ? [stream(137, 83, 228, 90, forest), label(210, 65, "Émission", cold)]
        : s === 1
          ? [stream(225, 109, 119, 88, heat), label(198, 70, "Écho", heat)]
          : [
              stream(136, 81, 227, 89, forest),
              stream(225, 114, 118, 92, heat),
              label(182, 169, "Aller et retour", cold),
            ],
    ],
  },
  detailJobsiteRobot: {
    foot: [
      "Le préhenseur déplace un élément",
      "Un geste peut se répéter",
      "Le résultat se contrôle sur le chantier",
    ],
    draw: (s, id) => [
      tile(id, 53, 145, 251, 17, "iron", 10),
      arm(id, 123, 120, 1.15, s),
      ...[195, 232, 267]
        .slice(0, s === 0 ? 1 : s === 1 ? 2 : 3)
        .map((a) => tile(id, a, 122, 37, 22, "copper", 9)),
      s === 0
        ? label(251, 70, "Préhension", cold)
        : s === 1
          ? [stream(239, 96, 280, 96, forest), label(246, 67, "Répétition", cold)]
          : link(267, 84, "Contrôle", "M254 91l-13 41", forest),
    ],
  },
  arcadelearning: {
    foot: [
      "L’agent observe puis est récompensé",
      "Le réseau estime l’effet des actions",
      "Des transitions servent à l’entraînement",
    ],
    draw: (s, id) => [
      screen(id, 103, 111, 0.91),
      stroke("M54 130h30V99h30v25h38m-85-8 12-13m49-18h14", "#b5caa3", 1.75),
      oval(76, 102, 4, 4, paint(id, "copper"), dark),
      ...(s === 0
        ? [stream(159, 110, 206, 110, forest), label(251, 76, "Récompense", cold)]
        : s === 1
          ? [
              panel(id, 214, 81, 88, 65, "cream"),
              stroke("M224 98h63m-63 14h48m-48 13h27", "#a28151", 3.1),
              label(251, 64, "Actions", cold),
            ]
          : [
              printedPage(id, 249, 111, 0.8, "form", 4),
              stream(214, 112, 166, 112, heat),
              label(250, 62, "Transitions", forest),
            ]),
    ],
  },
  facematching: {
    foot: [
      "Deux personnes peuvent être confondues",
      "Deux vues peuvent être mal associées",
      "Une moyenne peut cacher des écarts",
    ],
    draw: (s, id) => [
      s < 2
        ? [
            headProfile(id, 104, 112, 0.84, 0),
            headProfile(id, 252, 113, 0.85, s === 1 ? 1 : 0, false, s === 0),
            s === 0
              ? stroke("M155 115h55", "#a88b62", 2.21, "4 4")
              : stroke("M171 99l21 23m0-23-21 23", heat, 2.21),
            label(179, 63, s === 0 ? "Faux lien" : "Lien manqué", cold),
          ]
        : [
            panel(id, 58, 61, 245, 99, "cream"),
            surface(id, "M110 115h39v33h-39Z", "steel"),
            surface(id, "M221 89h39v59h-39Z", "copper"),
            stroke("M80 109h202", "#829777", 1.24, "5 4"),
            label(178, 75, "Moyenne", cold),
          ],
    ],
  },
  robotaction: {
    foot: [
      "La consigne guide la tâche à observer",
      "Des commandes font bouger le robot",
      "Une nouvelle mesure ferme la boucle",
    ],
    draw: (s, id) => [
      arm(id, 183, 123, 1.01, s),
      panel(id, 60, 67, 73, 46, "iron"),
      oval(101, 88, 9, 8, paint(id, "glass"), dark),
      tile(id, 250, 119, 54, 29, "copper", 11),
      s === 0
        ? [
            stroke("M107 79l117 16m-117 1 112 37", "#b0c6a4", 1.38, "4 3"),
            label(98, 59, "Caméra", cold),
          ]
        : s === 1
          ? [stream(132, 126, 153, 125, forest), label(239, 66, "Commande", heat)]
          : [
              stroke("M258 137q-78 36-150-8", "#92a982", 2.14, "5 3"),
              stream(115, 136, 106, 113, forest),
              label(246, 68, "Nouvelle mesure", cold),
            ],
    ],
  },
  syntheticmedia: {
    foot: [
      "Des traits de sources différentes",
      "L’apparence recomposée peut tromper",
      "L’origine se vérifie avec d’autres indices",
    ],
    draw: (s, id) => [
      headProfile(id, 112, 110, 0.88, 0),
      headProfile(id, 243, 110, 0.89, s === 0 ? 1 : 0, false, true),
      s === 0
        ? [stream(154, 110, 202, 110, heat), label(174, 62, "Sources", cold)]
        : s === 1
          ? [stroke("M225 73v81", "#819e80", 1.91, "4 3"), label(235, 63, "Recomposition", cold)]
          : [printedPage(id, 180, 130, 0.63, "form", 3), label(180, 63, "Contexte", forest)],
    ],
  },
  diffusion: {
    foot: [
      "La génération peut partir de bruit",
      "Le modèle guide les changements",
      "Une image se forme progressivement",
    ],
    draw: (s, id) => [
      screen(id, 102, 112, 1),
      ...Array.from({ length: s === 0 ? 43 : 25 }, (_, i) =>
        block(
          53 + ((i * 13) % 96),
          88 + ((i * 17) % 44),
          2 + (i % 3),
          2,
          paint(id, i % 3 ? "glass" : "copper"),
          "none",
        ),
      ),
      s === 0
        ? label(248, 90, "Bruit", cold)
        : [
            stream(164, 112, 196, 112, forest),
            imagePrint(id, 250, 112, 0.85, s === 1 ? 1 : 0),
            label(250, 64, s === 1 ? "Transformation" : "Image", cold),
          ],
    ],
  },
} satisfies Record<string, Study>;
