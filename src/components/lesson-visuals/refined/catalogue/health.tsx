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
} from "../editorial/art";
import { headProfile } from "../editorial/mindAndNerves";
import { printedPage } from "../editorial/mediaWorkshop";
import { microbe, plateFood } from "../editorial/nutritionStudies";
import { produce, soilSlice } from "../editorial/foodOrigins";

function skin(
  id: string,
  kind: "wound" | "pressure" | "bandage" | "splinter" | "rinse",
  breakWidth = 13,
) {
  const width = kind === "pressure" ? 3 : breakWidth;
  return [
    grounding(id, 180, 157, 135),
    surface(id, `M55 94h${123 - width}l${width} 27 ${width} -27H305v59H55Z`, "copper"),
    fillPath(
      `M55 94h${123 - width}l${width} 15 ${width} -15H305v12H192l-14 21-13-21H55Z`,
      "#dfb998",
      "#ad7960",
      0.8,
    ),
    stroke("M65 137h216", "#a7705c", 12),
    stroke("M65 137h216", "#8a5548", 5.5),
    kind !== "bandage" &&
      stroke(
        `M180 135l-2-${kind === "pressure" ? 12 : 40}`,
        "#a75d4b",
        kind === "pressure" ? 3 : 6,
      ),
    kind === "wound" && [
      oval(181, 78, 3.8, 4.8, "#a85f49", heat),
      oval(193, 86, 2.7, 3.9, "#a85f49", heat),
    ],
    kind === "pressure" && [
      fabric(id, 176, 86),
      stream(154, 59, 154, 77, heat),
      stream(201, 59, 201, 77, heat),
    ],
    kind === "bandage" && [fabric(id, 176, 88), stroke("M103 88h32m81 0h40", "#dcb98c", 5)],
    kind === "splinter" && fillPath("M149 68l37 50-25-41-12-9Z", "#91694f", "#6c513d", 1),
    kind === "rinse" && [
      stroke("M127 64q34 0 34 19t49 25", "#569394", 4.2),
      stroke("M128 68q29 0 29 17t48 27", "#b5c5b3", 1.3),
    ],
  ];
}

function fabric(id: string, x: number, y: number) {
  return moved(x, y, [
    surface(id, "M-37-7h67l7 9-6 10h-67Z", "cream"),
    ...[-28, -16, -4, 8, 20, 30].map((x) => stroke(`M${x} -5l-4 13`, "#b6a987", 0.9)),
    stroke("M-34 0h68m-69 4h68", "#e5d4aa", 0.95),
  ]);
}

function phone(id: string, x: number, y: number, s = 1) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 46, 36),
      surface(id, "M-27-43h54l5 6v73l-6 6h-52l-6-6v-73Z", "soot"),
      surface(id, "M-25-34h50v58h-50Z", "glass"),
      stroke("M-8 32h16M-6-39H5", "#d6d5ac", 1.5),
      label(0, 2, "112", dark),
    ],
    s,
  );
}

function arm(id: string, x: number, y: number, band: boolean) {
  return moved(x, y, [
    grounding(id, -2, 31, 107),
    surface(id, "M-107-18q34-19 73-13l63 7 51 12 29 3 11 13-9 8-39-1-52 5-105 10-22-15Z", "copper"),
    stroke("M-89 9q36-9 78-4l82 5", "#a75d4b", 5),
    stroke("M-89 9q36-9 78-4l82 5", "#d09b80", 2),
    fillPath("M40-10l-7 15 17-11Z", "#9e5f57", heat),
    band && [
      surface(id, "M-21-29l14-1 4 51-15 3Z", "soot"),
      stroke("M-16-15h15", "#c9c39e", 3),
      surface(id, "M-19-17h21v8h-21Z", "steel"),
    ],
  ]);
}

function thorax(id: string, x: number, y: number, compressed: boolean) {
  return moved(x, y, [
    grounding(id, 0, 43, 92),
    surface(
      id,
      `M-85 9q41-${compressed ? 76 : 96} 85-${compressed ? 39 : 49} 44-10 84 37l-14 32H-71Z`,
      "copper",
    ),
    surface(
      id,
      `M-64 6q22-45 47-36l16 8v47h-55ZM11 ${compressed ? -26 : -32}q33-5 51 38l-9 15H16Z`,
      "glass",
    ),
    surface(id, "M-5-2q13-19 30-3 16 16-11 34-17-6-23-18-7-7 4-13Z", "ember"),
    stroke("M-77 8q56 36 153 10M-73 20q67 29 146 10", "#e5c396", 2.1),
    stroke(`M-15 ${compressed ? -37 : -48}q14 -4 26 0`, "#f6dbac", 7),
  ]);
}

function defib(id: string, x: number, y: number) {
  return moved(x, y, [
    panel(id, -40, -33, 80, 64, "steel"),
    surface(id, "M-30-23h49v31h-49Z", "soot"),
    stroke("M-26 -8h11l5-9 5 17 5-11h16", "#cfcd8a", 1.9),
    oval(27, -6, 5, 5, "#d8b66d", "#6a684d"),
    stroke("M31 26q45-23 46-2t31-1", "#52655d", 2.25),
    surface(id, "M78-9l18-3 9 20-13 9-13-7Z", "cream"),
    surface(id, "M108 8l18-5 9 18-14 10-13-6Z", "cream"),
  ]);
}

