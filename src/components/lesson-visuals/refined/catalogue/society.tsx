import {
  block,
  cold,
  dark,
  fillPath,
  forest,
  gold,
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
  type Study,
  type TransportTone,
} from "../editorial/art";
import { headProfile } from "../editorial/mindAndNerves";
import { printedPage, screen } from "../editorial/mediaWorkshop";
import { produce, soilSlice } from "../editorial/foodOrigins";

function closedFile(
  id: string,
  x: number,
  y: number,
  scale = 1,
  tone: TransportTone = "copper",
  stripes = 3,
) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 38, 58),
      surface(id, "M-53-25h30l12-9h50l10 10v57h-102Z", tone),
      surface(id, "M-47-11h100l6 8-8 33h-103Z", "cream"),
      stroke("M-43-11h91m-89 35h86", "#c3ad82", 1.5),
      ...Array.from({ length: stripes }, (_, i) =>
        stroke(`M-32 ${-2 + i * 6}h${26 + (i % 3) * 16}`, "#92825d", 1.4),
      ),
    ],
    scale,
  );
}

function ticket(id: string, x: number, y: number, s = 1) {
  return moved(
    x,
    y,
    [
      surface(id, "M-25-27h50v54l-4-4-4 4-4-4-4 4-4-4-4 4-4-4-4 4-4-4-4 4-4-4-4 4Z", "cream"),
      stroke("M-17-16h29m-29 7h29m-29 7H2m-19 11h34M3 17h14", "#8c7854", 1.25),
    ],
    s,
  );
}

function shelf(id: string, xs: readonly number[], y: number, labelled?: readonly string[]) {
  return [
    grounding(id, 178, y + 40, 125),
    surface(id, `M53 ${y + 11}h245l14 13-18 16H45v-16Z`, "steel"),
    ...xs.map((x, i) => [
      closedFile(id, x, y - 12, 0.62, i === 0 ? "copper" : i === 1 ? "steel" : "glass"),
      labelled && label(x, y + 62, labelled[i]!, i === 0 ? heat : i === 1 ? cold : forest),
    ]),
  ];
}

function domicile(id: string, x: number, y: number, school: boolean) {
  return moved(x, y, [
    grounding(id, 0, 35, 48),
    surface(id, "M-38-11v37l65 8 13-18v-29Z", school ? "steel" : "copper"),
    surface(id, "M-44-12l38-28 49 28-14 6h-57Z", school ? "soot" : "copper"),
    surface(id, "M-9 27v-22h17v24Z", "soot"),
    ...[-22, 19].map((x) => block(x, -1, 11, 11, paint(id, "glass"), "#6e8577")),
    stroke("M-28 1v16m49-16v16m-59 5 67 8", "#ddc79c", 1.2),
  ]);
}

function desk(id: string, x: number, y: number, s: number, filled: boolean) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 33, 51),
      surface(id, "M-49-13l14-17h69l15 22-16 12h-73Z", "copper"),
      surface(id, "M-41-1h81v11h-81Z", "copper"),
      stroke("M-34 9v24m67-24v24", "#7b664a", 4),
      printedPage(id, -4, -20, 0.43, "plain", 3),
      filled && [surface(id, "M21-23h19v10H21Z", "steel"), stroke("M-31-22l16-8", "#b18e58", 1.5)],
    ],
    s,
  );
}

function bench(
  id: string,
  x: number,
  y: number,
  seats: number,
  scale = 1,
  tone: TransportTone = "steel",
) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 26, seats * 15),
      surface(id, `M-${seats * 17} -5l8-9h${seats * 34 - 16}l8 9v22h-${seats * 34}Z`, tone),
      stroke(`M-${seats * 17} -5h${seats * 34}`, "#e0ca9c", 1.3),
      ...Array.from({ length: seats }, (_, i) =>
        headProfile(id, (i - (seats - 1) / 2) * 34, -24, 0.36, i % 2, true, i % 2 === 0),
      ),
    ],
    scale,
  );
}

