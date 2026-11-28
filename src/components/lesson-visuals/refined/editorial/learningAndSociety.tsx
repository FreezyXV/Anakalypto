import {
  type Study,
  block,
  cold,
  dark,
  fillPath,
  forest,
  grounding,
  heat,
  label,
  moved,
  oval,
  paint,
  panel,
  stream,
  stroke,
  surface,
  tile,
} from "./art";
import { headProfile } from "./mindAndNerves";
import { printedPage, screen } from "./mediaWorkshop";

function notebook(id: string, x: number, y: number, s: number, blank = false) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 48, 66),
      surface(id, "M-58-43q32-12 58-3 30-10 59 0v82q-24-13-59-2-28-11-58 3Z", "copper", 1.24),
      surface(id, "M-54-42q29-7 54-2 30-8 55-1v72q-30-9-55 0-23-9-54 0Z", "cream", 1.05),
      stroke("M0-43v78", "#a08963", 1.42),
      ...[0, 1, 2, 3, 4, 5].map((i) =>
        stroke(`M-46 ${-24 + i * 9}q19-4 37 0`, "#a59970", 1.2, "4 2"),
      ),
      ...(!blank
        ? [0, 1, 2, 3, 4, 5].map((i) =>
            stroke(`M10 ${-24 + i * 9}q16-4 35 0`, "#958b68", 1.24, "4 2"),
          )
        : []),
    ],
    s,
  );
}
function clockFace(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      oval(0, 0, 42, 42, paint(id, "iron"), dark),
      oval(0, 0, 36, 36, paint(id, "cream"), "#a09265"),
      ...Array.from({ length: 12 }, (_, i) => {
        const r = (i * Math.PI) / 6;
        return stroke(
          `M${Math.cos(r) * 28} ${Math.sin(r) * 28}l${Math.cos(r) * 5} ${Math.sin(r) * 5}`,
          "#8f8763",
          1.3,
        );
      }),
      stroke("M0-23v23l16 10", "#8b7855", 2.9),
      oval(0, 0, 3.4, 3.4, paint(id, "copper"), dark),
    ],
    s,
  );
}
function conversation(id: string, s: number) {
  return [
    headProfile(id, 111, 119, 0.91, s === 0 ? 1 : 0),
    moved(244, 119, [
      <g key="partner" transform="scale(-1 1)">
        {headProfile(id, 0, 0, 0.91, s === 0 ? 0 : 1)}
      </g>,
    ]),
    ...(s === 0
      ? [stroke("M150 89q28-18 54-2", "#95ae92", 1.84), label(178, 64, "Récit", cold)]
      : s === 1
        ? [stream(205, 91, 156, 91, forest), label(178, 62, "Reformuler", cold)]
        : [panel(id, 153, 57, 53, 34, "cream"), label(179, 81, "?", cold)]),
  ];
}
export const learningAndSociety = {
  editionEmotionContext: {
    foot: [
      "L’émotion peut orienter l’attention",
      "Elle peut modifier une évaluation",
      "D’autres éléments peuvent apparaître",
    ],
    draw: (s, id) => [
      headProfile(id, 114, 115, 1.01, 0, true),
      panel(id, 191, 67, 109, 80, "glass"),
      fillPath("M210 129l27-35 17 15 20-21 17 42Z", "#8da581", "#607e68", 1.13),
      s === 0
        ? [oval(237, 104, 16, 15, "none", "#af905f"), label(252, 160, "Attention", cold)]
        : s === 1
          ? [stroke("M211 141l27-17 32 3", "#b48e5e", 2.1), label(250, 161, "Évaluation", heat)]
          : [oval(273, 104, 13, 13, "none", "#9bb293"), label(244, 162, "Contexte", cold)],
    ],
  },
  retrievalPractice: {
    foot: [
      "Lire rend les idées familières",
      "Le rappel produit une réponse",
      "Le retour permet une correction",
    ],
    draw: (s, id) => [
      notebook(id, 112, 109, 1.02, s === 1),
      printedPage(id, 254, 111, 0.89, "form", s + 3),
      s === 0
        ? label(247, 62, "Explication", cold)
        : s === 1
          ? [stream(168, 110, 204, 110, forest), label(250, 62, "Mémoire", cold)]
          : [stroke("M227 123l7 7 19-17", "#84a07c", 2.82), label(247, 61, "Correction", forest)],
    ],
  },
  habitCue: {
    foot: [
      "Une heure ou un lieu peut servir de repère",
      "La répétition renforce l’association",
      "Le repère peut favoriser le geste",
    ],
    draw: (s, id) => [
      clockFace(id, 103, 107, 0.92),
      notebook(id, 251, 113, 0.83, false),
      s === 0
        ? label(106, 162, "Repère", cold)
        : s === 1
          ? [
              stream(151, 105, 198, 105, forest),
              stroke("M201 133q-25 16-53 0", "#b49062", 2, "4 3"),
              label(179, 61, "Répétition", cold),
            ]
          : [stream(147, 106, 205, 106, forest), label(181, 66, "Association", cold)],
    ],
  },
  editionClaimRepetition: {
    foot: [
      "Une affirmation entre dans le flux",
      "La répétition peut accroître la familiarité",
      "Vérifier apporte une autre information",
    ],
    draw: (s, id) => [
      screen(id, 114, 113, 1.03),
      ...Array.from({ length: s === 1 ? 4 : 1 }, (_, i) => [
        block(62, 83 + i * 12, 102, 10, paint(id, i % 2 ? "copper" : "steel"), "#a0ae91", 2),
        stroke(`M75 ${88 + i * 12}h52`, "#d9dab5", 1.1),
      ]),
      s === 2
        ? [
            printedPage(id, 251, 110, 0.96, "form", 3),
            stream(181, 109, 210, 109, forest),
            label(251, 61, "Source", cold),
          ]
        : [
            label(254, 88, s === 0 ? "Une rencontre" : "Répétition", heat),
            stroke("M196 106h103", "#9c9e76", 1.43, "4 3"),
          ],
    ],
  },
  editionSpacedRecall: {
    foot: [
      "Les révisions peuvent être rapprochées",
      "Les occasions peuvent être espacées",
      "Un rappel tardif mesure ce qui reste",
    ],
    draw: (s, id) => [
      panel(id, 47, 65, 269, 95, "cream"),
      stroke("M64 128h235", "#789176", 1.9),
      ...[0, 1, 2, 3].map((i) =>
        moved(s === 0 ? 87 + 19 * i : 81 + 49 * i, 123, [
          surface(id, "M-7-26h14v23h-14Z", "copper", 0.87),
          stroke("M-4-19h8m-8 6h8", "#e2c28a", 1.1),
        ]),
      ),
      s === 2
        ? [oval(285, 128, 8, 8, paint(id, "glass"), dark), label(273, 101, "Rappel", cold)]
        : label(181, 90, s === 0 ? "Une séance" : "Plusieurs séances", cold),
    ],
  },
  objectPermanence: {
    foot: [
      "Le regard peut suivre l’objet",
      "L’écran empêche de le voir",
      "L’objet réapparaît au même endroit",
    ],
    draw: (s, id) => [
      headProfile(id, 83, 123, 0.7, 0),
      tile(id, 125, 147, 189, 18, "iron", 10),
      grounding(id, 220, 141, 45),
      oval(219, 120, 21, 20, paint(id, "copper"), heat),
      stroke("M204 113q8-10 18-10m-17 26q17 9 31-4", "#e3c18a", 1.4),
      s > 0 &&
        moved(s === 1 ? 188 : 258, 80, [
          surface(id, "M0 0l13-7h49v64l-11 10H0Z", "steel", 1.09),
          stroke("M10 5h39v52", "#d0d4a9", 1.25),
        ]),
      s === 0
        ? stroke("M112 113l81 5", "#95aa8e", 1.4, "4 3")
        : s === 2 && stream(261, 65, 290, 65, forest),
      label(s === 1 ? 232 : 207, 62, s === 1 ? "Écran" : "Objet", cold),
    ],
  },
  writingSystems: {
    foot: [
      "Des signes représentent du langage",
      "Lire et écrire demandent de pratiquer",
      "L’accès aux textes peut varier",
    ],
    draw: (s, id) => [
      notebook(id, 148, 111, 1.16, s === 1),
      s === 0
        ? [label(124, 97, "A", heat), label(184, 97, "字", cold), label(255, 73, "Signes", cold)]
        : s === 1
          ? [
              surface(id, "M229 136l52-71 11 9-56 66Z", "copper", 1),
              stroke("M223 143l10-10 5 9Z", "#96794f", 1.5),
              label(248, 59, "Pratique", cold),
            ]
          : [printedPage(id, 268, 118, 0.72, "form", 4), label(260, 66, "Accès", forest)],
    ],
  },
  skillTransfer: {
    foot: [
      "La démonstration rend le geste visible",
      "Le croquis permet de s’y reporter",
      "Le geste s’essaie dans un autre contexte",
    ],
    draw: (s, id) => [
      tile(id, 45, 143, 271, 20, "iron", 11),
      surface(id, "M71 124l20-19h117v36H71Z", "copper", 1.19),
      surface(
        id,
        s === 2 ? "M146 124l74-27 7 12-73 31Z" : "M129 117l75-57 11 11-74 60Z",
        "steel",
        1.1,
      ),
      stroke("M79 132q56-11 121-5", "#d0a971", 1.45),
      s === 0
        ? label(260, 70, "Geste", cold)
        : s === 1
          ? [printedPage(id, 264, 111, 0.74, "plain", 3), label(260, 63, "Croquis", cold)]
          : [stream(169, 75, 224, 75, forest), label(260, 64, "Essai", cold)],
    ],
  },
  commonResource: {
    foot: [
      "Plusieurs personnes utilisent un stock",
      "Le prélèvement peut dépasser le retour",
      "Des règles peuvent organiser l’usage",
    ],
    draw: (s, id) => [
      panel(id, 45, 61, 267, 102, "glass"),
      fillPath("M49 94q126-10 258 1v62H49Z", "#759c98", "#648881", 1.06),
      ...Array.from({ length: s === 1 ? 4 : 9 }, (_, i) =>
        moved(74 + (i % 5) * 48, 117 + Math.floor(i / 5) * 23 + (i % 2) * 7, [
          oval(0, 0, 10, 4.7, paint(id, "steel"), dark),
          fillPath("M-7 0l-10-6v12Z", "#a5b89a", "#6b8974", 0.8),
          oval(6, -1, 1, 1, dark),
        ]),
      ),
      s === 2
        ? [stroke("M181 87v70", "#d0c999", 1.63, "4 3"), label(241, 84, "Règles", cold)]
        : label(200, 84, s === 0 ? "Stock" : "Pression", cold),
    ],
  },
  activeListening: {
    foot: [
      "Une personne raconte son point de vue",
      "Reformuler permet de vérifier le sens",
      "Une question peut lever une incertitude",
    ],
    draw: (s, id) => conversation(id, s),
  },
  rumorChain: {
    foot: [
      "Le message change un horaire",
      "Un détail important disparaît",
      "La fermeture s’étend au week-end",
    ],
    draw: (s, id) => [
      panel(id, 54, 63, 254, 104, "cream"),
      surface(id, "M83 108v-22l35-17 32 17v22Z", "steel", 1.06),
      stroke("M92 104V89m12 15V89m13 15V89m12 15V89m12 15V89", "#d7d6ad", 1.25),
      label(220, 95, "Musée", cold),
      label(
        178,
        125,
        s === 0 ? "Ferme plus tôt" : s === 1 ? "Ferme" : "Fermé",
        s === 2 ? heat : cold,
      ),
      label(178, 150, s < 2 ? "Le samedi" : "Tout le week-end", s === 0 ? forest : heat),
    ],
  },
} satisfies Record<string, Study>;