function gutWall(
  id: string,
  markers: number,
  directional?: "loss" | "take" | "ferment",
  mucus = false,
) {
  return [
    surface(id, "M54 80q90-29 252-9v64q-117 25-252-4Z", "glass"),
    stroke("M60 91q114-24 238-13", "#b7c8b0", 1.6),
    fillPath(
      "M54 130q100 21 252 0v23q-142 18-252-9Z",
      mucus ? "#e7d6aa" : "#bd8e72",
      "#805c48",
      1.2,
    ),
    ...Array.from({ length: 11 }, (_, i) =>
      oval(66 + i * 23, 145 + (i < 6 ? i : -i + 10) * 0.5, 10, 6, paint(id, "copper"), "#966e54"),
    ),
    ...Array.from({ length: markers }, (_, i) =>
      microbe(
        id,
        79 + ((i * 43) % 205),
        97 + ((i * 18) % 27),
        0.48,
        i % 3 === 0 ? "ember" : i % 3 === 1 ? "steel" : "cream",
        i * 43,
      ),
    ),
    directional === "loss" && [stream(107, 138, 107, 101, cold), stream(237, 137, 237, 99, cold)],
    directional === "take" && [
      stream(104, 92, 104, 133, cold),
      stream(234, 92, 234, 133, cold),
      oval(163, 94, 4.7, 4.7, paint(id, "copper"), gold),
      oval(180, 101, 4.7, 4.7, paint(id, "cream"), gold),
    ],
    directional === "ferment" && [
      produce(id, 91, 100, 0.53, "grain"),
      ...[
        [159, 100],
        [207, 98],
        [246, 96],
      ].map(([x, y]) => oval(x!, y!, 4.5, 4.5, "#e9d69e", gold)),
    ],
  ];
}

function vial(id: string, x: number, y: number, blood = false, s = 1) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 45, 27),
      surface(id, "M-15-35h30v63q0 14-15 14t-15-14Z", "glass"),
      surface(id, "M-12 2q12-4 24 0v27q-1 9-12 9t-12-9Z", blood ? "ember" : "steel"),
      surface(id, "M-18-39h36v10h-36Z", "iron"),
      stroke("M-8-25v44m5-54v4m7-4v4", "#e9e1c4", 1.1),
    ],
    s,
  );
}

function medicalChart(
  id: string,
  x: number,
  y: number,
  width: number,
  lines: readonly string[],
  tone = cold,
) {
  return moved(x, y, [
    panel(id, 0, 0, width, 84, "cream"),
    stroke(
      `M16 12v60h${width - 25}m-${width - 25}-50h${width - 25}m-${width - 25} 18h${width - 25}m-${width - 25} 18h${width - 25}`,
      "#b5a88c",
      1,
      "2 4",
    ),
    ...lines.map((d, i) => stroke(d, i ? heat : tone, 2.4, i ? "5 4" : undefined)),
  ]);
}
const acute = "M19 67q33-2 39-47 8-10 17 23t107 23";
const basal = "M19 67q27-3 56-13t107-1";

function house(id: string, x: number, y: number, tone: "glass" | "copper" = "glass") {
  return moved(x, y, [
    grounding(id, 0, 16, 26),
    surface(id, "M-17-4h35v19h-35Z", tone),
    surface(id, "M-22-5 0-22 23-5Z", "copper"),
    block(-4, 3, 8, 12, paint(id, "soot"), dark),
    stroke("M-13-4l13-10 13 10", "#d5bd8c", 1),
  ]);
}

function catchment(id: string, protectedSupply: boolean) {
  return [
    soilSlice(id, 173, 111, 0.95, true),
    fillPath("M71 124q56 4 89 13t93-3v9q-63 17-93 2t-89-14Z", "#6c9f9c", "#597f7e", 1),
    stroke("M141 126h65v-37h18", "#557b7c", 4.6),
    oval(208, 89, 7.5, 3.5, paint(id, "steel"), dark),
    protectedSupply && [
      stroke("M114 114q30-44 98-32 40 7 58 27", forest, 2, "5 4"),
      link(260, 66, "Captage", "M243 69l-21 12", cold),
    ],
    !protectedSupply && [
      house(id, 120, 88, "copper"),
      stream(120, 110, 140, 131, heat),
      label(176, 64, "Contamination", heat),
    ],
  ];
}

function clothedPerson(id: string, x: number, y: number, scale: number, vest = false, tilt = 0) {
  return moved(
    x,
    y,
    [
      <g key="person" transform={`rotate(${tilt})`}>
        {grounding(id, 0, 51, 25)}
        {stroke("M-8 15l-3 32-7 6m26-38 3 31 8 5", "#53645b", 5)}
        {surface(id, "M-14-16q14-7 29 0l5 21-9 17h-23l-7-15Z", vest ? "copper" : "steel")}
        {stroke("M-12-15l-12 26m37-25 11 26", vest ? "#b58963" : "#6f948a", 4)}
        {oval(0, -29, 12, 14, "#caa17e", "#7a6455")}
        {fillPath("M-12-29q-1-16 11-16t13 17l-6-7-9 3Z", "#846b55", "#756151")}
        {stroke("M-16 3h32", "#e1d3a3", 1.2)}
      </g>,
    ],
    scale,
  );
}

