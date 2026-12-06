import { cellCulturedFood } from "./laboratoryPlates";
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
import { produce } from "../editorial/foodOrigins";
import { microbe } from "../editorial/nutritionStudies";
import { headProfile } from "../editorial/mindAndNerves";
import { printedPage } from "../editorial/mediaWorkshop";
import { naturalistMeal, grainSection, appleSection } from "../naturalist/foodArt";

function beaker(
  id: string,
  x: number,
  y: number,
  tone: TransportTone,
  grit = 0,
  naturalist = false,
) {
  return moved(x, y, [
    grounding(id, 0, 45, 37),
    fillPath("M-29-36h58l-6 71q-23 12-46 0Z", "#b1c9c4", "#6a8481", 1.1),
    surface(id, "M-25-2q25 8 50 0l-3 33q-22 12-44 0Z", tone),
    oval(0, -37, 29, 5, "#d6e2d9", "#6e8982"),
    oval(0, -1, 24, 4, "#a5bab0", "#839b89"),
    stroke("M-20-29l3 57m31-50h7m-8 9h7m-8 9h6", "#f1ead3", 1.5),
    naturalist && [
      oval(0, -37, 26.8, 3.8, "none", "#f3f5ef", 1.08),
      stroke("M-27-33l4 60q2 5 7 8m38-64-4 60m-37-28q17 4 38 0m-36 33q18 5 36 0", "#c1d9db", 1.29),
      ...[-21, -12, -3, 6, 15, 24].map((v, i) =>
        stroke(`M${i % 2 ? 14 : 11} ${v}h${i % 2 ? 6 : 9}`, "#678593", i % 2 ? 0.9 : 1.16),
      ),
    ],
    ...Array.from({ length: grit }, (_, i) =>
      oval((i % 5) * 7 - 14, 28 + (i % 3) * 2, 2, 1.3, i % 2 ? "#ae845b" : "#68523e", "#80714d"),
    ),
  ]);
}

function casserole(id: string, x: number, y: number) {
  return moved(x, y, [
    grounding(id, 5, 46, 62),
    surface(id, "M-37 30h74l15 9v9H-51v-9Z", "soot"),
    surface(id, "M-39-15h78l-9 37q-30 12-61 0Z", "steel"),
    oval(0, -15, 39, 11, paint(id, "iron"), dark),
    oval(0, -16, 33, 8, "#779d9b", "#556f6e"),
    stroke("M34-10h24q13 7 2 13H32m-69-15h-14q-12 10 4 15h10", "#586671", 4.5),
    stroke(
      "M33-9h24q10 6 3 10m-95-11h-15q-7 6 3 10m17 16q29 8 56 0m-53-33q25-9 50 0",
      "#aabcc6",
      1.3,
    ),
    ...[
      [-27, -5],
      [-24, 14],
      [24, 14],
      [28, -5],
    ].map(([u, v]) => oval(u!, v!, 1.9, 1.7, "#d4dfe3", "#697d88", 0.92)),
    ...[
      [-19, -19],
      [-6, -11],
      [12, -20],
      [21, -16],
    ].map(([u, v], i) => oval(u!, v!, 2.7 + (i % 2), 1.9, "#dceae9", "#73918f", 0.7)),
    ...[-17, 0, 17].map((a, i) => [
      oval(a, -17 + (i % 2) * 4, 4, 2.5, "#d8e2ce", "#e8ecda"),
      stroke(`M${a - 3} -28q13-8 5-16t-1-13`, "#93a696", 1.6),
      fillPath(`M${a - 4} 33q-3-6 4-13 1 8 5 10l-2 5Z`, "#ca9960", "#ac714c", 0.7),
    ]),
  ]);
}

function bottle(
  id: string,
  x: number,
  y: number,
  tone: TransportTone,
  wide = false,
  naturalist = false,
) {
  return moved(x, y, [
    grounding(id, 0, 46, 29),
    surface(
      id,
      wide
        ? "M-10-45h20v11l18 12v55l-8 8h-40l-8-8v-55l18-12Z"
        : "M-11-43h22v12q19 10 17 24v40q-30 12-56 0V-9q0-15 17-22Z",
      tone,
    ),
    surface(id, "M-13-47h26v9h-26Z", "iron"),
    stroke("M-18-20v42m5-38v26M-9-44v4m5-4v4m5-4v4m5-4v4", "#dfd9bd", 1.15),
    surface(id, "M-21 0q21-4 42 0v22q-21 4-42 0Z", "cream"),
    stroke("M-12 10h22m-22 5H4", "#8c805b", 1.25),
    naturalist && [
      stroke(
        "M-20-24l8-6m25 0 7 6m-36-17h28m-32 73q23 7 42 0m-40-21q17-4 35 0m-34 18q16 4 31 0",
        "#c4b894",
        1.25,
      ),
      ...[-10, -6, -2, 2, 6, 10, 14].map((u, i) =>
        stroke(`M${u} 16v4`, "#56686a", i % 2 ? 0.78 : 1.11),
      ),
    ],
  ]);
}