function timeLine(id: string, mode: "points" | "stop" | "terms" | "education") {
  const pause = mode === "stop";
  return [
    surface(id, "M48 90h262v54H48Z", "cream"),
    stroke(pause ? "M64 117h81m36 0h113" : "M64 117h230", cold, 3.2),
    pause && stroke("M146 117h34", heat, 2.8, "3 4"),
    ...(mode === "points"
      ? [80, 174, 263]
      : mode === "stop"
        ? [91, 149, 181, 261]
        : mode === "education"
          ? [78, 132, 181, 220, 283]
          : [87, 179, 275]
    ).map((x, i) =>
      oval(
        x,
        117,
        mode === "education" && i % 4 !== 0 ? 4.3 : 6.1,
        mode === "education" && i % 4 !== 0 ? 4.3 : 6.1,
        paint(id, i % 2 ? "copper" : "glass"),
        dark,
      ),
    ),
  ];
}

function report(
  id: string,
  x: number,
  y: number,
  index: number,
  tone: TransportTone = "steel",
  scale = 1,
) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 39, 45),
      surface(id, "M-39-30h71l9 10v52h-80Z", tone),
      stroke("M-32-18h56m-56 9h46m-46 9h58m-58 9h35", "#d6cca3", 1.55),
      index > 0 && [
        block(-25, 13, 41, 12, paint(id, "cream"), "#a48e5d", 2),
        stroke("M-19 19h27", "#9f8654", 1.25),
      ],
    ],
    scale,
  );
}

function wallGrid(id: string, mode: number) {
  return [
    panel(id, 54, 72, 252, 88, "cream"),
    ...Array.from({ length: 4 }, (_, i) => stroke(`M${107 + i * 45} 80v67`, "#afa582", 1, "3 3")),
    block(66, 89, 56, 10, paint(id, "glass"), cold),
    block(222, 118, 55, 10, paint(id, "steel"), dark),
    block(mode === 0 ? 92 : 136, 104, 78, 10, paint(id, "copper"), heat),
    mode === 0 && block(170, 130, 34, 10, paint(id, "glass"), cold),
    mode === 2 && [
      block(218, 88, 60, 12, paint(id, "steel"), dark),
      stroke("M223 97l6-7m2 7 6-7m2 7 6-7m2 7 6-7m2 7 6-7m2 7 6-7", "#dacc9d", 1.05),
    ],
  ];
}

function network(id: string, x: number, y: number, scale: number, second = false) {
  const p = second
    ? [
        [0, -29],
        [27, -16],
        [23, 17],
        [-17, 33],
        [-28, 10],
      ]
    : [
        [-14, -24],
        [23, -21],
        [29, 11],
        [7, 27],
        [-25, 19],
      ];
  return moved(
    x,
    y,
    [
      stroke(
        p.map(([a, b], i) => `${i === 0 ? "M" : "L"}${a} ${b}`).join("") + "Z",
        "#9caa8a",
        1.85,
      ),
      ...p.map(([a, b], i) => [
        stroke(`M0 0l${a} ${b}`, "#8b9f8c", 1.35),
        oval(a!, b!, 6, 6, paint(id, i % 2 ? "copper" : "glass"), dark),
      ]),
      oval(0, 0, 8, 8, paint(id, "iron"), dark),
    ],
    scale,
  );
}

function audience(id: string, larger: boolean) {
  return [
    surface(id, "M72 84h214l33 58-28 11H43Z", "steel"),
    bench(id, 180, 110, larger ? 5 : 2, 0.71, larger ? "iron" : "copper"),
    larger && bench(id, 180, 144, 6, 0.72, "glass"),
    surface(id, "M57 109h37v27H57Z", "copper"),
    headProfile(id, 76, 84, 0.48, 0, false),
  ];
}