function nerveSkin(id: string, mode: "spots" | "hidden" | "zoster" | "toxin") {
  const spots =
    mode === "spots" ? [79, 118, 162, 221, 275] : mode === "zoster" ? [207, 231, 252] : [];
  return [
    surface(id, "M54 94q94-14 251-4l-16 25H54Z", "copper"),
    stroke("M54 96q82 5 138 1t110-6", "#efc7a1", 2.9),
    stroke("M91 135h51l22 7 25-12q36-20 46-29", "#927848", mode === "zoster" ? 5 : 3.5),
    oval(168, 138, 22, 10, paint(id, "cream"), gold),
    spots.map((x, i) => oval(x, 91 + (i % 2) * 3, 4.8, 3, i % 2 ? "#ac6651" : "#b1846d", heat)),
    mode === "hidden" && [
      oval(167, 137, 5, 4, paint(id, "ember"), heat),
      link(226, 165, "Ganglion", "M205 156l-19-12", heat),
    ],
    mode === "zoster" && [stream(177, 131, 216, 108, heat), label(252, 69, "Zone cutanée", heat)],
    mode === "toxin" && [
      stroke("M80 136q17-19 38 1t41 1", "#a98a68", 1.75, "3 4"),
      stroke("M161 123l13 23m6-22-20 22", heat, 2.7),
      label(261, 161, "Signal perturbé", heat),
    ],
  ];
}

function samples(id: string, x: number, y: number, counts: readonly [number, number], scale = 1) {
  const kinds = [
    ...Array.from({ length: counts[0] }, () => false),
    ...Array.from({ length: counts[1] }, () => true),
  ];
  return moved(
    x,
    y,
    [
      oval(0, 2, 62, 49, paint(id, "glass"), cold),
      oval(0, -3, 56, 42, paint(id, "steel"), "#718780"),
      stroke("M-44 4q20-30 51-29", "#cad0b4", 1.25),
      ...kinds.map((strong, i) =>
        microbe(
          id,
          -30 + (i % 3) * 29,
          -21 + Math.floor(i / 3) * 19,
          0.45,
          strong ? "ember" : "cream",
          i * 53,
        ),
      ),
    ],
    scale,
  );
}

function stonePath(id: string, mode: number) {
  return [
    surface(id, "M58 104l36-34 200 3 15 57-32 24-196-7Z", "glass"),
    stroke("M67 117q54-44 96 4t124-10m-144-29 58 47m-13-29 83-12", "#e8e0ba", 6),
    ...[
      [89, 118],
      [245, 94],
      [258, 127],
    ].map(([x, y], i) => house(id, x!, y!, i === 0 ? "copper" : "glass")),
    mode !== 2 && [
      oval(163, 114, 13, 9, paint(id, "iron"), dark),
      oval(163, 114, 8, 4, "#a7c5b4", cold),
    ],
    mode === 1 && [
      stream(103, 120, 149, 114),
      stream(239, 107, 179, 113),
      stream(239, 128, 178, 117),
    ],
    mode === 2 && [
      stroke("M67 138h213", "#507c7e", 4.8),
      stroke("M68 149h189", "#9a6e4c", 4.3, "4 3"),
    ],
  ];
}

function bone(id: string, x: number, y: number, damaged: boolean, support = false) {
  return moved(x, y, [
    grounding(id, 0, 39, 108),
    surface(id, "M-107-22q36-8 71-8l134 8 12 40q-72 13-181 10l-33-8Z", "copper"),
    surface(id, "M-83-7q5-10 23-1h121q23-9 25 0v19q-7 9-23 0H-58q-22 7-25-1Z", "cream"),
    stroke("M-68-4h122m-125 10h124", "#ac926c", 1.15),
    damaged && fillPath("M-10-9l-3 10 9-1-6 12H3l10-13-9-1 4-6Z", "#9e6652", "#90664f", 0.8),
    support && [
      surface(id, "M-100 26h198v11h-198Z", "copper"),
      fabric(id, -47, -18),
      fabric(id, 56, -17),
    ],
  ]);
}

function ankleBones(id: string, x: number, y: number, bent: boolean) {
  return moved(x, y, [
    grounding(id, 5, 53, 74),
    surface(
      id,
      `M-55-51h49q-6 22 ${bent ? 15 : 8} 53l42 19 24 24-13 12H-46l-17-14 22-34Z`,
      "copper",
    ),
    surface(id, "M-44-47h25l7 44-10 23-23-7Z", "cream"),
    surface(
      id,
      bent
        ? "M-20 12q15-20 32-7l18 23 34 7v15h-71l-15-12Z"
        : "M-22 16q20-22 36-8l19 18 29 8-2 13h-74l-15-9Z",
      "cream",
    ),
    stroke(bent ? "M-17 5q18-13 37 14" : "M-20 6q8-9 23 1", bent ? heat : forest, bent ? 4 : 5),
    stroke("M-35-44l3 40m34 26q18 12 32 14", "#b4a177", 1.38),
  ]);
}

const doubleGroup = (id: string, x: number, y: number, count: number, selected: number) =>
  Array.from({ length: count }, (_, i) =>
    clothedPerson(id, x + (i % 5) * 21, y + Math.floor(i / 5) * 42, 0.39, i < selected),
  );