function jar(
  id: string,
  x: number,
  y: number,
  tone: TransportTone,
  pieces: number,
  dots = false,
  naturalist = false,
) {
  return moved(x, y, [
    grounding(id, 0, 46, 39),
    surface(id, "M-34-34h68v68q-35 16-68 0Z", "glass"),
    surface(id, "M-30-7q30-7 60 0v38q-29 12-60 0Z", tone),
    ...Array.from({ length: pieces }, (_, i) =>
      dots
        ? oval(-21 + (i % 5) * 10, 7 + Math.floor(i / 5) * 8, 2, 2, "#eee0b8", "#ae9965")
        : fillPath(
            `M${-24 + (i % 4) * 13} ${4 + Math.floor(i / 4) * 12}l7-3 4 6-5 6-6-2Z`,
            i % 2 ? "#e1c083" : "#839165",
            "#756746",
            0.72,
          ),
    ),
    surface(id, "M-36-39q36-7 72 0v13q-36 9-72 0Z", "copper"),
    stroke("M-30-35v7m7-8v8m7-9v9m7-9v9m7-9v9m7-9v9m7-9v9m7-9v9m7-8v8m-52 14v44", "#e2d2a5", 1.2),
    naturalist && [
      stroke(
        "M-31-24v54q28 12 61 0m-59-52q27 3 56 0m-57 17q31 5 57-1m-56 35q29 10 56-2",
        "#def0ed",
        1.33,
      ),
      stroke("M-33-36q32-7 66 0m-65 9q28 5 64 0m-38 17h27m-20 1v3", "#a77d57", 1.05),
      ...Array.from({ length: pieces }, (_, i) =>
        oval(
          -20 + (i % 5) * 8,
          10 + Math.floor(i / 5) * 7,
          1.25,
          0.87,
          i % 2 ? "#ffd08d" : "#a8b681",
          "#a4865f",
          0.54,
        ),
      ),
    ],
  ]);
}

function microscope(
  id: string,
  x: number,
  y: number,
  tone: TransportTone,
  active = false,
  naturalist = false,
) {
  return moved(x, y, [
    oval(0, 0, 39, 38, paint(id, tone), "#5a7068"),
    oval(0, 0, 31, 31, "none", "#d5c69f"),
    stroke("M26 26l19 19", "#556965", 10),
    stroke("M27 25l16 16", "#acc1b1", 3),
    naturalist && [
      oval(0, 0, 36.5, 35.9, "none", "#dce7dc", 1.25),
      oval(0, 0, 28.5, 27.7, "none", "#86a3a2", 1.05),
      stroke("M-28-14q8-11 20-14m5 56q16-2 28-14m5 19 14 13", "#f7faec", 1.22),
    ],
    ...[-17, 0, 14].map((a, i) =>
      microbe(id, a, [-9, 12, -4][i]!, 0.54, active ? "ember" : "steel", i * 45),
    ),
    active && [
      oval(-11, -15, 2.5, 2.5, "#ead39a", "#987146"),
      oval(8, 7, 2, 2, "#ead39a", "#987146"),
      oval(19, 14, 2.7, 2.7, "#ead39a", "#987146"),
    ],
  ]);
}

function cardChart(
  id: string,
  x: number,
  y: number,
  w: number,
  mode: "rise" | "settle" | "coupled" | "study" | "treatment",
) {
  const lines = {
    rise: [`M16 68q${w * 0.38} 4 ${w * 0.52}-39t${w * 0.29}-13`],
    settle: [`M16 64q${w * 0.17}-37 ${w * 0.4}-42l${w * 0.42}-3`],
    coupled: [
      `M16 63q${w * 0.25}-43 ${w * 0.47}-17t${w * 0.34}-26`,
      `M16 47q${w * 0.22}-19 ${w * 0.45}-12t${w * 0.37}-15`,
    ],
    study: [`M16 30h${w - 30}`, `M16 58h${w - 30}`],
    treatment: [`M16 38q${w * 0.44} 8 ${w * 0.82} 18`, `M16 41q${w * 0.25} 1 ${w * 0.82}-20`],
  };
  return moved(x, y, [
    panel(id, 0, 0, w, 82, "cream"),
    stroke(
      `M14 12v59h${w - 24}m-${w - 24}-48h${w - 25}m-${w - 25} 19h${w - 25}`,
      "#b4ad87",
      1,
      "3 4",
    ),
    stroke(
      `M15 10v61h${w - 24}m-${w - 24} 0v5m${(w - 24) / 2} -5v5m${(w - 24) / 2} -5v5`,
      "#607984",
      1.14,
    ),
    ...[19, 35, 51, 67].map((b) => stroke(`M11 ${b}h6`, "#607984", 0.95)),
    ...lines[mode].map((d, i) => stroke(d, i ? heat : cold, 2.5, i ? "5 3" : undefined)),
    mode === "study" &&
      [16, w - 15].flatMap((a) =>
        [30, 58].map((b) => oval(a, b, 3, 3, paint(id, b === 30 ? "glass" : "ember"), dark)),
      ),
  ]);
}

