import {
  type Study,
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
  tile,
} from "./art";
import { runner } from "./sportMotion";

export function headProfile(
  id: string,
  x: number,
  y: number,
  s: number,
  mouth: number,
  brain = false,
  differentProfile = false,
) {
  return moved(
    x,
    y,
    [
      grounding(id, -5, 49, 45),
      fillPath(
        "M-31 41l9-19q-23-21-19-47 3-24 30-31 37-7 50 23l3 18 12 12-10 7-2 12-13 6-2 16Z",
        differentProfile ? "#ac8567" : "#c6a98b",
        "#826a53",
        1.12,
      ),
      fillPath(
        differentProfile
          ? "M-40-25q-14-22 11-26 3-14 22-17 26 2 31 20l14 18-17-1-19-8-26 10Z"
          : "M-37-20q-14-28 17-37 24-14 48 8l10 18-15-6-19-15-14 12-19 8Z",
        differentProfile ? "#56574a" : "#756955",
        "#695e4b",
        0.94,
      ),
      oval(4, -5, 5, 7, "#bc9b7b", "#8b6c52"),
      stroke("M32-15h10m-2 20-4 4m-41-19q-6 2-3 10", "#876d55", 1.45),
      mouth === 1 ? oval(36, 13, 5, 4, "#865f50", "#805f4c") : stroke("M31 13h9", "#8d6a54", 1.2),
      brain && [
        fillPath("M-29-14q-4-18 15-25 23-10 37 12l-2 19-11 9-27-4Z", "#aa7e67", "#8c6852", 0.9),
        stroke("M-20-22q10-11 20-7m-3 3q-7 10 9 13m5-16q10 8 7 14m-30 7q8 7 14 1", "#d5ac85", 1.1),
      ],
    ],
    s,
  );
}
function nerve(id: string, x: number, y: number, s: number, active: boolean) {
  return moved(
    x,
    y,
    [
      stroke("M-58-33l29 26m-30 2 29 6m-25 23 26-18m-4 29 9-25m-5-38 8 16", "#8a8963", 2.65),
      surface(
        id,
        "M-38-5l8-17 18-1 15 17 10 5h108l24-13m-24 16 25 15H16L1 7-12 20-27 11Z",
        "copper",
        1,
      ),
      oval(-20, -3, 7, 8, paint(id, "ember"), "#8b6350"),
      ...[20, 43, 66, 89, 112].map((a, i) =>
        surface(id, `M${a} -9q7-5 14 0V9q-7 5-14 0Z`, active && i % 2 ? "ember" : "cream", 0.92),
      ),
      active && stream(26, -18, 109, -18, heat),
    ],
    s,
  );
}
function synapse(id: string, x: number, y: number, scale: number, stage: number) {
  return moved(
    x,
    y,
    [
      surface(
        id,
        "M-34-57h68v25q23 22 19 35-5 17-23 17h-61Q-52 18-53 1q-2-13 19-31Z",
        "copper",
        1.24,
      ),
      surface(id, "M-55 36q13-15 34-12h42q20 0 34 12v14H-55Z", "glass", 1.15),
      ...[-32, -10, 14, 34].map((a, i) =>
        oval(a, -7 - (i % 2) * 9, 5.7, 5.7, paint(id, "cream"), "#987a52"),
      ),
      ...[-28, -8, 15, 33]
        .slice(0, stage > 0 ? 4 : 2)
        .map((a, i) =>
          oval(a, 20 + (i % 2) * 4, 2.6, 2.6, stage === 2 ? "#a87a4c" : "#b88e58", "#856f55"),
        ),
      ...[-27, -6, 15, 35].map((a) =>
        stroke(`M${a} 28l3 7 4-7`, stage === 2 ? "#708f79" : "#958966", 1.85),
      ),
    ],
    scale,
  );
}
function sleeper(id: string, x: number, y: number, s: number, pose: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 31, 118),
      tile(id, -108, 15, 216, 21, "iron", 10),
      surface(id, "M-106-22q15-7 51 4l13 23-7 13h-56Z", "cream", 0.93),
      oval(-75, -11, 15, 12, "#c7aa83", "#846c52"),
      fillPath("M-87-17q3-11 15-7l7 8-12-2-8 6Z", "#726650", "#76694f", 0.83),
      surface(
        id,
        pose === 1
          ? "M-60 5q31-12 63-11l31-17 23 15 36 13v23H-66Z"
          : "M-60 4q54-15 87-3l32-5 35 20v12H-66Z",
        "glass",
        1.1,
      ),
      stroke("M-54 9q38-6 61-5m-4 11q36 9 68 4", "#c6cfa7", 1.43),
    ],
    s,
  );
}
function skinSlice(id: string, s: number) {
  return [
    surface(id, "M53 113q53-15 118 0t138-1v53H53Z", "copper", 1.15),
    stroke("M56 130q52-15 117 0t134-2", "#dcd2a7", 3.05),
    stroke(
      "M59 153q49-22 115-5 77 19 130-3",
      s === 0 ? "#9d6752" : s === 1 ? "#a36450" : "#7f6f5b",
      s === 1 ? 8 : 4,
    ),
    ...[85, 144, 219, 270].map((x) => stroke(`M${x} 144q-10-17 5-40`, "#819b81", 1.9)),
  ];
}
export const mindAndNerves = {
  detailPainSignal: {
    foot: [
      "Des récepteurs détectent certains stimuli",
      "Le signal suit une voie nerveuse",
      "Le cerveau participe à la douleur",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            ...skinSlice(id, 0),
            surface(id, "M152 93l12-24 10 10 6-15 15 29Z", "ember", 1.13),
            stream(175, 95, 175, 118, heat),
            label(254, 79, "Stimulus", heat),
          ]
        : s === 1
          ? [
              nerve(id, 134, 118, 1.09, true),
              stream(247, 102, 281, 102, forest),
              label(171, 67, "Transmission", cold),
            ]
          : [
              headProfile(id, 174, 106, 1.14, 0, true),
              link(267, 73, "Cerveau", "M243 79l-46-7", cold),
            ],
    ],
  },
  thermostatbody: {
    foot: [
      "L’hypothalamus reçoit des informations",
      "Sueur et vaisseaux dissipent de la chaleur",
      "Frissons et vaisseaux répondent au froid",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            headProfile(id, 159, 107, 1.13, 0, true),
            link(250, 70, "Température", "M225 76l-59 12", cold),
          ]
        : [
            ...skinSlice(id, s),
            s === 1
              ? [
                  ...[105, 163, 230].map((x) => stream(x, 109, x, 72, heat)),
                  label(267, 75, "Évaporation", cold),
                ]
              : [
                  stroke("M89 95q10-20 20-2t20 0 20 0 20 0 20 0", "#a37456", 2.25),
                  label(246, 81, "Frissons", heat),
                ],
          ],
    ],
  },
  neuron: {
    foot: [
      "Un signal se propage le long de l’axone",
      "La terminaison libère des messagers",
      "Les messagers se lient aux récepteurs",
    ],
    draw: (s, id) => [
      s === 0
        ? [nerve(id, 127, 115, 1.18, true), link(266, 72, "Axone", "M245 78l-30 24", cold)]
        : [
            synapse(id, 175, 114, 1, s),
            link(
              273,
              90,
              s === 1 ? "Messagers" : "Récepteurs",
              s === 1 ? "M245 94l-40 31" : "M241 99l-40 40",
              forest,
            ),
          ],
    ],
  },
  detailSynapseRemodel: {
    foot: [
      "La synapse relie deux cellules",
      "L’efficacité de la transmission peut varier",
      "Les connexions peuvent être remaniées",
    ],
    draw: (s, id) => [
      s < 2
        ? [
            synapse(id, 174, 108, 1.03, s),
            link(268, 76, s === 0 ? "Connexion" : "Transmission", "M234 81l-32 36", forest),
          ]
        : [
            nerve(id, 119, 102, 0.69, false),
            nerve(id, 163, 138, 0.61, true),
            stroke("M214 101q26-10 46-32m-40 40 48 16m-47 9 42 15", "#8eaa86", 2.25),
            label(264, 58, "Réseau", cold),
          ],
    ],
  },
  withdrawalreflex: {
    foot: [
      "Le signal sensitif rejoint la moelle",
      "La moelle relaie vers le muscle",
      "Le retrait et l’information sont distincts",
    ],
    draw: (s, id) => [
      surface(
        id,
        s === 2
          ? "M72 137l34-10 41-58 22 19-44 60-43 17Z"
          : "M45 133l88-29 21-26 19 17-25 39-87 26Z",
        "copper",
        1.25,
      ),
      surface(id, "M236 72h48v84h-48Z", "cream", 1.05),
      stroke("M245 84v51q16-24 29-37", "#ac7b5e", 6),
      s === 0
        ? [stream(113, 137, 235, 94, forest), label(198, 66, "Sensitif", cold)]
        : s === 1
          ? [stream(231, 128, 149, 144, heat), label(186, 70, "Moteur", heat)]
          : [
              stream(115, 120, 156, 79, heat),
              stream(257, 91, 257, 54, forest),
              label(269, 62, "Vers le cerveau", cold),
            ],
    ],
  },
  editionYawnObservation: {
    foot: [
      "Un bâillement peut servir de signal",
      "La réponse varie selon la situation",
      "Ce geste ne mesure pas l’empathie",
    ],
    draw: (s, id) => [
      headProfile(id, 113, 113, 0.99, 1),
      headProfile(id, 244, 112, 0.97, s === 1 ? 1 : 0),
      s === 0
        ? [stroke("M158 104q29-19 54-4", "#8ba08a", 1.65, "4 3"), label(199, 65, "Signal", cold)]
        : s === 1
          ? [stream(171, 111, 203, 111, forest), label(193, 64, "Réponse", forest)]
          : [
              stroke("M171 96l31 22m-1-25-32 28", "#aa8258", 1.88),
              label(193, 61, "Contexte", heat),
            ],
    ],
  },
  editionDepressionFrames: {
    foot: [
      "Diverses fonctions sont touchées",
      "La durée et la fréquence comptent",
      "Le quotidien peut être affecté",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            headProfile(id, 111, 111, 0.94, 0, false),
            panel(id, 187, 69, 104, 77, "cream"),
            stroke("M201 91h69m-69 14h53m-53 15h62", "#8d9c7b", 1.86),
            label(240, 161, "Humeur · énergie", cold),
          ]
        : s === 1
          ? [
              panel(id, 58, 65, 245, 97, "cream"),
              stroke("M78 128h200", "#768d74", 1.8),
              ...[93, 120, 146, 173, 199, 226, 251].map((a, i) =>
                oval(a, 128, i > 1 ? 5 : 3.5, 4.3, i > 1 ? paint(id, "copper") : "#a5b58e", dark),
              ),
              label(182, 79, "Durée", cold),
            ]
          : [
              sleeper(id, 107, 115, 0.62, 0),
              surface(id, "M201 128h92l-10 25h-82Z", "steel", 1.02),
              surface(id, "M220 81h55v54h-55Z", "glass", 0.91),
              label(247, 65, "Vie quotidienne", cold),
            ]),
    ],
  },
  editionExerciseMood: {
    foot: [
      "Le contexte change l’expérience",
      "Le ressenti peut varier après l’effort",
      "La régularité compte dans les études",
    ],
    draw: (s, id) => [
      runner(id, 109, 118, 0.99, s, "glass"),
      s === 0
        ? [
            tile(id, 50, 152, 131, 11, "steel", 8),
            label(257, 72, "Contexte", cold),
            fillPath("M181 140l26-49 37 25 21-30 39 53Z", "#a3ac83", "#72866e", 1.04),
          ]
        : [
            panel(id, 190, 71, 119, 79, "cream"),
            stroke("M200 133h98", "#829375", 1.45),
            stroke(
              s === 1 ? "M203 124q30 8 48-17 18-11 42-5" : "M203 128q18-24 31-12t24-9 33-13",
              "#9c7d50",
              2.35,
            ),
            label(248, 66, s === 1 ? "Après" : "Durée", cold),
          ],
    ],
  },
  editionTraumaTriggers: {
    foot: [
      "Un indice peut rappeler un événement",
      "Une réponse peut être automatique",
      "Le contexte peut modifier le vécu",
    ],
    draw: (s, id) => [
      headProfile(id, 170, 111, 1.09, 0, true),
      s === 0
        ? [
            ...Array.from({ length: 3 }, (_, i) =>
              stroke(`M${70 + i * 9} ${79 - i * 3}q17 13 0 26`, "#87a28a", 1.83),
            ),
            label(260, 68, "Indice", cold),
          ]
        : s === 1
          ? [
              stroke("M208 111h21l7-15 10 26 7-11h42", "#aa7855", 2.05),
              label(266, 72, "Réponse", heat),
            ]
          : [
              link(257, 73, "Situation", "M226 81l-27 16", cold),
              stroke("M229 141q23-18 52-9", "#9cb091", 1.86, "4 3"),
            ],
    ],
  },
  editionThermalBalance: {
    foot: [
      "Produire et échanger de la chaleur",
      "La perte peut dépasser la production",
      "La chaleur peut s’accumuler",
    ],
    draw: (s, id) => [
      headProfile(id, 183, 111, 0.9, 0),
      s === 0
        ? [
            stream(63, 101, 121, 101, heat),
            stream(227, 101, 286, 101, cold),
            label(181, 169, "Échanges", forest),
          ]
        : s === 1
          ? [
              stream(230, 115, 298, 115, cold),
              stream(230, 96, 297, 91, cold),
              label(266, 73, "Perte nette", cold),
            ]
          : [
              stream(75, 106, 123, 106, heat),
              stroke("M204 120q20 20 33-7", "#a27350", 2.3),
              label(250, 70, "Gain net", heat),
            ],
    ],
  },
  bodyclock: {
    foot: [
      "La rétine renseigne l’horloge centrale",
      "L’oscillation persiste sans alternance",
      "L’horloge contribue à la coordination",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            headProfile(id, 174, 108, 1.02, 0, true),
            stream(254, 87, 221, 87, heat),
            label(264, 63, "Lumière", heat),
          ]
        : [
            panel(id, 62, 67, 235, 88, "iron"),
            stroke("M75 111q27-36 52 0t51 0 51 0 52 0", "#c6d9b2", 1.95),
            ...(s === 1
              ? [label(172, 149, "Rythme interne", cold)]
              : [
                  stroke("M148 129v23h-39m39 0h92", "#b39f67", 1.5),
                  label(246, 151, "Organes", forest),
                ]),
          ],
    ],
  },
  detailSleepStart: {
    foot: [
      "L’éveil laisse place au sommeil",
      "Une secousse peut être brève",
      "Une sensation de chute est possible",
    ],
    draw: (s, id) => [
      sleeper(id, 180, 124, 1.13, s),
      s === 0
        ? [stroke("M79 73q41-17 78 0t80 0", "#91a38b", 1.39), label(249, 65, "Transition", cold)]
        : s === 1
          ? [stroke("M232 65l9 13 9-7 18 23", "#ad8256", 2.53), label(269, 60, "Secousse", heat)]
          : [
              stroke("M246 64q-13 25-2 48", "#8ba88d", 2.08, "5 4"),
              stream(248, 69, 248, 98, cold),
              label(138, 67, "Sensation", cold),
            ],
    ],
  },
} satisfies Record<string, Study>;