export const societyPlates = {
  minorContractPapers: {
    foot: [
      "Un acte courant a un contexte",
      "Un contrat peut engager dans la durée",
      "Le dossier s’examine selon les règles",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            headProfile(id, 102, 109, 0.86, 0),
            ticket(id, 245, 107),
            stream(145, 111, 205, 111),
            label(246, 158, "Achat usuel", forest),
          ]
        : s === 1
          ? [
              headProfile(id, 86, 115, 0.73, 0),
              headProfile(id, 159, 111, 0.92, 0, false, true),
              closedFile(id, 258, 113, 0.85),
              label(152, 170, "Adulte", cold),
              label(260, 170, "Contrat", heat),
            ]
          : [
              closedFile(id, 106, 112, 0.89),
              printedPage(id, 242, 108, 0.96, "form", 4),
              oval(247, 106, 19, 18, "none", cold),
              stroke("M260 121l15 17", cold, 3.5),
              label(254, 172, "Examiner l’acte", cold),
            ],
  },
  platformResponsibility: {
    foot: [
      "Un utilisateur dépose un contenu",
      "Le signalement rejoint le service",
      "Une décision doit pouvoir s’expliquer",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            headProfile(id, 79, 111, 0.79, 0),
            ticket(id, 170, 111, 0.65),
            screen(id, 251, 112, 0.92, "soot"),
            stream(113, 112, 148, 112),
            stream(193, 112, 215, 112),
            label(82, 166, "Utilisateur", cold),
            label(263, 166, "Service", forest),
          ]
        : s === 1
          ? [
              screen(id, 112, 110, 0.85, "iron"),
              report(id, 248, 114, 1, "copper", 0.9),
              stream(158, 111, 207, 111, heat),
              label(112, 167, "Publication", cold),
              label(247, 165, "Signalement", heat),
            ]
          : [
              report(id, 99, 111, 1, "steel"),
              report(id, 256, 111, 1, "copper"),
              stream(146, 102, 211, 102, cold),
              stream(210, 127, 146, 127, forest),
              label(96, 165, "Motif", cold),
              label(254, 165, "Recours possible", forest),
            ],
  },
  deathPenaltyAbolition: {
    foot: ["La loi abolit la peine de mort", "L’interdiction entre dans la Constitution"],
    draw: (s, id) =>
      s === 0
        ? [
            desk(id, 178, 129, 1.33, true),
            printedPage(id, 178, 94, 0.8, "news", 5),
            link(260, 67, "1981", "M242 68l-28 17", heat),
          ]
        : [
            surface(id, "M93 122l34-22h148l-26 28Z", "steel"),
            closedFile(id, 171, 126, 0.88, "steel"),
            closedFile(id, 196, 89, 0.79, "copper"),
            link(90, 106, "La loi", "M113 111l19 9", heat),
            link(257, 64, "2007", "M243 70l-17 6", cold),
          ],
  },
  lawfulDefenseEvidence: {
    foot: ["La chronologie éclaire les faits", "La réponse s’examine dans son contexte"],
    draw: (s, id) =>
      s === 0
        ? [
            timeLine(id, "points"),
            label(79, 77, "Avant", cold),
            label(174, 77, "Faits", heat),
            label(264, 77, "Après", cold),
            label(181, 166, "Chronologie du dossier", forest),
          ]
        : [
            closedFile(id, 179, 127, 1.14),
            report(id, 105, 96, 1, "glass", 0.61),
            report(id, 253, 96, 1, "copper", 0.61),
            label(101, 61, "Atteinte", cold),
            label(247, 61, "Réponse", heat),
          ],
  },
  limitationTimeline: {
    foot: [
      "Le calcul a un point de départ",
      "Un acte peut modifier le décompte",
      "La qualification et les dates comptent",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            timeLine(id, s === 0 ? "points" : "stop"),
            label(88, 78, "Départ", cold),
            label(266, 78, "Échéance", forest),
            label(181, 165, s === 0 ? "Temps écoulé" : "Événement de procédure", heat),
          ]
        : shelf(id, [90, 177, 266], 101, ["Faits", "Dates", "Actes"]),
  },
  offenceClassification: {
    foot: [
      "Le texte décrit un comportement",
      "Il existe trois catégories d’infraction",
      "La catégorie oriente la procédure",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            printedPage(id, 165, 103, 1.13, "form", 5),
            stroke("M141 108h52", heat, 4),
            link(270, 104, "Définition", "M232 110l-30-2", heat),
          ]
        : s === 1
          ? [
              shelf(id, [77, 178, 282], 99),
              label(77, 161, "Contravention", forest),
              label(179, 161, "Délit", cold),
              label(278, 161, "Crime", heat),
            ]
          : [
              closedFile(id, 89, 110, 0.73),
              stream(132, 110, 197, 110),
              bench(id, 253, 129, 3, 0.7),
              label(87, 166, "Qualification", heat),
              label(250, 166, "Juridiction", cold),
            ],
  },
  custodySafeguards: {
    foot: [
      "La mesure et les droits sont expliqués",
      "Un avocat peut être demandé",
      "L’audition n’est pas un jugement",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            desk(id, 165, 127, 1.23, false),
            headProfile(id, 88, 101, 0.76, 0),
            ticket(id, 167, 104, 0.94),
            label(241, 147, "Notification", cold),
          ]
        : s === 1
          ? [
              desk(id, 179, 125, 1.09, true),
              headProfile(id, 100, 107, 0.77, 0),
              moved(
                258,
                106,
                <g transform="scale(-1 1)">{headProfile(id, 0, 0, 0.77, 1, false, true)}</g>,
              ),
              label(100, 168, "Personne", cold),
              label(259, 168, "Avocat", forest),
            ]
          : [
              headProfile(id, 93, 111, 0.83, 0),
              printedPage(id, 249, 108, 1.03, "form", 4),
              stroke("M132 87q38-13 61 11", "#92876c", 1.8, "3 4"),
              label(93, 165, "Parole ou silence", cold),
              label(248, 168, "Procès-verbal", heat),
            ],
  },
  constitutionWorkshop: {
    foot: [
      "La constitution répartit les fonctions",
      "Des institutions peuvent se contrôler",
      "La révision suit sa propre procédure",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            ...[88, 179, 271].map((x, i) =>
              report(id, x, 112, i + 1, i === 0 ? "copper" : i === 1 ? "steel" : "glass", 0.78),
            ),
            label(86, 166, "Décider", heat),
            label(178, 166, "Exécuter", cold),
            label(270, 166, "Juger", forest),
            s === 1 && [
              stream(114, 69, 156, 69, heat),
              stream(203, 69, 244, 69),
              stream(243, 79, 203, 79, forest),
            ],
          ]
        : [
            closedFile(id, 98, 108, 0.83, "steel"),
            closedFile(id, 252, 112, 0.97, "copper"),
            stream(146, 111, 193, 111),
            label(98, 166, "Texte en vigueur", cold),
            label(252, 166, "Révision", heat),
          ],
  },
  aiDisclosureLayers: {
    foot: [
      "Informer pendant l’échange",
      "Un fichier peut porter un repère lisible",
      "Le public peut recevoir une mention",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            screen(id, 167, 115, 1.47, "soot"),
            surface(id, "M181 91h93v21l-11 9v-9h-82Z", "cream"),
            label(228, 107, "Système IA", dark),
            label(174, 172, "Conversation", cold),
          ]
        : s === 1
          ? [
              surface(id, "M77 101l39-34h135l-23 37H77Z", "steel"),
              surface(id, "M82 116l39-24h142l-28 32H82Z", "copper"),
              stroke("M103 117h7m5 0h13m6 0h5m5 0h26m5 0h9m5 0h15m5 0h11", "#e1cea4", 1.4),
              link(255, 154, "Marquage", "M229 147l-18-23", heat),
            ]
          : [
              screen(id, 149, 111, 1.11, "iron"),
              closedFile(id, 248, 134, 0.65, "cream"),
              label(247, 138, "Mention", dark),
              link(274, 64, "Public", "M259 66l-27 38", forest),
            ],
  },
  jurySeats: {
    foot: [
      "La sélection part d’un tirage",
      "Magistrats et jurés siègent ensemble",
      "Délibérer suit des règles de vote",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            oval(178, 123, 58, 36, paint(id, "copper"), heat),
            oval(178, 109, 58, 24, paint(id, "iron"), dark),
            ticket(id, 153, 97, 0.53),
            ticket(id, 186, 93, 0.53),
            ticket(id, 228, 69, 0.57),
            link(277, 139, "Bulletins", "M249 131l-22-16", cold),
          ]
        : s === 1
          ? [
              bench(id, 176, 92, 3, 0.8, "steel"),
              bench(id, 175, 145, 6, 0.9, "copper"),
              label(271, 80, "Magistrats", cold),
              label(176, 175, "Jurés", heat),
            ]
          : [
              oval(179, 114, 94, 33, paint(id, "copper"), dark),
              oval(179, 107, 80, 22, paint(id, "cream"), gold),
              ...[125, 178, 231].map((x, i) => headProfile(id, x, 73, 0.39, i % 2)),
              ...[-2, -1, 0, 1, 2, 3].map((i) =>
                headProfile(id, 157 + i * 25, 145, 0.35, i % 2, false, i % 2 === 0),
              ),
              label(182, 117, "Délibération", dark),
            ],
  },
  youthJusticeTwoTimes: {
    foot: [
      "Les faits sont examinés",
      "Un accompagnement peut intervenir",
      "La décision tient compte du parcours",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            bench(id, 219, 124, 3, 0.82),
            closedFile(id, 98, 103, 0.75),
            label(95, 162, "Dossier", heat),
            label(244, 164, "Audience", cold),
          ]
        : s === 1
          ? [
              timeLine(id, "education"),
              label(179, 77, "Accompagnement", forest),
              label(182, 166, "Points de suivi", cold),
            ]
          : [
              closedFile(id, 110, 108, 0.77, "steel"),
              closedFile(id, 251, 109, 0.77, "copper"),
              stream(151, 109, 205, 109),
              label(107, 163, "Faits", cold),
              label(251, 164, "Évolution", heat),
            ],
  },
  campCurrency: {
    foot: [
      "Il faut que chaque échange convienne",
      "Un intermédiaire relie plusieurs échanges",
      "Une unité rend les prix comparables",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            produce(id, 93, 111, 0.86, "apple"),
            produce(id, 267, 113, 0.9, "grain"),
            stream(127, 98, 225, 98, heat),
            stream(229, 124, 128, 124, forest),
            label(179, 165, "Troc", cold),
          ]
        : s === 1
          ? [
              produce(id, 78, 111, 0.76, "apple"),
              surface(id, "M162 101l34-12 15 13-15 21h-32l-15-10Z", "cream"),
              produce(id, 280, 112, 0.76, "grain"),
              stream(111, 108, 144, 108),
              stream(211, 108, 244, 109),
              label(182, 165, "Intermédiaire", forest),
            ]
          : [
              panel(id, 92, 73, 176, 85, "steel"),
              produce(id, 133, 103, 0.45, "apple"),
              produce(id, 135, 134, 0.52, "grain"),
              label(205, 108, "2 unités", dark),
              label(204, 138, "1 unité", dark),
              label(181, 174, "Prix fictifs", heat),
            ],
  },
  portfolioDiversification: {
    foot: [
      "La baisse peut toucher tout le placement",
      "Les expositions réagissent différemment",
      "L’horizon dépend du projet",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            panel(id, 61, 73, 238, 87),
            ...Array.from({ length: 3 }, (_, i) =>
              block(82 + i * 70, 101, 54, 25, i === 0 ? paint(id, "copper") : "none", "#9b9070"),
            ),
            label(178, 166, "Un seul support", heat),
          ]
        : s === 1
          ? [
              panel(id, 70, 70, 220, 88),
              stroke("M88 106q49-7 71 8t110 18", heat, 2.3),
              stroke("M88 110q50 5 79-9t102-1", forest, 2.4),
              stroke("M88 122q53 3 83-2t98 3", cold, 2.3, "4 3"),
              label(178, 170, "Trajectoires fictives", dark),
            ]
          : [
              timeLine(id, "terms"),
              label(90, 77, "Proche", heat),
              label(273, 77, "Lointain", cold),
              label(177, 164, "Échéance du projet", forest),
            ],
  },
  collapseArchaeologicalEvidence: {
    foot: [
      "Des couches conservent des indices",
      "Les vestiges forment une autre série",
      "Les trajectoires peuvent diverger",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            surface(id, "M103 142q50-8 56-69 17-37 31-11 8 52 60 80-64 16-147 0Z", "cream"),
            stroke(
              "M115 139q54 11 122 1m-105-12q49 12 92 0m-81-11q37 11 70 0m-64-11q31 8 54 0m-49-11q23 9 45 0",
              "#b08b60",
              1.65,
            ),
            link(259, 92, "Couches", "M234 96l-35 13", heat),
          ]
        : s === 1
          ? [
              soilSlice(id, 105, 124, 0.66),
              domicile(id, 106, 103, true),
              report(id, 243, 114, 1, "copper", 0.86),
              label(100, 165, "Vestiges", forest),
              label(241, 165, "Inscriptions", heat),
            ]
          : [
              panel(id, 70, 71, 220, 84),
              stroke("M89 102q42-25 90 7t89-7", cold, 2.3),
              stroke("M89 121q41-7 75 3t105 8", heat, 2.3, "5 3"),
              label(177, 169, "Indices distincts", dark),
            ],
  },
  spearThrowerArtifact: {
    foot: ["Un objet dans les collections", "Deux longueurs pour le même angle"],
    draw: (s, id) =>
      s === 0
        ? [
            panel(id, 59, 74, 244, 81, "soot"),
            surface(id, "M85 115q32-13 52-8l108-9 23-8 12 10-15 9-131 10-38 8Z", "cream"),
            stroke("M98 115l32-4m4 3 20-1m11-5 55-4m-82 13 45-5m57-7 21-3", "#9b805c", 1.25),
            label(181, 169, "Pièce de musée", dark),
          ]
        : [
            oval(111, 135, 4, 4, paint(id, "copper"), heat),
            stroke("M111 135l65-50m-65 50 91-4m-91 4 128-89m-128 89 160-10", cold, 1.85),
            stroke("M176 85q23 12 26 46M239 46q27 24 32 79", heat, 3),
            label(179, 169, "Angle identique", forest),
          ],
  },
  prehistoricFireEvidence: {
    foot: [
      "La chaleur laisse des traces",
      "Le relevé garde leur position",
      "Plusieurs indices suggèrent un foyer",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            soilSlice(id, 176, 116, 0.97),
            fillPath("M101 106q67-27 143 0l-26 15h-98Z", "#b68060", "#84624b", 1.1),
            ...[124, 144, 168, 185, 219].map((x, i) =>
              oval(x, 108 + (i % 2) * 8, 7, 3, paint(id, "soot"), dark),
            ),
            link(261, 65, "Charbons", "M232 69l-31 43", heat),
          ]
        : s === 1
          ? [
              panel(id, 91, 72, 182, 84),
              stroke(
                "M146 77v67m42-67v67m41-67v67m-132-48h164m-164 21h164m-164 20h164",
                "#8e9a7d",
                1.35,
              ),
              ...[
                [133, 103],
                [185, 103],
                [205, 131],
                [177, 117],
              ].map(([x, y]) => oval(x!, y!, 4, 3, paint(id, "soot"), dark)),
              label(178, 170, "Plan de fouille", forest),
            ]
          : [
              soilSlice(id, 101, 121, 0.7),
              report(id, 250, 108, 2, "steel", 0.9),
              stream(162, 109, 193, 109),
              label(103, 169, "Coupe", heat),
              label(251, 169, "Relevé", cold),
            ],
  },
  reasoningBiasEvidence: {
    foot: [
      "L’attention sélectionne des indices",
      "Regarder aussi les éléments contraires",
      "Le jugement peut évoluer",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            ...[91, 137, 182, 225, 270].map((x, i) =>
              ticket(id, x, 107, i % 2 === 0 ? 0.59 : 0.52),
            ),
            oval(s === 0 ? 109 : 228, 109, 44, 31, "none", s === 0 ? cold : heat),
            stroke(s === 0 ? "M142 130l24 16" : "M261 130l24 16", dark, 4),
            label(
              s === 0 ? 112 : 225,
              167,
              s === 0 ? "Indices retenus" : "Indices retrouvés",
              s === 0 ? cold : heat,
            ),
          ]
        : [
            closedFile(id, 102, 112, 0.8, "steel"),
            closedFile(id, 251, 112, 0.8, "copper"),
            stream(143, 112, 207, 112),
            label(102, 166, "Hypothèse", cold),
            label(251, 167, "Réexamen", heat),
          ],
  },
  decisionComparison: {
    foot: [
      "Mettre les options côte à côte",
      "Une branche peut revenir en arrière",
      "L’essai fournit des observations",
    ],
    draw: (s, id) =>
      s === 0
        ? shelf(id, [96, 178, 260], 103, ["Option A", "Option B", "Option C"])
        : s === 1
          ? [
              oval(97, 113, 7, 7, paint(id, "copper"), dark),
              stream(112, 113, 172, 113),
              stroke("M173 113l41-30h61m-102 30 41 26h61", cold, 2.2),
              stroke("M270 83q-78-41-160 6", forest, 2, "4 3"),
              label(260, 74, "Réversible", forest),
              label(253, 166, "Engagement", heat),
            ]
          : [
              report(id, 111, 112, 1, "copper", 0.87),
              report(id, 251, 112, 2, "steel", 0.87),
              stream(153, 111, 199, 111),
              label(104, 168, "Hypothèse", heat),
              label(246, 167, "Observation", cold),
            ],
  },
  planningWorkload: {
    foot: [
      "La longueur figure le temps prévu",
      "Réserver une plage dans l’agenda",
      "Garder une marge rend le plan adaptable",
    ],
    draw: (s, id) => [
      wallGrid(id, s),
      label(
        180,
        167,
        ["Durées des tâches", "Créneau protégé", "Marge prévue"][s]!,
        s === 2 ? forest : dark,
      ),
    ],
  },
  networkBridges: {
    foot: [
      "Les proches partagent des relations",
      "Un lien peut relier deux cercles",
      "Un message entretient la relation",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            network(id, 106, 115, 1.13),
            network(id, 258, 114, 1.13, true),
            s === 1 && stroke("M134 119l93-2", heat, 3),
            label(104, 169, "Cercle A", cold),
            label(258, 169, "Cercle B", forest),
          ]
        : [
            network(id, 101, 111, 0.94),
            ticket(id, 178, 113, 0.75),
            network(id, 258, 112, 0.94, true),
            stream(130, 114, 154, 114),
            stream(202, 114, 229, 114, forest),
            label(181, 166, "Échange", heat),
          ],
  },
  schoolResources: {
    foot: [
      "La consigne est partagée",
      "Les conditions pour travailler diffèrent",
      "Une moyenne ne décrit pas chacun",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            headProfile(id, 88, 112, 0.75, 0),
            ticket(id, 181, 108, 0.91),
            moved(
              272,
              111,
              <g transform="scale(-1 1)">{headProfile(id, 0, 0, 0.73, 1, false, true)}</g>,
            ),
            stream(148, 111, 122, 111),
            stream(206, 111, 237, 111),
            label(180, 163, "Même consigne", dark),
          ]
        : s === 1
          ? [
              desk(id, 104, 115, 0.83, false),
              desk(id, 253, 115, 0.93, true),
              label(106, 162, "Conditions A", cold),
              label(253, 162, "Conditions B", forest),
            ]
          : [
              panel(id, 80, 72, 197, 82),
              stroke("M93 142q22 0 37-31t30-15 41 46", cold, 2.35),
              stroke("M136 142q25-5 39-28t27-14 53 41", heat, 2.2, "4 3"),
              label(181, 169, "Résultats de groupes", dark),
            ],
  },
  mobilityTable: {
    foot: [
      "L’origine est un point de départ",
      "Continuités et déplacements coexistent",
      "Le diplôme s’ajoute à d’autres facteurs",
    ],
    draw: (s, id) => [
      panel(id, 64, 74, 234, 77),
      block(84, 90, 24, 12, paint(id, "glass"), cold),
      block(84, 121, 24, 12, paint(id, "copper"), heat),
      s > 0 && [
        block(250, 90, 25, 12, paint(id, "glass"), cold),
        block(250, 121, 25, 12, paint(id, "copper"), heat),
        stroke("M111 94q60 0 135 0m-135 32q60 0 135 0", forest, 2.1),
        stroke("M111 99q73 5 135 22m-135 0q62-16 135-22", cold, 1.5, "4 3"),
      ],
      s === 2 && ticket(id, 180, 98, 0.57),
      label(103, 168, "Origine", heat),
      s > 0 && label(254, 168, "Position adulte", cold),
    ],
  },
  interviewConcreteExample: {
    foot: [
      "Situer le problème et l’objectif",
      "Distinguer son rôle dans l’équipe",
      "Décrire un effet observé",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            closedFile(id, 104, 113, 0.86),
            report(id, 253, 108, 1, "steel", 0.88),
            label(101, 167, "Situation", heat),
            label(250, 165, "Objectif", cold),
          ]
        : s === 1
          ? [
              ...[100, 179, 260].map((x, i) =>
                report(id, x, 117, i === 1 ? 2 : 0, i === 1 ? "copper" : "glass", 0.75),
              ),
              label(177, 69, "Action personnelle", heat),
              stroke("M100 144v10h159v-10", forest, 1.3),
            ]
          : [
              report(id, 94, 112, 1, "steel", 0.83),
              report(id, 251, 112, 1, "copper", 0.92),
              stream(135, 112, 207, 112),
              label(94, 166, "Objectif", cold),
              label(252, 166, "Résultat", heat),
            ],
  },
  negotiationInterests: {
    foot: [
      "Les demandes sont d’abord formulées",
      "Les besoins éclairent les demandes",
      "Une solution peut satisfaire les critères",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            headProfile(id, 78, 111, 0.72, 0),
            moved(
              279,
              111,
              <g transform="scale(-1 1)">{headProfile(id, 0, 0, 0.72, 1, false, true)}</g>,
            ),
            ticket(id, 139, 103, 0.52),
            ticket(id, 218, 103, 0.52),
            label(180, 168, "Deux demandes", dark),
          ]
        : s === 1
          ? [
              closedFile(id, 105, 111, 0.83, "copper"),
              closedFile(id, 252, 111, 0.83, "steel"),
              label(105, 166, "Temps", heat),
              label(255, 166, "Ressources", cold),
            ]
          : [
              oval(137, 112, 59, 37, paint(id, "copper"), heat),
              oval(216, 112, 59, 37, "#9bac8b", forest),
              fillPath("M178 86q-29 25 0 52 32-25 0-52Z", "#d5c389", "#99895f"),
              label(112, 165, "Besoin A", heat),
              label(246, 165, "Besoin B", forest),
              label(177, 118, "Accord", dark),
            ],
  },
  speakingRehearsal: {
    foot: [
      "Tester les premières phrases",
      "La répétition peut progresser par étapes",
      "Une fiche courte garde le fil",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            audience(id, s === 1),
            label(181, 174, s === 0 ? "Petit groupe" : "Salle de répétition", cold),
          ]
        : [
            desk(id, 139, 124, 1.1, true),
            ticket(id, 233, 104, 1.23),
            link(269, 166, "Repères", "M250 158l-7-15", forest),
          ],
  },
} satisfies Record<string, Study>;