function dayClock(id: string, x: number, y: number, compressed: boolean, amounts: boolean) {
  const angles = compressed ? [20, 70, 120] : [5, 102, 216];
  return moved(x, y, [
    grounding(id, 0, 52, 54),
    oval(0, 0, 51, 51, paint(id, "steel"), "#536a75", 1.25),
    oval(0, 0, 48, 48, paint(id, "cream"), "#857454"),
    oval(0, 0, 45, 45, "none", "#efe4c9", 1.1),
    ...[
      [-38, -32],
      [39, -31],
      [-38, 32],
      [39, 31],
    ].map(([u, v]) => oval(u!, v!, 1.25, 1.25, "#b2c3c6", "#6f858e", 0.75)),
    oval(0, 0, 42, 42, "none", "#c1b188"),
    ...Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      return stroke(
        `M${Math.sin(a) * 36} ${Math.cos(a) * 36}L${Math.sin(a) * 42} ${Math.cos(a) * 42}`,
        "#827654",
        1.25,
      );
    }),
    compressed && stroke("M0-32A32 32 0 0 1 27.7 16", "#5b8f86", 4.6),
    ...angles.map((n, i) => {
      const a = (n * Math.PI) / 180,
        r = amounts ? [8, 11, 5][i]! : 5.5;
      return oval(Math.sin(a) * 28, -Math.cos(a) * 28, r, r, paint(id, "copper"), "#806348");
    }),
    oval(0, 0, 2, 2, "#947b56", "#947b56"),
  ]);
}

function spoon(id: string, x: number, y: number, grain: number) {
  return moved(x, y, [
    grounding(id, 4, 46, 23),
    surface(id, "M-5-2h10l-2 43-6 2Z", "steel"),
    oval(0, -12, 17, 23, paint(id, "steel"), dark),
    oval(0, -14, 13, 18, paint(id, "cream"), "#a49163"),
    stroke("M-11-27q-9 13-1 24m17-35q9 1 11 14m-18 25v38m-3 3h7", "#e8e8d1", 1.24),
    stroke("M-9-24q-6 10 0 19m6-21q9-2 11 6m-9 10 6-4", "#bc9656", 0.95),
    ...Array.from({ length: grain }, (_, i) =>
      oval(
        (i % 3) * 5 - 5,
        (i % 4) * 6 - 26,
        grain > 5 ? 1.5 : 3,
        2.3,
        paint(id, "copper"),
        "#a0774c",
      ),
    ),
  ]);
}

function fiber(id: string, x: number, y: number, active: boolean) {
  return moved(x, y, [
    grounding(id, 0, 32, 59),
    surface(id, "M-58 8q27-43 65-25l47 2v32L8 20q-41 22-66-12Z", "ember"),
    oval(54, 1, 16, 17, paint(id, "ember"), "#9d654b"),
    oval(54, 1, 13, 14, "none", "#e4b295", 1.15),
    ...[-38, -23, -10, 5, 21, 36].map((u, i) =>
      stroke(`M${u} ${i % 2 ? 5 : 3}l3-10m1 12 4-9`, "#ba735d", 0.86),
    ),
    stroke("M-52 8q28-24 47-22m-36 28q30 10 54 1m-1 0h26", "#f2cdb0", 1.17),
    ...[-8, -2, 3, 8].map((a, i) => [
      stroke(`M-47 ${7 + a}Q-18 ${a - 16} 35 ${a}`, i % 2 ? "#f0c9a8" : "#a45c45", 1.35),
      oval(48 + (i % 2) * 11, a, 3, 2, active ? "#f6cc8d" : "#b26d53", "#9a5b45"),
    ]),
  ]);
}

function cropLeaf(id: string, x: number, y: number, fan: boolean, scale = 1) {
  const blades = fan
    ? ["M0 31Q-62-25-21-53 4-39 0 31Z", "M0 31Q-3-59 24-60 41-23 0 31Z"]
    : ["M0 31q-10-55-40-79-7 39 40 79Z", "M0 31q16-67 43-74 6 39-43 74Z"];
  return moved(
    x,
    y,
    [
      grounding(id, 0, 35, 44),
      ...blades.map((d, i) => fillPath(d, i ? "#789c69" : "#5f855a", "#516b50", 1.15)),
      stroke(
        fan
          ? "M-24-45q-2 28 22 68m1 2q20-37 25-74m-42 38-9-6m16 21 3-10m10 11 11-2m-5-8 10-1m-4-10 9-5"
          : "M-40-40q13 27 35 62m15-23 27-26m-26 17-8 3m19-29 1 11m-49 14 13 3m-11 5 15 1",
        "#a9bd8b",
        1.12,
      ),
      stroke(
        fan ? "M0 29q-20-40-22-69m22 69q22-36 25-75" : "M0 31q-18-33-35-65m35 65q22-41 38-62",
        "#e2dfab",
        1.55,
      ),
      stroke("M0 29l-4 10m4-10 7 10", "#68724b", 2),
    ],
    scale,
  );
}

function root(id: string, x: number, y: number, section: boolean) {
  return moved(x, y, [
    grounding(id, -5, 29, 64),
    surface(id, "M-63-1q19-28 62-24l52 6 10 12-11 20-45 9q-47 2-68-23Z", "copper"),
    stroke(
      "M-49-8l7-2m4 14 6-2m12-15 7 2m14 17 10-3m10-16 10 1m-7 13 12-3m-80 13 10-1m13 5 8-2m43 1 9-4",
      "#755740",
      1.4,
    ),
    section && [
      oval(53, -5, 13, 19, paint(id, "copper"), "#896546"),
      oval(55, -5, 9, 15, paint(id, "cream"), "#ac9165"),
      stroke("M53-14q7 9 1 17", "#e1cba0"),
    ],
  ]);
}