export const healthPlates = {
  bleedingPressure: {
    foot: [
      "Le vaisseau laisse échapper du sang",
      "La compresse transmet la pression",
      "Maintenir la pression et alerter",
    ],
    draw: (s, id) => [
      skin(id, s === 0 ? "wound" : "pressure"),
      s === 0
        ? link(252, 164, "Vaisseau", "M232 156l-18-15", heat)
        : label(180, 168, s === 1 ? "Compression directe" : "Pression continue", heat),
      s === 2 && phone(id, 294, 71, 0.5),
    ],
  },
  tourniquetScope: {
    foot: [
      "La pression s’exerce sur la plaie",
      "Le garrot agit sur le membre",
      "Transmettre l’heure aux secours",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            arm(id, 179, 113, s === 1),
            s === 0 ? fabric(id, 215, 96) : link(115, 60, "Garrot", "M129 64l23 23", heat),
            label(220, 160, "Plaie", heat),
            s === 0 && stream(212, 61, 212, 82, heat),
          ]
        : [
            phone(id, 102, 106, 0.88),
            printedPage(id, 248, 113, 0.89, "form", 4),
            stream(137, 113, 191, 113, cold),
            label(251, 166, "Heure de pose", heat),
          ],
  },
  chestCompression: {
    foot: [
      "Le cœur est à l’intérieur du thorax",
      "Presser puis laisser remonter",
      "L’appareil guide son utilisation",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            thorax(id, 181, 123, s === 1),
            s === 0
              ? link(268, 77, "Sternum", "M234 80l-41-4", heat)
              : [stream(181, 57, 181, 81, heat), stream(199, 84, 199, 60, cold)],
            label(180, 166, s === 0 ? "Thorax" : "Compression et retour", dark),
          ]
        : [
            defib(id, 127, 112),
            label(116, 66, "Défibrillateur", cold),
            label(245, 166, "Électrodes", forest),
          ],
  },
  nutrientUses: {
    foot: [
      "Glucides et lipides apportent de l’énergie",
      "Les tissus utilisent des acides aminés",
      "Les micronutriments ont d’autres rôles",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            plateFood(id, 101, 114, 0.88, 0),
            stream(157, 114, 215, 114, gold),
            clothedPerson(id, 255, 109, 0.91),
            label(99, 167, "Repas", heat),
            label(253, 166, "Activité", cold),
          ]
        : s === 1
          ? [
              ...[-1, 0, 1].map((i) =>
                oval(85 + i * 16, 109 + i * i * 13, 5, 5, paint(id, "copper"), dark),
              ),
              stream(117, 113, 170, 113),
              surface(id, "M182 91h98l24 20-25 28h-98Z", "ember"),
              stroke("M190 99l98 9m-97 3 99 5m-99 12 88-4", "#dcc19b", 2.1),
              label(88, 159, "Acides aminés", forest),
              label(236, 160, "Tissu", heat),
            ]
          : [
              surface(id, "M110 87h55l17 23-18 28h-52l-19-25Z", "steel"),
              surface(id, "M195 91l15 13 15-12 53 13v24l-52 14-16-14-14 14-22-30Z", "glass"),
              oval(189, 112, 7, 7, paint(id, "copper"), gold),
              link(177, 64, "Cofacteur", "M174 68l12 35", heat),
              label(236, 162, "Réaction", forest),
            ],
  },
  rehydrationUptake: {
    foot: [
      "La diarrhée fait perdre eau et sels",
      "Eau et sels passent vers le corps",
      "Une forme grave demande des soins",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            gutWall(id, 0, s === 0 ? "loss" : "take"),
            label(171, 60, "Intestin", dark),
            label(179, 170, s === 0 ? "Perte vers la lumière" : "Absorption", cold),
          ]
        : [
            vial(id, 92, 110, false, 0.97),
            phone(id, 250, 112, 0.88),
            label(96, 165, "Boisson", cold),
            label(253, 165, "Alerter", heat),
            stroke("M157 102l20 30m1-30-21 30", heat, 2.5),
          ],
  },
  coldFluPatterns: {
    foot: [
      "Le début des symptômes peut varier",
      "Plusieurs signes se recouvrent",
      "Les profils ne suffisent pas au diagnostic",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            medicalChart(id, 85, 70, 191, [
              "M18 67q52-4 73-26t83 4",
              "M17 67q39-7 44-47 8-10 19 9t92 27",
            ]),
            label(107, 167, "Temps", cold),
            label(225, 62, "Intensité", heat),
          ]
        : s === 1
          ? [
              headProfile(id, 96, 105, 0.92, 0),
              clothedPerson(id, 246, 112, 0.9),
              oval(120, 105, 5, 4, "#c0996a", heat),
              oval(239, 124, 5, 4, "#b27253", heat),
              oval(254, 125, 5, 4, "#b27253", heat),
              label(101, 168, "Nez", cold),
              label(247, 169, "Courbatures", heat),
            ]
          : [
              medicalChart(id, 81, 73, 196, [
                "M19 54q35-33 69-10t95-15",
                "M19 61q38-21 66-14t97-12",
              ]),
              label(180, 61, "Profils qui se croisent", forest),
              label(181, 168, "Contexte et évolution", cold),
            ],
  },
  airwayObstruction: {
    foot: [
      "De l’air peut circuler avec la toux",
      "Une obstruction grave est une urgence",
      "L’âge change les gestes à apprendre",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            headProfile(id, 145, 115, 1.12, 0),
            stroke("M181 125h-23q-9-1-9 13l-2 19", "#854e45", 11.5),
            oval(
              155,
              s === 0 ? 122 : 136,
              s === 0 ? 4 : 7,
              s === 0 ? 3 : 7,
              paint(id, "copper"),
              heat,
            ),
            s === 0 && stream(148, 152, 157, 132, cold),
            link(
              248,
              108,
              s === 0 ? "Passage" : "Obstacle",
              "M216 119l-55 13",
              s === 0 ? cold : heat,
            ),
          ]
        : [
            clothedPerson(id, 104, 113, 1.01),
            clothedPerson(id, 216, 131, 0.64, true),
            phone(id, 286, 112, 0.59),
            label(110, 172, "Adulte", cold),
            label(214, 172, "Nourrisson", heat),
          ],
  },
  obesityIndicators: {
    foot: [
      "Chaque personne compte dans le groupe",
      "La proportion dépend du total",
      "De nombreux facteurs se combinent",
    ],
    draw: (s, id) =>
      s === 0
        ? [doubleGroup(id, 134, 91, 10, 3), label(181, 164, "Population adulte", cold)]
        : s === 1
          ? [
              doubleGroup(id, 52, 91, 10, 3),
              doubleGroup(id, 211, 109, 5, 3),
              label(95, 164, "Sur dix", cold),
              label(254, 164, "Sur cinq", heat),
            ]
          : [
              soilSlice(id, 180, 130, 0.95, true),
              clothedPerson(id, 168, 116, 0.7),
              house(id, 104, 105),
              plateFood(id, 254, 118, 0.52, 0),
              label(90, 63, "Milieu", forest),
              label(266, 67, "Alimentation", heat),
            ],
  },
  choleraWaterRoute: {
    foot: [
      "La ressource peut être contaminée",
      "Plusieurs foyers partagent le point d’eau",
      "Séparer eau sûre et eaux usées",
    ],
    draw: (s, id) =>
      s === 0
        ? catchment(id, false)
        : [
            stonePath(id, s),
            label(180, 166, s === 1 ? "Source commune" : "Circuits séparés", s === 1 ? heat : cold),
          ],
  },
  tetanusSignal: {
    foot: [
      "La peau ouverte expose les tissus",
      "La toxine perturbe le signal nerveux",
      "Deux protections complémentaires",
    ],
    draw: (s, id) =>
      s === 0
        ? [skin(id, "splinter"), link(250, 64, "Écharde", "M215 68l-59 15", heat)]
        : s === 1
          ? nerveSkin(id, "toxin")
          : [
              printedPage(id, 111, 108, 0.87, "form", 5),
              fabric(id, 249, 109),
              label(110, 164, "Vaccination", cold),
              label(246, 164, "Plaie évaluée", heat),
            ],
  },
  drinkingWaterNetwork: {
    foot: [
      "La qualité commence au captage",
      "Le réseau comporte plusieurs barrières",
      "La qualité se vérifie à l’usage",
    ],
    draw: (s, id) =>
      s === 0
        ? catchment(id, true)
        : s === 1
          ? [
              panel(id, 64, 86, 75, 63, "steel"),
              oval(101, 99, 23, 7, paint(id, "glass"), cold),
              stroke("M76 110v26m-6-11h49m-37 9h41", "#d9dec6", 1.55),
              stroke("M135 134h98v-20h19", "#5b8b90", 5),
              house(id, 266, 102),
              label(98, 71, "Traitement", cold),
              label(230, 165, "Distribution", forest),
            ]
          : [
              surface(id, "M84 102V85h38q13 0 13 12v10h-10v-7q0-5-6-5H97v7Z", "steel"),
              stroke("M132 109v25", cold, 2, "4 3"),
              vial(id, 243, 111),
              stream(147, 128, 203, 128, cold),
              label(113, 165, "Robinet", cold),
              label(243, 166, "Prélèvement", forest),
            ],
  },
  woundBarrier: {
    foot: [
      "La couche protectrice est ouverte",
      "L’eau emporte des saletés",
      "Le pansement protège la zone",
    ],
    draw: (s, id) => [
      skin(id, s === 0 ? "wound" : s === 1 ? "rinse" : "bandage"),
      link(
        s === 0 ? 239 : 249,
        s === 1 ? 68 : 65,
        s === 0 ? "Brèche" : s === 1 ? "Rinçage" : "Pansement",
        s === 0 ? "M214 69l-28 21" : "M220 73l-17 15",
        s === 0 ? heat : cold,
      ),
    ],
  },
  foodWaterRoutes: {
    foot: [
      "Protéger l’eau avant le robinet",
      "Les surfaces peuvent servir de relais",
      "L’exposition précède les symptômes",
    ],
    draw: (s, id) =>
      s === 0
        ? catchment(id, true)
        : s === 1
          ? [
              surface(id, "M54 114l37-17h76l-24 38H56Z", "copper"),
              microbe(id, 109, 112, 0.66, "ember", 26),
              plateFood(id, 260, 114, 0.8, 0),
              stream(149, 116, 216, 116, cold),
              stroke("M183 98v38", forest, 4.2),
              label(104, 161, "Surface", heat),
              label(260, 161, "Aliment", forest),
            ]
          : [
              plateFood(id, 101, 114, 0.76, 0),
              stream(143, 112, 230, 112, cold),
              headProfile(id, 266, 114, 0.86, 0),
              label(101, 165, "Repas", heat),
              label(266, 165, "Signes", cold),
              label(184, 90, "Délai variable", dark),
            ],
  },
  latentVaricella: {
    foot: [
      "L’éruption a lieu à la surface",
      "Un ganglion peut garder le virus latent",
      "La réactivation suit un trajet nerveux",
    ],
    draw: (s, id) => nerveSkin(id, s === 0 ? "spots" : s === 1 ? "hidden" : "zoster"),
  },
  antibioticSelection: {
    foot: [
      "La sensibilité peut varier",
      "Le traitement sélectionne les survivants",
      "Les proportions peuvent changer",
    ],
    draw: (s, id) => [
      samples(id, 118, 111, [6, 2], 0.87),
      samples(id, 247, 111, s === 0 ? [6, 2] : s === 1 ? [1, 2] : [1, 7], 0.87),
      label(111, 170, "Départ", cold),
      label(
        249,
        170,
        s === 0 ? "Deux groupes" : s === 1 ? "Après traitement" : "Proportions",
        heat,
      ),
      s > 0 && stream(174, 114, 189, 114, cold),
    ],
  },
  transmissionRoutes: {
    foot: [
      "Des particules se déplacent dans l’air",
      "Une surface peut servir de relais",
      "La protection dépend du trajet",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            headProfile(id, 89, 112, 0.9, 0),
            moved(270, 112, <g transform="scale(-1 1)">{headProfile(id, 0, 0, 0.9, 1)}</g>),
            ...[123, 141, 157, 182, 208, 225].map((x, i) =>
              oval(x, 112 - (i % 3) * 8, 4 - i * 0.38, 3 - i * 0.29, "#9eab86", forest),
            ),
            label(181, 69, "Trajets dans l’air", dark),
          ]
        : s === 1
          ? [
              panel(id, 95, 102, 170, 49, "copper"),
              microbe(id, 158, 120, 0.62, "ember", 44),
              microbe(id, 184, 125, 0.54, "ember", 17),
              stream(67, 92, 118, 106, heat),
              stream(228, 107, 290, 94, heat),
              label(179, 163, "Surface touchée", forest),
            ]
          : [
              surface(id, "M84 75h192v76H84Z", "cream"),
              stroke("M96 90h37v45H96Zm132 0h36v45h-36Z", "#728e87", 4),
              stream(108, 111, 183, 111),
              stream(175, 111, 246, 111),
              label(180, 168, "Aération", cold),
            ],
  },
  lowGradeInflammation: {
    foot: [
      "Réponse transitoire après une lésion",
      "Une intensité moindre peut persister",
      "Un marqueur s’interprète avec d’autres",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            medicalChart(id, 83, 71, 195, s === 0 ? [acute] : [acute, basal]),
            label(187, 62, "Marqueurs", heat),
            label(209, 167, "Durée", cold),
          ]
        : [
            vial(id, 94, 111, true),
            medicalChart(id, 144, 75, 155, ["M19 59q35-14 61-10t59 7"]),
            label(93, 165, "Prélèvement", heat),
            label(225, 169, "Autres mesures", cold),
          ],
  },
  antibioticsGutCommunity: {
    foot: [
      "Plusieurs types coexistent dans le côlon",
      "Plusieurs types peuvent diminuer",
      "La composition évolue après le traitement",
    ],
    draw: (s, id) => [
      gutWall(id, [10, 4, 8][s]!),
      label(
        179,
        61,
        ["Microbiote divers", "Pendant le traitement", "Évolution après traitement"][s]!,
        cold,
      ),
    ],
  },
  infantGutCommunity: {
    foot: [
      "De premières influences se croisent",
      "Les apports changent le milieu",
      "L’écosystème se transforme avec l’âge",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            headProfile(id, 176, 113, 0.92, 0),
            house(id, 86, 101),
            stream(112, 102, 139, 105),
            microbe(id, 257, 105, 0.64, "ember", 33),
            stream(238, 112, 213, 112),
            label(174, 167, "Premières rencontres", forest),
          ]
        : s === 1
          ? [
              vial(id, 103, 112, false, 0.93),
              samples(id, 240, 112, [3, 2], 0.87),
              stream(133, 112, 178, 112),
              label(104, 165, "Alimentation", cold),
              label(239, 167, "Microbes", forest),
            ]
          : [
              samples(id, 81, 112, [2, 1], 0.59),
              samples(id, 178, 112, [3, 3], 0.59),
              samples(id, 276, 112, [5, 4], 0.59),
              label(181, 166, "Évolution progressive", forest),
            ],
  },
  gutEcosystem: {
    foot: [
      "Les microbes occupent la lumière",
      "Certaines fibres sont transformées",
      "La paroi est une interface active",
    ],
    draw: (s, id) => [
      gutWall(id, s === 1 ? 6 : 8, s === 1 ? "ferment" : undefined, s === 2),
      label(
        180,
        60,
        ["Lumière du côlon", "Fibres et produits", "Mucus et microbiote"][s]!,
        s === 1 ? heat : cold,
      ),
      label(181, 169, "Paroi intestinale", heat),
    ],
  },
  screeningJourney: {
    foot: [
      "L’invitation dépend du programme",
      "Plusieurs examens sont possibles",
      "Le diagnostic demande une autre étape",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            printedPage(id, 105, 110, 0.85, "form", 4),
            surface(id, "M205 95h91v52h-91Z", "cream"),
            stroke("M207 97l44 30 43-30", "#7c7761", 2),
            label(251, 163, "Invitation", cold),
          ]
        : s === 1
          ? [
              vial(id, 97, 114),
              panel(id, 177, 74, 102, 73, "steel"),
              oval(230, 106, 23, 19, paint(id, "glass"), cold),
              stroke("M246 117l18 19", "#52695d", 4),
              label(99, 165, "Échantillon", forest),
              label(232, 163, "Test", cold),
            ]
          : [
              printedPage(id, 89, 109, 0.71, "form", 4),
              stroke("M122 110h50m0 0 33-26h50m-83 26 33 23h50", cold, 2.65),
              label(265, 72, "Suivi", cold),
              label(262, 155, "Examens", heat),
            ],
  },
  emergencyKitContents: {
    foot: [
      "Prévoir eau et aliments accessibles",
      "Des appareils fonctionnent sans secteur",
      "Penser aux besoins du foyer",
    ],
    draw: (s, id) => [
      surface(id, "M66 97h229l-15 58H81Z", "copper"),
      stroke("M75 109h215m-203 34h188", "#e9cfa1", 1.5),
      s === 0
        ? [
            vial(id, 112, 97, false, 0.82),
            produce(id, 186, 106, 0.66, "apple"),
            produce(id, 244, 108, 0.75, "grain"),
          ]
        : s === 1
          ? [
              surface(id, "M92 89l12-7h28l12 7v24H92Z", "steel"),
              surface(id, "M145 91l20-8v34l-20-5Z", "cream"),
              panel(id, 197, 77, 69, 35, "iron"),
              stroke("M224 76l26-30m-44 50h28", "#7d866c", 1.5),
            ]
          : [printedPage(id, 111, 89, 0.76, "form", 4), vial(id, 228, 93, false, 0.73)],
      label(180, 168, ["Eau et vivres", "Éclairage et radio", "Ordonnances et papiers"][s]!, dark),
    ],
  },
  emergencyPriorities: {
    foot: [
      "Se mettre en sécurité et alerter",
      "Le milieu change les priorités",
      "Réévaluer après la mise en sécurité",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            stroke("M88 124q51-32 93-6t91-23", "#bca47a", 5),
            oval(89, 123, 10, 10, paint(id, "ember"), heat),
            stream(153, 110, 212, 98, forest),
            phone(id, 272, 101, 0.73),
            label(89, 165, "Danger", heat),
            label(268, 161, "Alerte", cold),
          ]
        : s === 1
          ? [
              house(id, 202, 117, "copper"),
              ...[74, 90, 106].map((y) => stroke(`M72 ${y}q51-25 80-1`, cold, 2.2)),
              label(109, 163, "Vent et pluie", cold),
              label(229, 163, "Abri", forest),
            ]
          : [
              clothedPerson(id, 173, 110, 0.72),
              vial(id, 72, 110, false, 0.62),
              house(id, 280, 111),
              stream(144, 111, 102, 111),
              stream(195, 110, 245, 110, forest),
              label(76, 163, "Eau", cold),
              label(280, 164, "Abri", forest),
            ],
  },
  smallpoxFieldResponse: {
    foot: [
      "La surveillance trouvait les foyers",
      "La vaccination a ciblé des contacts",
      "L’éradication s’est vérifiée dans la durée",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            stonePath(id, 0),
            oval(244, 99, s === 0 ? 9 : 50, s === 0 ? 6 : 38, "none", heat),
            label(175, 165, s === 0 ? "Recherche locale" : "Suivi autour du foyer", heat),
          ]
        : [
            stroke("M65 116h233", "#8b937c", 3.8),
            oval(103, 116, 8, 8, paint(id, "copper"), heat),
            oval(265, 116, 8, 8, paint(id, "glass"), cold),
            label(103, 85, "Derniers cas", heat),
            label(262, 85, "Certification", cold),
            label(177, 158, "Surveillance", forest),
          ],
  },
  vaccineRecord: {
    foot: [
      "Les recommandations suivent l’âge",
      "Le carnet rassemble les doses reçues",
      "Comparer avec les indications en vigueur",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            stroke("M65 144h230", "#a49a78", 2),
            clothedPerson(id, 87, 112, 0.52),
            clothedPerson(id, 179, 106, 0.67),
            clothedPerson(id, 272, 110, 0.61, true),
            label(85, 166, "Enfant", cold),
            label(179, 166, "Adulte", forest),
            label(272, 166, "Senior", heat),
          ]
        : s === 1
          ? [
              printedPage(id, 178, 111, 1.07, "form", 3),
              link(261, 82, "Dates", "M232 86l-27 16", cold),
            ]
          : [
              printedPage(id, 106, 114, 0.81, "form", 3),
              printedPage(id, 251, 114, 0.85, "form", 5),
              stream(148, 115, 202, 115),
              label(117, 167, "Carnet", heat),
              label(249, 167, "Calendrier", cold),
            ],
  },
  vaccineRecognition: {
    foot: [
      "Apprendre à reconnaître une forme",
      "Reconnaître puis répondre",
      "La mémoire peut accélérer la réponse",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            oval(118, 111, 31, 29, paint(id, "glass"), dark),
            surface(id, "M114 101l13-13 20 18-11 15-20-4Z", "copper"),
            stream(155, 112, 207, 112, cold),
            oval(248, 111, 39, 34, paint(id, "steel"), dark),
            oval(252, 113, 13, 11, paint(id, "cream"), gold),
            label(112, 162, "Antigène", heat),
            label(253, 162, "Cellule", forest),
          ]
        : s === 1
          ? [
              stroke("M181 148v-39l-27-31m27 31 27-31", "#709083", 13),
              stroke("M181 146v-37l-26-30m26 30 26-30", "#c7cfac", 4),
              surface(id, "M132 68l10-13 17 16-9 10Z", "copper"),
              surface(id, "M194 72l15-18 16 15-15 14Z", "copper"),
              label(182, 166, "Anticorps", cold),
            ]
          : [
              medicalChart(id, 82, 72, 195, [
                "M19 67q22-2 27-23 13-18 23 7t31 12",
                "M101 61q10-10 16-30 15-33 22 0t44 16",
              ]),
              label(117, 168, "Premier contact", cold),
              label(244, 168, "Rappel", heat),
            ],
  },
  fractureSupport: {
    foot: [
      "L’os est atteint sous la peau",
      "Un soutien limite les mouvements",
      "La blessure doit être évaluée",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            bone(id, 176, 110, true, s === 1),
            link(
              256,
              62,
              s === 0 ? "Fracture" : "Soutien",
              s === 0 ? "M224 67l-38 30" : "M235 69l17 64",
              heat,
            ),
          ]
        : [
            phone(id, 95, 108, 0.85),
            panel(id, 165, 72, 132, 85, "soot"),
            stroke("M190 115h32l7-10 5 19 10-10h32", "#dce0bd", 4),
            label(92, 165, "Alerter", heat),
            label(229, 170, "Évaluation", cold),
          ],
  },
  concussionRecognition: {
    foot: [
      "Le mouvement se transmet au cerveau",
      "Les signes peuvent rester discrets",
      "Une suspicion impose de sortir du jeu",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            headProfile(id, 179, 112, 1.12, 0, true),
            stream(100, 100, 131, 100, heat),
            stream(242, 131, 212, 131, cold),
            label(180, 165, "Mouvement relatif", heat),
          ]
        : s === 1
          ? [
              clothedPerson(id, 111, 110, 0.9),
              clothedPerson(id, 254, 109, 0.9, true, 14),
              stroke("M276 109v47", "#63776d", 2.9),
              label(110, 167, "Debout", forest),
              label(257, 167, "Appui instable", heat),
            ]
          : [
              surface(id, "M72 79h200v64H72Z", "glass"),
              stroke("M161 80v61m-89-31h200", "#e2e5bb", 1.8),
              clothedPerson(id, 157, 111, 0.54),
              stream(173, 108, 295, 108, heat),
              label(260, 166, "Sortie", heat),
              label(111, 166, "Terrain", forest),
            ],
  },
  ankleLigaments: {
    foot: [
      "Le ligament stabilise l’articulation",
      "La torsion peut abîmer un ligament",
      "Le bilan oriente la reprise",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            ankleBones(id, 155, 109, s === 1),
            link(
              259,
              78,
              s === 0 ? "Ligament" : "Ligament étiré",
              "M223 82l-53 27",
              s === 0 ? forest : heat,
            ),
          ]
        : [
            ankleBones(id, 110, 106, false),
            printedPage(id, 260, 117, 0.77, "form", 4),
            label(262, 166, "Bilan", cold),
          ],
  },
  epoBloodEvidence: {
    foot: [
      "Le signal agit sur la moelle osseuse",
      "Les globules rouges portent l’oxygène",
      "Les contrôles croisent différents indices",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            surface(id, "M74 101q11-28 35-20 30 9 11 23-11 8-1 26-14 17-32 8-24-9-13-37Z", "ember"),
            stream(130, 113, 187, 113),
            moved(239, 110, bone(id, 0, 0, false, false), 0.7),
            label(91, 166, "Rein", heat),
            link(271, 64, "Moelle", "M265 68l-13 35", cold),
          ]
        : s === 1
          ? [
              vial(id, 131, 103, true, 1.01),
              vial(id, 232, 103, true, 1.01),
              ...Array.from({ length: 6 }, (_, i) =>
                oval(
                  219 + (i % 3) * 13,
                  117 + Math.floor(i / 3) * 8,
                  3.6,
                  2.4,
                  paint(id, "ember"),
                  heat,
                ),
              ),
              label(183, 169, "Globules rouges", heat),
            ]
          : [
              vial(id, 91, 111, true),
              medicalChart(id, 139, 73, 161, ["M19 58q24-10 39-2t89-19", "M19 39q29 6 57-2t71 12"]),
              label(90, 165, "Échantillon", heat),
              label(219, 166, "Suivi", cold),
            ],
  },
  dopingControlTrail: {
    foot: [
      "Le prélèvement laisse une trace",
      "Le laboratoire analyse un échantillon",
      "La décision suit une procédure",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            vial(id, 112, 110, true),
            printedPage(id, 249, 111, 0.9, "form", 4),
            label(111, 166, "Flacon", heat),
            label(248, 166, "Traçabilité", cold),
          ]
        : s === 1
          ? [
              vial(id, 93, 114, true),
              medicalChart(id, 146, 72, 152, [
                "M19 68q29 1 35-24 6-24 15 18 9 8 18 0 8-16 16-5 15 6 34 10",
              ]),
              label(94, 163, "Échantillon", heat),
              label(224, 166, "Analyse", cold),
            ]
          : [
              printedPage(id, 88, 110, 0.79, "form", 5),
              stroke("M130 113h43m0 0 37-24h57m-94 24 37 24h57", cold, 2.4),
              label(250, 76, "Vérifier", forest),
              label(252, 163, "Décider", heat),
            ],
  },
} satisfies Record<string, Study>;
