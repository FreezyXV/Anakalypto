import {
  type Study,
  cold,
  fillPath,
  forest,
  grounding,
  heat,
  label,
  link,
  moved,
  oval,
  paint,
  stream,
  stroke,
  surface,
  tile,
} from "./art";
import { printedPage, screen } from "./mediaWorkshop";
import { soilSlice, sprig } from "./foodOrigins";

function publicBuilding(id: string, x: number, y: number, s: number, mode: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 46, 71),
      tile(id, -68, 32, 134, 18, "iron", 10),
      surface(id, mode === 1 ? "M-59-31H58v65H-59Z" : "M-58-15 0-49l59 34v52H-58Z", "cream", 1.19),
      surface(
        id,
        mode === 1 ? "M-61-30l12-7H49l13 7v8H-61Z" : "M-62-14-1-49l64 33Z",
        "copper",
        1.08,
      ),
      ...[-45, -26, -6, 13, 33].map((a) =>
        surface(id, `M${a} -11h9v43h-9Z`, mode === 1 ? "steel" : "cream", 0.88),
      ),
      stroke("M-57 33h114m-116-44h115", "#b2aa84", 1.43),
    ],
    s,
  );
}
function bust(id: string, x: number, y: number, s: number, active = false) {
  return moved(
    x,
    y,
    [
      oval(1, -17, 8.3, 10, paint(id, "cream"), "#837155"),
      fillPath("M-7-20q-2-9 7-10 8 2 9 9-7-3-14 2Z", "#716751", "#6b614f", 0.8),
      surface(id, "M-19 18v-7q0-15 13-18H8q11 3 11 18v7Z", active ? "copper" : "glass", 1.05),
      stroke("M-6-4l6 9 7-9M0 6v8", "#cccca1", 1.15),
    ],
    s,
  );
}
function desk(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      surface(id, "M-52 0l11-10h89l7 10v31H-52Z", "copper", 1.17),
      stroke("M-47 4H48m-86 4v16h75V8m-80 21h84", "#d5b888", 1.3),
    ],
    s,
  );
}
function court(id: string, s: number) {
  const icons = [
    [81, 125],
    [179, 77],
    [271, 126],
    [185, 149],
  ] as const;
  return [
    fillPath("M44 55h271v108H44Z", "#d5caaa", "#9a9470", 1.15),
    stroke("M57 60v92m247-93v92m-244 4h242", "#b2a479", 1.68),
    ...icons.map(([x, y], i) => [
      bust(id, x, y, i === 1 ? 0.9 : 0.78, i === s),
      desk(id, x, y + 11, i === 1 ? 1.14 : i === 3 ? 0.62 : 0.66),
    ]),
  ];
}
function forms(id: string, s: number, style: string) {
  const history = style === "historique";
  return [
    printedPage(id, 102, 115, 0.96, history && s === 0 ? "plain" : "form", s + 2),
    ...(s === 0
      ? [
          printedPage(id, 250, 112, 0.83, history ? "form" : "news", 3),
          stroke("M151 114h55", "#ab9d73", 1.55, "5 4"),
        ]
      : [
          printedPage(id, 250, 110, 0.93, "form", s + 3),
          stream(153, 113, 201, 113, forest),
          s === 2 && stroke("M218 124l9 6 17-17m5 10h23", "#8c9c74", 1.96),
        ]),
  ];
}
function park(id: string, s: number) {
  return [
    soilSlice(id, 178, 127, 0.95),
    fillPath("M83 103l32-37 89-4 65 30-36 39-86-3Z", "#aebb8868", "#7a986c", 1.45),
    fillPath("M128 99l27-24h53l34 20-26 21h-65Z", "#78916a", "#5f7957", 1.3),
    ...[143, 183, 224].map((a, i) => sprig(id, a, 107 + (i % 2) * 5, 0.48)),
    s === 0
      ? link(257, 69, "Cœur", "M244 73l-29 20", forest)
      : s === 1
        ? link(268, 66, "Aire d’adhésion", "M246 71l-5 13", cold)
        : [printedPage(id, 269, 116, 0.66, "form", 4), label(261, 64, "Charte", cold)],
  ];
}
export const courtAndPublicLife = {
  detailCivilCode: {
    foot: [
      "Plusieurs textes et usages coexistaient",
      "Un code rassemble des règles civiles",
      "Le texte peut être révisé",
    ],
    draw: (s, id) => [
      ...forms(id, s, "historique"),
      label(253, 62, ["Règles diverses", "Code commun", "Texte révisé"][s]!, cold),
    ],
  },
  editionLiabilityChain: {
    foot: [
      "Un fait est examiné",
      "Le dommage doit être établi",
      "Un lien relie le fait et le dommage",
    ],
    draw: (s, id) => [
      tile(id, 53, 144, 255, 20, "iron", 9),
      surface(id, "M73 119l26-35h46v38H73Z", "steel", 1.17),
      surface(id, "M217 98h71v44h-71Z", "copper", 1.17),
      ...(s === 0
        ? [link(120, 63, "Fait", "M124 70l-9 18", cold)]
        : s === 1
          ? [stroke("M240 97l16 14-11 13 13 16", heat, 2.2), label(264, 71, "Dommage", heat)]
          : [stream(153, 113, 212, 113, forest), label(184, 69, "Lien", cold)]),
    ],
  },
  editionLegalAccess: {
    foot: [
      "Une procédure peut coûter",
      "Le dispositif fixe des critères",
      "L’aide peut couvrir certains frais",
    ],
    draw: (s, id) => [
      publicBuilding(id, 106, 114, 0.84, 0),
      printedPage(id, 249, 114, 0.84, "form", s + 3),
      s === 0
        ? label(246, 62, "Frais", cold)
        : s === 1
          ? [
              oval(245, 109, 24, 20, "#b8cba85e", "#788f74"),
              stroke("M263 127l15 16", "#a98f62", 2.6),
              label(247, 62, "Critères", cold),
            ]
          : [stream(202, 112, 155, 112, forest), label(249, 63, "Prise en charge", cold)],
    ],
  },
  editionMediationRoom: {
    foot: ["Le médiateur facilite un accord", "L’arbitre tranche dans le cadre prévu"],
    draw: (s, id) => [
      bust(id, 98, 112, 0.97, s === 0),
      bust(id, 263, 112, 0.97, s === 0),
      bust(id, 179, 86, 1.06, s === 1),
      desk(id, 181, 121, 1.77),
      ...(s === 0
        ? [
            stream(107, 100, 153, 88, forest),
            stream(249, 100, 207, 88, heat),
            label(176, 160, "Accord recherché", cold),
          ]
        : [printedPage(id, 180, 138, 0.48, "form", 4), label(273, 66, "Décision", cold)]),
    ],
  },
  editionProofBurden: {
    foot: [
      "La personne est présumée innocente",
      "L’accusation présente des preuves",
      "La juridiction examine puis statue",
    ],
    draw: (s, id) => [
      ...court(id, s === 1 ? 0 : 1),
      s === 0
        ? label(247, 70, "Présomption", cold)
        : s === 1
          ? [
              printedPage(id, 125, 89, 0.46, "form", 4),
              stream(106, 89, 158, 83, forest),
              label(259, 66, "Preuves", cold),
            ]
          : [printedPage(id, 237, 77, 0.47, "form", 5), label(265, 63, "Décision", cold)],
    ],
  },
  editionConstitutionMap: {
    foot: [
      "La Constitution fixe des règles de base",
      "Des compétences sont réparties",
      "Des relations encadrent le contrôle",
    ],
    draw: (s, id) => [
      printedPage(id, s === 0 ? 174 : 87, 110, s === 0 ? 1.19 : 0.67, "form", 4),
      s === 0
        ? label(270, 78, "Constitution", cold)
        : [
            ...[164, 222, 280].map((a, i) => publicBuilding(id, a, 113, 0.38, i)),
            s === 2 && [stream(184, 142, 215, 142, forest), stream(273, 142, 240, 142, heat)],
            label(225, 64, s === 1 ? "Institutions" : "Relations", cold),
          ],
    ],
  },
  detailSeparateInstitutions: {
    foot: [
      "Le législatif élabore et vote",
      "L’exécutif met en œuvre",
      "Les juridictions tranchent des litiges",
    ],
    draw: (s, id) => [
      publicBuilding(id, 125, 114, 1.05, s),
      printedPage(id, 257, 113, 0.81, "form", s + 2),
      s === 0
        ? [stroke("M227 124l9 5 13-17", "#829978", 1.9), label(253, 64, "Vote", cold)]
        : s === 1
          ? [stream(185, 114, 216, 114, forest), label(254, 62, "Exécution", cold)]
          : [stroke("M236 128l16 5 17-17", "#829978", 2.7), label(250, 63, "Jugement", cold)],
    ],
  },
  editionParkZoning: {
    foot: [
      "Le cœur fait l’objet de règles propres",
      "Une commune peut adhérer à la charte",
      "La charte organise un projet commun",
    ],
    draw: (s, id) => park(id, s),
  },
  editionUncertaintyPrecaution: {
    foot: [
      "Un risque grave peut rester incertain",
      "L’évaluation clarifie ce qui est connu",
      "Des mesures peuvent être réexaminées",
    ],
    draw: (s, id) => [
      soilSlice(id, 164, 132, 0.9),
      sprig(id, 116, 117, 0.83),
      ...(s === 0
        ? [
            oval(171, 109, 23, 18, paint(id, "glass"), "#8b8860"),
            label(246, 71, "Risque plausible", heat),
          ]
        : s === 1
          ? [
              oval(191, 104, 24, 23, "#c5d7b980", "#708e76"),
              stroke("M208 122l22 18", "#a48759", 5),
              label(252, 67, "Évaluer", cold),
            ]
          : [
              printedPage(id, 251, 104, 0.74, "form", 4),
              stream(211, 68, 166, 68, forest),
              label(253, 60, "Réexaminer", cold),
            ]),
    ],
  },
  editionInternationalCourt: {
    foot: [
      "Le Statut définit les compétences",
      "La Cour juge des personnes physiques",
      "La Cour dépend de la coopération",
    ],
    draw: (s, id) => [
      publicBuilding(id, 117, 110, 0.89, 1),
      s === 0
        ? [printedPage(id, 254, 112, 0.93, "form", 3), label(252, 63, "Statut", cold)]
        : s === 1
          ? [bust(id, 256, 120, 1.3, true), label(254, 64, "Personne", cold)]
          : [
              publicBuilding(id, 257, 112, 0.79, 0),
              stream(177, 104, 208, 104, forest),
              label(251, 60, "Coopération", cold),
            ],
    ],
  },
  editionPersonalData: {
    foot: [
      "Des données identifient une personne",
      "La finalité guide l’usage et la durée",
      "La personne peut exercer des droits",
    ],
    draw: (s, id) => [
      bust(id, 105, 111, 1.59, s === 2),
      screen(id, 244, 112, 0.95),
      ...(s === 0
        ? [stream(145, 108, 181, 108, forest), label(242, 65, "Identification", cold)]
        : s === 1
          ? [
              stroke("M201 106h81m-81 11h49m-47 13h64", "#c6d2a7", 1.58),
              label(243, 63, "Finalité", cold),
            ]
          : [stream(180, 119, 144, 119, forest), label(235, 63, "Droits", cold)]),
    ],
  },
  editionDeclarationRights: {
    foot: [
      "Dignité et égalité en droits",
      "Le texte énonce plusieurs droits",
      "Les droits concernent chaque personne",
    ],
    draw: (s, id) => [
      printedPage(id, 146, 106, 0.96, "form", s + 2),
      ...(s === 0
        ? [bust(id, 241, 111, 0.85, true), label(250, 65, "Dignité", cold)]
        : s === 1
          ? [
              stroke("M215 87h72m-72 14h66m-66 14h47", "#839876", 1.72),
              label(250, 65, "Libertés", cold),
            ]
          : [
              ...[224, 254, 286].map((a, i) => bust(id, a, 119, 0.75, i % 2 === 0)),
              label(250, 65, "Universalité", cold),
            ]),
    ],
  },
  editionExpressionBounds: {
    foot: [
      "Les idées et informations circulent",
      "Une limite doit répondre aux textes",
      "Le contexte éclaire l’appréciation",
    ],
    draw: (s, id) => [
      bust(id, 87, 116, 1.1, true),
      bust(id, 268, 115, 1.06),
      ...(s === 0
        ? [stream(119, 112, 237, 112, forest), label(182, 72, "Expression", cold)]
        : [
            printedPage(id, 181, 112, 0.66, "form", s + 2),
            s === 1 ? label(180, 73, "Conditions", heat) : label(183, 73, "Contexte", cold),
          ]),
    ],
  },
  editionIndependentCourt: {
    foot: [
      "La juridiction décide sans pression",
      "L’examen des parties doit être impartial",
      "La procédure rend la décision contrôlable",
    ],
    draw: (s, id) => [
      ...court(id, s === 1 ? -1 : 1),
      ...(s === 0
        ? [
            stroke("M89 64h47m-64 13h46", "#967e58", 1.73, "4 3"),
            label(252, 73, "Indépendance", cold),
          ]
        : s === 1
          ? [label(179, 156, "Impartialité", cold), stroke("M117 138h114", "#9b9d78", 1.44, "5 3")]
          : [printedPage(id, 249, 75, 0.45, "form", 4), label(261, 64, "Procédure", cold)]),
    ],
  },
  detailCourtroomRoles: {
    foot: [
      "Le procureur porte l’accusation",
      "Le juge conduit l’examen et tranche",
      "L’avocat assiste ou représente une partie",
      "Le greffe participe au suivi des actes",
    ],
    draw: (s, id) => [
      ...court(id, s),
      label(257, 66, ["Procureur", "Juge", "Défense", "Greffe"][s]!, cold),
      ...(s === 0
        ? [stroke("M91 103l34-14", "#ad8956", 1.6)]
        : s === 1
          ? [stroke("M164 57h33", "#a98b54", 1.65)]
          : s === 2
            ? [stroke("M259 99l-19-16", "#9ba87c", 1.8)]
            : [stroke("M173 132l13-12 15 9", "#8b9270", 1.59)]),
    ],
  },
} satisfies Record<string, Study>;