export function insect(id: string, x: number, y: number, cricket: boolean, scale = 1) {
  return moved(
    x,
    y,
    [
      grounding(id, -4, 24, 54),
      cricket
        ? [
            stroke(
              "M-27-1l-16 17-11 5m32-17 16 15 13 1m-9-10 19 9h15M15-9q21-21 46-16M17-10q25-35 40-31",
              "#6a5940",
              1.85,
            ),
            surface(id, "M-47 3q6-15 33-20l26 5-4 14-32 10Z", "glass"),
            surface(id, "M-33 2q25-17 44-14l-16 13-25 6Z", "copper"),
            oval(14, -4, 11, 11, paint(id, "copper"), "#6c563d"),
            oval(17, -8, 2.6, 2.6, "#43382b", "#ad955d"),
            stroke("M-85 22h20m34-17-10 11 10 6", "#6a5940", 2),
          ]
        : Array.from({ length: 9 }, (_, i) => [
            oval(
              i * 9 - 36,
              Math.sin(i * 0.5) * 5,
              7,
              8 - i * 0.2,
              paint(id, i % 2 ? "copper" : "cream"),
              "#927150",
            ),
            i > 6 && stroke(`M${i * 9 - 36} 7l-4 7`, "#766344", 1.3),
          ]),
    ],
    scale,
  );
}

function pregnancyProfile(id: string, x: number, stage: number) {
  const size = 8 + stage * 5.45;
  return moved(x, 109, [
    grounding(id, 0, 45, 33),
    fillPath(
      "M-10-25q-13-13-13-30 4-16 17-17 14-1 21 9l2 9 5 5-5 3q0 12-11 10l-1 10Z",
      "#d4a386",
      "#8f6657",
      1.1,
    ),
    fillPath(
      "M-18-28q-8-5-7-19-3-18 10-26 20-9 31 9l-7 4q-3 12-10 5-7 3-7 16Z",
      "#77574a",
      "#624a41",
      0.95,
    ),
    stroke("M8-59q-8 5-8 14m11-8 6 0m-9 8q5 4 9 2", "#9d6a53", 0.93),
    fillPath(
      `M-12-29q-14 15-18 39l1 28h55q5-13 ${-5 + size} -23t${-size} -24Q10-24 5-27Z`,
      paint(id, stage === 1 ? "steel" : "glass"),
      "#617e89",
      1.2,
    ),
    stroke(
      `M-15-19q13 6 15 18m-18 18q16 4 ${11 + size} 0m-31 13q20-2 ${29 + size} -5`,
      "#b8cacf",
      1.15,
    ),
    fillPath(
      `M-13-22q5-4 9 2l4 14 ${8 + size} 12q2 6-5 8l-${10 + size} -7q-6-4-9-13Z`,
      "#e0b192",
      "#976f5c",
      1.08,
    ),
  ]);
}
function seatedExercise(id: string, x: number, y: number) {
  return moved(x, y, [
    surface(id, "M-30-13h66v10h-66Zm-6-37h9v39h-9Zm7 39h6V40h-6Zm51 0h6V40h-6Z", "iron", 1),
    stroke("M-32-3h61m-58 26h56", "#91a8b1", 1.1),
    fillPath(
      "M2-32q6-19 22-17 12 2 12 15l4 5-5 5-1 8-13 2-5 10 5 8 20 10 4 16h-9L20 21-1 11-5-5Z",
      "#c99e81",
      "#866853",
      1.2,
    ),
    fillPath("M-1-3q2-12 12-14l12 4q5 10-3 21l-10 6-17-5Z", paint(id, "glass"), "#688085", 1.05),
    fillPath("M-7 9l18 1 17 12 7 19H23l-9-16-16-4Z", paint(id, "steel"), "#557081", 1.15),
    stroke("M-4-8l9 15 18 2m4 10 4 13m-9-78q5-4 11 4", "#e3d8c3", 1.15),
    fillPath("M22 37l10 0 13 8-2 3H22Zm13-5 11 0 10 8v4H40Z", "#4c6070", "#435968", 1),
  ]);
}

