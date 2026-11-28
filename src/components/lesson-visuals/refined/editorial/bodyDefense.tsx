import {
  type Study,
  cold,
  dark,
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
import { headProfile } from "./mindAndNerves";

function cell(
  id: string,
  x: number,
  y: number,
  s: number,
  tone: "glass" | "copper",
  marked = false,
) {
  return moved(
    x,
    y,
    [
      surface(id, "M-43-9q7-32 38-30 23-3 39 18 13 20 0 43-10 16-43 18-28-1-34-31Z", tone, 1.2),
      stroke("M-38-16q9-18 25-18m48 46q-4 17-23 22", "#d6dbb1", 1.57),
      oval(-4, 4, marked ? 15 : 12, marked ? 14 : 10, paint(id, "iron"), dark),
      ...[
        [-24, -1],
        [12, -18],
        [23, 15],
        [-19, 18],
      ].map(([a, b]) => oval(a!, b!, 2.5, 2.2, "#d7cda0", "#8a8665")),
    ],
    s,
  );
}
function antibody(
  id: string,
  x: number,
  y: number,
  s: number,
  tone: "steel" | "copper",
  angle = 0,
) {
  return moved(
    x,
    y,
    [
      <g key="antibody" transform={`rotate(${angle})`}>
        {stroke("M0 35V0l-27-31m27 30 26-31", dark, 10)}
        {stroke("M0 35V0l-27-31m27 30 26-31", paint(id, tone), 7.6)}
        {stroke("M-27-31l-5 3M26-31l6 3", "#d2bb87", 4)}
      </g>,
    ],
    s,
  );
}
function molecule(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      oval(0, 0, 21, 20, paint(id, "copper"), dark),
      ...[-2, 0, 2].map((a, i) => stroke(`M${a * 7} -16l${(i - 1) * 3} -9m-3 1h6`, "#966d4c", 2.1)),
    ],
    s,
  );
}
function cohort(id: string, x: number, y: number, n: number, copper = false) {
  return Array.from({ length: n }, (_, i) =>
    moved(x + (i % 5) * 22, y + Math.floor(i / 5) * 29, [
      oval(0, -7, 4.7, 5.5, paint(id, "cream"), dark),
      surface(id, "M-9 12q-1-12 5-12h8q6 0 5 12Z", copper ? "copper" : "glass", 0.86),
    ]),
  );
}
export const bodyDefense = {
  antibodyfit: {
    foot: [
      "Le site reconnaît une forme compatible",
      "La liaison se fait au bout d’un bras",
      "La fixation peut bloquer un contact",
    ],
    draw: (s, id) => [
      antibody(id, 147, 116, 1.14, "steel", s === 0 ? -11 : 14),
      molecule(id, s === 0 ? 235 : 178, s === 0 ? 114 : 69, 1),
      s === 0
        ? link(227, 77, "Motif", "M225 81l-7 10", heat)
        : s === 1
          ? link(266, 81, "Liaison", "M236 87l-61 14", forest)
          : [
              cell(id, 273, 115, 0.86, "glass"),
              stroke("M210 91l25 35m-1-33-21 33", "#ab8056", 2),
              label(262, 62, "Cellule", cold),
            ],
    ],
  },
  editionImmuneTimeline: {
    foot: [
      "Une réponse rapide reconnaît des motifs",
      "D’autres cellules ciblent certains motifs",
      "Certaines cellules peuvent persister",
    ],
    draw: (s, id) => [
      panel(id, 43, 63, 272, 103, "glass"),
      cell(id, 117, 112, 0.76, s === 0 ? "copper" : "glass", s === 2),
      s === 0
        ? [
            molecule(id, 240, 113, 0.68),
            stream(155, 116, 206, 115, forest),
            label(235, 79, "Signal commun", cold),
          ]
        : s === 1
          ? [antibody(id, 237, 120, 0.81, "copper"), label(234, 81, "Cible", heat)]
          : [
              cell(id, 237, 113, 0.65, "copper", true),
              stroke("M162 112h35", "#8d9c75", 1.75, "4 3"),
              label(239, 78, "Mémoire", forest),
            ],
    ],
  },
  editionSleepDefenses: {
    foot: [
      "Veille et sommeil modulent l’activité",
      "Sommeil et immunité interagissent",
      "Un manque répété diffère d’une nuit",
    ],
    draw: (s, id) => [
      panel(id, 52, 62, 253, 103, "iron"),
      stroke("M73 139h209", "#bdc5a3", 1.6),
      ...[93, 145, 197, 249].map((x, i) =>
        surface(
          id,
          `M${x - 14} ${97 + (i % 2) * 11}h31v28h-31Z`,
          s === 2 ? (i ? "steel" : "copper") : i % 2 ? "copper" : "steel",
          0.88,
        ),
      ),
      s === 0
        ? label(174, 91, "Veille · sommeil", cold)
        : s === 1
          ? [
              stream(132, 88, 215, 88, forest),
              stream(219, 150, 142, 150, heat),
              label(172, 80, "Échanges", forest),
            ]
          : label(179, 83, "Plusieurs nuits", cold),
    ],
  },
  detailEarScreen: {
    foot: ["La sonde émet dans le conduit", "La cochlée peut renvoyer une réponse"],
    draw: (s, id) => [
      headProfile(id, 219, 113, 1.03, 0),
      surface(id, "M60 88h64l24 11-15 17H59Z", "steel", 1.16),
      stroke("M150 105h54q17-22 34-5 7 13-3 21-14 12-22-2-4-12 8-13 7 3 3 8", "#87694e", 5),
      stroke(
        s === 0 ? "M154 102h48" : "M196 115h-41",
        s === 0 ? "#7aab9b" : "#b38855",
        2.53,
        "5 2",
      ),
      link(101, 65, s === 0 ? "Sonde" : "Signal reçu", "M99 71v15", cold),
    ],
  },
  editionScreeningGroups: {
    foot: [
      "Le programme invite un groupe défini",
      "Les résultats répartissent le groupe",
      "Un résultat peut demander confirmation",
      "L’évaluation porte sur le programme",
    ],
    draw: (s, id) => [
      panel(id, 45, 59, 267, 105, "cream"),
      ...cohort(id, 71, 99, s === 0 ? 10 : 5),
      s === 0
        ? link(250, 79, "Groupe invité", "M222 83l-55 19", cold)
        : [
            stream(178, 105, 205, 105, forest),
            ...cohort(id, 219, 106, s === 2 ? 3 : 4, true),
            label(252, 77, s === 1 ? "Résultats" : s === 2 ? "Confirmation" : "Bilan", cold),
            s === 3 && stroke("M71 134h213", "#a19165", 2.22, "4 3"),
          ],
    ],
  },
  mrnavaccine: {
    foot: [
      "L’ARN est délivré dans le cytoplasme",
      "La traduction se fait hors du noyau",
      "L’antigène peut être reconnu",
    ],
    draw: (s, id) => [
      cell(id, 182, 112, 1.23, "glass", true),
      s === 0
        ? [
            molecule(id, 89, 109, 0.74),
            stream(109, 107, 144, 105, forest),
            label(267, 87, "Cytoplasme", cold),
          ]
        : s === 1
          ? [
              stroke("M207 106q6-9 10 0t11 0 12 0", "#aa7750", 2.15),
              oval(222, 104, 7, 5, paint(id, "copper"), dark),
              link(266, 69, "Ribosome", "M256 74l-32 24", heat),
            ]
          : [
              antibody(id, 261, 118, 0.83, "copper", -21),
              oval(242, 90, 6, 5, paint(id, "ember"), dark),
              stroke("M217 140l15 3m-15-10 13 23", "#8c9e80", 1.5),
              label(268, 70, "Antigène", cold),
            ],
    ],
  },
} satisfies Record<string, Study>;