export const nutritionPlates = {
  potableEmergency: {
    naturalist: true,
    foot: [
      "Une eau limpide peut contenir des germes",
      "Chaleur contre les germes",
      "Pollution chimique : autre source",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            beaker(id, 102, 108, "ember", 13, true),
            beaker(id, 252, 108, "glass", 13, true),
            stream(145, 115, 209, 115, cold),
            link(255, 165, "Dépôt", "M249 150l1-9", dark),
          ]
        : s === 1
          ? [
              casserole(id, 171, 104),
              link(251, 80, "Vapeur", "M208 86l19-3", cold),
              label(178, 183, "Ébullition", heat),
            ]
          : [
              bottle(id, 103, 111, "copper", true, true),
              casserole(id, 252, 104),
              stroke("M164 101l22 23m0-23-22 23", heat, 2.65),
              label(97, 166, "Polluant", heat),
              label(249, 166, "Eau", cold),
            ],
  },
  antioxidantEvidence: {
    naturalist: true,
    foot: [
      "Le tube teste une réaction",
      "Un fruit rassemble plusieurs composés",
      "Comparer des effets mesurés",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            beaker(id, 110, 113, "ember", 0, true),
            beaker(id, 253, 113, "cream", 0, true),
            stream(154, 114, 210, 114),
            label(107, 57, "Avant", heat),
            label(254, 57, "Après réaction", cold),
          ]
        : s === 1
          ? [
              produce(id, 108, 104, 1.14, "apple"),
              appleSection(id, 225, 109),
              link(267, 62, "Peau", "M255 68l-11 14", forest),
              label(218, 162, "Chair et pépins", dark),
            ]
          : [
              cardChart(id, 74, 69, 212, "study"),
              label(118, 161, "Début", cold),
              label(244, 161, "Suivi", cold),
              link(175, 60, "Groupes", "M170 59v7", dark),
            ],
  },
  nutritionDefense: {
    naturalist: true,
    foot: [
      "Plusieurs apports dans un repas",
      "Les cellules utilisent des nutriments",
      "Un besoin n’est pas une dose maximale",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            naturalistMeal(id, 139, 113, 1.12, "vegetarian"),
            produce(id, 248, 105, 0.87, "apple"),
            label(140, 59, "Aliments variés", forest),
            label(248, 154, "Micronutriments", heat),
          ]
        : s === 1
          ? [
              ...["copper", "glass", "ember"].map((tone, i) =>
                oval(83, 82 + i * 35, 9, 9, paint(id, tone as TransportTone), dark),
              ),
              stream(111, 115, 152, 115),
              oval(221, 112, 47, 37, paint(id, "glass"), "#647d73"),
              oval(224, 112, 17, 13, paint(id, "steel"), "#687e78"),
              stroke("M185 104q13-21 42-20m-37 39q21 19 52 10", "#c4c7a6", 1.5),
              label(225, 62, "Cellule immunitaire", cold),
              label(87, 169, "Apports", forest),
            ]
          : [
              cardChart(id, 72, 71, 217, "settle"),
              label(112, 167, "Apport faible", heat),
              label(242, 167, "Apport suffisant", cold),
            ],
  },
  dietInflammation: {
    naturalist: true,
    foot: [
      "Une assiette est un instantané",
      "Les repas forment des habitudes",
      "Un marqueur se suit dans le temps",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            naturalistMeal(id, 183, 115, 1.24, "varied"),
            stroke("M109 83V65h31m110 18V65h-31m-110 81v16h31m110-16v16h-31", gold, 1.8),
            label(185, 60, "Un repas", dark),
          ]
        : s === 1
          ? [
              ...Array.from({ length: 3 }, (_, i) =>
                naturalistMeal(
                  id,
                  76 + i * 104,
                  111,
                  0.8,
                  (["grain", "plant", "vegetarian"] as const)[i]!,
                ),
              ),
              stroke("M48 150h264", gold, 1.6),
              label(80, 167, "Jour 1", dark),
              label(182, 167, "Jour 2", dark),
              label(286, 167, "Jour 3", dark),
            ]
          : [
              beaker(id, 77, 112, "ember", 0, true),
              cardChart(id, 129, 72, 181, "treatment"),
              label(76, 165, "Prélèvement", heat),
              label(225, 162, "Suivi du groupe", cold),
            ],
  },
  childhoodTable: {
    naturalist: true,
    foot: [
      "La texture évolue progressivement",
      "La table peut être partagée",
      "L’appétit se découvre en mangeant",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            spoon(id, 79, 108, 0),
            spoon(id, 179, 108, 7),
            spoon(id, 281, 108, 3),
            label(79, 165, "Lisse", cold),
            label(179, 165, "Écrasé", forest),
            label(282, 165, "Morceaux", heat),
          ]
        : s === 1
          ? [
              naturalistMeal(id, 110, 109, 1.13, "grain"),
              naturalistMeal(id, 256, 118, 0.74, "grain"),
              label(109, 58, "Adulte", cold),
              label(255, 77, "Enfant", forest),
              stroke("M156 153h52m-26-7v14", gold, 1.4),
            ]
          : [
              naturalistMeal(id, 108, 109, 0.85, "plant"),
              naturalistMeal(id, 247, 109, 0.85, "plant"),
              oval(248, 109, 30, 19, paint(id, "cream"), "#b6a785"),
              label(109, 158, "Continue", forest),
              label(246, 158, "Rassasié", cold),
            ],
  },
  athleteFuel: {
    naturalist: true,
    foot: [
      "Les réserves participent à l’effort",
      "L’eau entre et sort du corps",
      "Les tissus récupèrent après l’effort",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            naturalistMeal(id, 97, 112, 0.85, "grain"),
            stream(146, 111, 185, 111),
            fiber(id, 250, 111, true),
            label(250, 66, "Glycogène", heat),
          ]
        : s === 1
          ? [
              bottle(id, 89, 110, "glass", false, true),
              headProfile(id, 246, 116, 0.88, 0),
              stream(132, 103, 184, 103),
              stream(265, 123, 309, 145, heat),
              label(159, 90, "Apports", cold),
              label(286, 161, "Pertes", heat),
            ]
          : [
              fiber(id, 179, 110, true),
              ...[-32, 5, 33].map((a, i) =>
                oval(179 + a, 149, 4.2, 4.2, paint(id, i === 1 ? "ember" : "glass"), dark),
              ),
              label(179, 66, "Faisceau musculaire", heat),
              label(179, 168, "Acides aminés", forest),
            ],
  },
  dietMentalHealth: {
    naturalist: true,
    foot: [
      "Deux éléments peuvent évoluer ensemble",
      "Comparer l’évolution de deux groupes",
      "Un résultat dépend aussi du contexte",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            cardChart(id, 74, 71, 215, "coupled"),
            label(103, 162, "Habitudes", cold),
            label(253, 162, "Humeur", heat),
          ]
        : s === 1
          ? [
              cardChart(id, 74, 69, 215, "study"),
              label(100, 163, "Avant", cold),
              label(259, 163, "Après", heat),
              label(174, 60, "Deux groupes", dark),
            ]
          : [
              cardChart(id, 86, 68, 186, "treatment"),
              oval(201, 110, 29, 26, "none", "#6d8580"),
              stroke("M220 131l25 31", "#6d8580", 5),
              label(129, 163, "Résultats suivis", dark),
              label(250, 59, "Contexte", forest),
            ],
  },
  pregnancyNutrition: {
    naturalist: true,
    foot: [
      "Les besoins évoluent au fil des mois",
      "Le suivi tient compte des besoins",
      "La sécurité dépend de la préparation",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            ...[0, 1, 2].map((i) => pregnancyProfile(id, 77 + i * 100, i)),
            label(77, 168, "Début", cold),
            label(177, 168, "Milieu", forest),
            label(279, 168, "Fin", heat),
          ]
        : s === 1
          ? [
              naturalistMeal(id, 106, 112, 0.95, "vegetarian"),
              printedPage(id, 248, 114, 0.95, "form", 4),
              label(112, 57, "Folate et fer", forest),
              label(251, 164, "Suivi", dark),
            ]
          : [
              casserole(id, 102, 103),
              bottle(id, 252, 107, "glass", false, true),
              stroke("M287 75v49", cold, 3.15),
              oval(287, 127, 6, 6, paint(id, "ember"), heat),
              label(103, 179, "Cuisson", heat),
              label(264, 161, "Conservation", cold),
            ],
  },
  fastingWindow: {
    naturalist: true,
    foot: [
      "Une fenêtre indique des heures",
      "Les mêmes repas à d’autres heures",
      "La quantité est une autre variable",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            dayClock(id, 180, 112, true, false),
            link(280, 78, "Fenêtre", "M252 82l-35 15", cold),
            label(178, 169, "24 heures", dark),
          ]
        : [
            dayClock(id, 102, 108, false, false),
            dayClock(id, 257, 108, true, s === 2),
            label(102, 166, "Journée A", cold),
            label(257, 166, "Journée B", heat),
            stream(156, 109, 202, 109, forest),
          ],
  },
  sleepAndMeals: {
    naturalist: true,
    foot: [
      "Le rythme répond à différents signaux",
      "La caféine peut agir plus longtemps",
      "Sommeil et appétit se répondent",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            dayClock(id, 114, 111, true, false),
            naturalistMeal(id, 251, 110, 0.8, "vegetarian"),
            label(109, 162, "Soir", cold),
            label(252, 163, "Repas", forest),
          ]
        : s === 1
          ? [
              beaker(id, 71, 104, "copper", 0, true),
              cardChart(id, 118, 72, 189, "coupled"),
              label(72, 157, "Caféine", heat),
              label(221, 166, "Vigilance", cold),
            ]
          : [
              oval(83, 108, 34, 34, paint(id, "cream"), gold),
              fillPath("M99 78q-17 42 14 52-33 25-54-8-13-32 40-44Z", "#697f7d", "#567171"),
              naturalistMeal(id, 261, 107, 0.85, "vegetarian"),
              stream(128, 100, 206, 100, cold),
              stream(206, 124, 129, 124, forest),
              label(84, 157, "Sommeil", cold),
              label(259, 157, "Appétit", forest),
            ],
  },
  ageingNutrition: {
    naturalist: true,
    foot: [
      "Une assiette peut varier ses sources",
      "L’appétit peut changer dans la journée",
      "Bouger et manger soutiennent la force",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            naturalistMeal(id, 176, 115, 1.25, "varied"),
            link(77, 69, "Légumineuses", "M117 73l33 30", forest),
            link(283, 79, "Autre source", "M254 83l-50 16", heat),
          ]
        : s === 1
          ? [
              ...Array.from({ length: 3 }, (_, i) =>
                naturalistMeal(
                  id,
                  77 + 103 * i,
                  107,
                  0.66 + (i % 2) * 0.08,
                  (["morning", "plant", "varied"] as const)[i]!,
                ),
              ),
              label(78, 156, "Matin", cold),
              label(180, 156, "Midi", forest),
              label(282, 156, "Soir", heat),
            ]
          : [
              fiber(id, 103, 112, true),
              seatedExercise(id, 258, 109),
              label(98, 163, "Muscle", heat),
              label(261, 163, "Mouvement", cold),
            ],
  },
  fodmapReintroduction: {
    naturalist: true,
    foot: [
      "Des glucides peuvent fermenter",
      "Changer un élément à la fois",
      "Réintégrer ce qui est toléré",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            surface(id, "M61 85q90-24 231-10v66q-128 31-231-5Z", "glass"),
            stroke("M63 91q100 29 223-5M64 131q110-19 225-12", "#eee1b8", 1.35),
            ...[98, 153, 211, 250].map((a, i) =>
              microbe(id, a, 114 + (i % 2) * 9, 0.64, "ember", i * 38),
            ),
            ...[134, 184, 227].map((a, i) => oval(a, 97 - i * 4, 4 + i, 4 + i, "none", cold)),
            label(248, 162, "Gaz", cold),
            label(155, 60, "Côlon", dark),
          ]
        : s === 1
          ? [
              panel(id, 67, 69, 222, 82),
              ...Array.from({ length: 3 }, (_, i) => [
                block(88 + 61 * i, 91, 41, 39, paint(id, i === 1 ? "copper" : "steel"), dark, 2),
                label(109 + 61 * i, 119, String(i + 1), dark),
              ]),
              label(181, 165, "Familles comparées", forest),
            ]
          : [
              naturalistMeal(id, 106, 110, 0.9, "grain"),
              naturalistMeal(id, 250, 110, 0.96, "vegetarian"),
              stream(163, 112, 188, 112),
              label(105, 161, "Ajustement", cold),
              label(254, 161, "Variété retrouvée", forest),
            ],
  },
  weeklyFoodGuide: {
    naturalist: true,
    foot: [
      "La variété se voit dans l’ensemble",
      "Un repère peut porter sur la semaine",
      "Un changement dans un repas compte",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            produce(id, 84, 113, 0.86, "greens"),
            grainSection(id, 175, 109, 0.65),
            produce(id, 268, 113, 0.88, "apple"),
            label(84, 157, "Légumes", forest),
            label(175, 157, "Céréales", heat),
            label(270, 157, "Fruits", heat),
          ]
        : s === 1
          ? [
              panel(id, 47, 76, 264, 70),
              ...Array.from({ length: 7 }, (_, i) => {
                const x = 65 + 37 * i;
                return [
                  block(
                    x - 11,
                    109,
                    27,
                    24,
                    paint(id, [1, 5].includes(i) ? "copper" : "steel"),
                    dark,
                    2,
                  ),
                  label(x + 2, 101, "LMmJVSD"[i]!, dark),
                ];
              }),
              label(180, 163, "Deux repas illustrés", forest),
            ]
          : [
              naturalistMeal(id, 106, 109, 0.88, "grain"),
              naturalistMeal(id, 251, 109, 0.88, "vegetarian"),
              stream(157, 110, 198, 110),
              label(105, 163, "Repas A", cold),
              label(251, 163, "Repas B", forest),
            ],
  },
  foodborneExposure: {
    naturalist: true,
    foot: [
      "Une contamination peut rester invisible",
      "Plusieurs personnes partagent un repas",
      "Rechercher des expositions communes",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            naturalistMeal(id, 102, 112, 0.88, "varied"),
            microscope(id, 234, 109, "glass", true, true),
            link(268, 60, "Grossissement", "M253 65l-8 12", cold),
          ]
        : s === 1
          ? [
              naturalistMeal(id, 75, 114, 0.74, "varied"),
              ...[76, 119, 151].flatMap((y, i) => [
                stream(119, 114, 203, y, cold),
                headProfile(id, 249, y, 0.54, 0, false, i % 2 === 0),
              ]),
              label(74, 166, "Même plat", heat),
            ]
          : [
              cardChart(id, 67, 69, 226, "study"),
              label(101, 163, "Repas", cold),
              label(255, 163, "Symptômes", heat),
              label(179, 60, "Comparer les horaires", dark),
            ],
  },
  canningSafety: {
    naturalist: true,
    foot: [
      "Un bocal est un milieu fermé",
      "Le procédé dépend du produit",
      "L’aspect ne suffit pas à juger",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            jar(id, 168, 108, "copper", 11, false, true),
            link(258, 78, "Fermeture", "M211 82l-9-7", heat),
            link(258, 120, "Aliment", "M219 122l-16 4", forest),
          ]
        : s === 1
          ? [
              jar(id, 99, 111, "ember", 10, false, true),
              jar(id, 256, 111, "glass", 9, false, true),
              label(98, 163, "Plus acide", heat),
              label(255, 163, "Peu acide", forest),
              stroke("M154 91l20 26 18-22", "#ac966c", 1.8),
            ]
          : [
              jar(id, 101, 111, "copper", 9, false, true),
              microscope(id, 240, 109, "cream", true, true),
              label(105, 163, "Aspect ordinaire", dark),
              label(241, 61, "Risque invisible", heat),
            ],
  },
  foragedLookalikes: {
    naturalist: true,
    foot: [
      "La silhouette seule ne suffit pas",
      "Une feuille toxique peut se glisser",
      "Photographier la plante entière",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            cropLeaf(id, 98, 115, false),
            cropLeaf(id, 261, 115, true),
            label(99, 163, "Ail des ours", forest),
            label(260, 163, "Colchique", heat),
          ]
        : s === 1
          ? [
              surface(id, "M88 108h188l-21 46H109Z", "copper"),
              ...[119, 158, 205, 240].map((a, i) => cropLeaf(id, a, 105, i === 2, 0.67)),
              ...[119, 124, 131, 139, 147].map((y) =>
                stroke(`M${106 + (y - 119) * 0.38} ${y}h${157 - (y - 119) * 0.7}`, "#b0986d", 1.35),
              ),
              label(181, 167, "Panier mélangé", heat),
            ]
          : [
              panel(id, 83, 62, 191, 83, "iron"),
              cropLeaf(id, 174, 112, true, 0.76),
              stroke("M107 90V76h18m129 14V76h-18m-129 42v13h18m129-13v13h-18", gold, 1.7),
              label(182, 167, "Plante et milieu", forest),
            ],
  },
  grainMycotoxins: {
    naturalist: true,
    foot: [
      "Des filaments colonisent des grains",
      "Toxine et moisissure sont distinctes",
      "La mesure porte sur un échantillon",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            ...[-2, -1, 0, 1, 2].map((a, i) =>
              produce(id, 179 + a * 45, 122 + (i % 2) * 10, 0.53, "grain"),
            ),
            stroke(
              "M89 130q39-42 82-18t102-9m-110 8q3-17 20-33m7 39q33 9 50 1m-96-13-19-16",
              "#66816a",
              2.2,
            ),
            label(180, 67, "Filaments", forest),
          ]
        : s === 1
          ? [
              grainSection(id, 94, 110, 0.8),
              microscope(id, 239, 110, "glass", true, true),
              label(244, 59, "Substance", heat),
              label(94, 157, "Grains", dark),
            ]
          : [
              beaker(id, 99, 112, "cream", 7, true),
              cardChart(id, 156, 71, 144, "rise"),
              label(97, 164, "Échantillon", forest),
              label(228, 166, "Analyse", cold),
            ],
  },
  foodContact: {
    naturalist: true,
    foot: [
      "Le matériau touche directement l’aliment",
      "Une interférence peut se produire",
      "Les sources d’exposition s’additionnent",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            surface(id, "M68 101l47-28h175l-44 27Z", "cream"),
            surface(id, "M68 101h178v31H68Z", "glass"),
            surface(id, "M68 132h178l44-23v12l-45 26H68Z", "steel"),
            ...[111, 157, 205].map((x) => stream(x, 139, x, 116, heat)),
            label(277, 155, "Matériau", cold),
            label(179, 63, "Aliment", forest),
          ]
        : s === 1
          ? [
              stroke("M79 115q80-26 143 1t57 17", "#7d8d76", 10),
              oval(125, 109, 8, 7, paint(id, "glass"), dark),
              oval(176, 111, 7, 7, paint(id, "ember"), heat),
              surface(id, "M217 107v-19h10l6 9 6-9h9v23Z", "copper"),
              link(145, 63, "Hormone", "M146 68l-18 35", cold),
              link(205, 161, "Autre substance", "M183 144l-6-25", heat),
            ]
          : [
              bottle(id, 77, 106, "glass", false, true),
              produce(id, 175, 100, 0.71, "apple"),
              jar(id, 274, 105, "copper", 7, false, true),
              stroke("M78 154v7h199v-7m-102 6v8", forest, 1.5),
              label(177, 60, "Sources multiples", forest),
            ],
  },
  fermentedFoods: {
    foot: [
      "Chaque aliment apporte un milieu",
      "La fermentation transforme le milieu",
      "Le nombre de microbes peut varier",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            bottle(id, 100, 108, "cream"),
            produce(id, 254, 107, 1.04, "greens"),
            label(100, 165, "Lait", cold),
            label(257, 161, "Chou", forest),
          ]
        : s === 1
          ? [
              jar(id, 105, 112, "glass", 11),
              microscope(id, 241, 109, "glass"),
              ...[87, 100, 116].map((x, i) => oval(x, 113 - i * 4, 3.1, 3.1, "none", "#ede3c3")),
              label(242, 60, "Transformation", forest),
            ]
          : [
              jar(id, 103, 108, "cream", 15, true),
              jar(id, 256, 108, "cream", 2, true),
              label(104, 163, "Microbes vivants", cold),
              label(252, 163, "Variable", heat),
            ],
  },
  cassavaSafety: {
    foot: [
      "Des composés dans la racine",
      "La transformation agit de plusieurs façons",
      "L’innocuité dépend du procédé",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            root(id, 165, 121, true),
            link(256, 73, "Chair", "M253 77l-32 29", heat),
            label(151, 165, "Racine de manioc", dark),
          ]
        : s === 1
          ? [
              root(id, 101, 113, false),
              beaker(id, 251, 111, "cream", 5),
              stream(156, 121, 205, 121),
              label(104, 157, "Matière", heat),
              label(250, 167, "Transformation", forest),
            ]
          : [
              produce(id, 102, 115, 0.91, "grain"),
              beaker(id, 251, 111, "glass", 4),
              label(105, 163, "Produit", heat),
              label(252, 166, "Échantillon", cold),
              stream(149, 119, 205, 119),
            ],
  },
  edibleInsects: {
    foot: [
      "Le grillon et le ténébrion diffèrent",
      "La production dépend des conditions",
      "La forme du produit peut changer",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            insect(id, 102, 119, true),
            insect(id, 250, 117, false, 0.97),
            label(99, 161, "Grillon", forest),
            label(253, 161, "Larve", heat),
          ]
        : s === 1
          ? [
              panel(id, 61, 97, 101, 55, "steel"),
              panel(id, 201, 97, 105, 55, "copper"),
              insect(id, 107, 121, false, 0.72),
              insect(id, 253, 126, true, 0.69),
              stream(104, 62, 104, 90, cold),
              stream(253, 64, 253, 90, heat),
              label(181, 57, "Intrants", dark),
            ]
          : [
              jar(id, 108, 108, "copper", 8),
              jar(id, 253, 108, "cream", 4, true),
              label(107, 164, "Entiers", forest),
              label(252, 164, "Farine", heat),
            ],
  },
  cellCulturedFood,
} satisfies Record<string, Study>;
