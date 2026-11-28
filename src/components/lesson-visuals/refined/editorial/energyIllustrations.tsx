import {
  type Study,
  automobile,
  block,
  cold,
  dark,
  duct,
  exchanger,
  fillPath,
  forest,
  grounding,
  heat,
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
} from "./art";

function station(id: string, x: number, y: number, s: number, kind: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 35, 58),
      tile(id, -51, 22, 103, 15, "iron", 9),
      ...(kind === 0
        ? [
            surface(id, "M-39 20l11-36h42l13 36Z", "steel", 1.13),
            stroke("M-31 4h52m-34-22v-21h11v21", "#879689", 2),
          ]
        : kind === 1
          ? [
              stroke("M-15 23V-25m28 48v-37", "#6e887d", 3.3),
              ...[-15, 13].map((a, i) =>
                stroke(`M${a - 13} ${-26 + i * 10}l25 0m-12 0 8-11m-8 11 0 11`, "#8da398", 2),
              ),
            ]
          : [
              surface(id, "M-47 24v-35l27-22 21 20 20-12 21 18v30Z", "cream", 1.13),
              ...[-34, -12, 9, 28].map((a) => block(a, 3, 10, 14, paint(id, "glass"), dark, 1)),
            ]),
    ],
    s,
  );
}
function transformerLine(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      surface(id, "M-25 45l12-29 4-38h18l4 38 12 29Z", "iron", 1.22),
      stroke("M-19 30l33-20-26-24m27 38-27-22L7-19", "#aabca0", 1.61),
      stroke("M-34-10h67m-55-8h45", "#809a81", 2.35),
      ...[-30, -15, 16, 30].map((x) => oval(x, -10, 2.4, 4, paint(id, "copper"), dark)),
    ],
    s,
  );
}
function generator(id: string, s: number, coal = false) {
  return [
    tile(id, 41, 148, 275, 20, "iron", 12),
    tank(id, 49, 79, 65, 69, coal ? "ember" : "steel", 0.48),
    exchanger(id, 136, 104, 0.52, "copper"),
    rotor(id, 202, 110, 33, s === 1 ? "copper" : "steel"),
    motor(id, 275, 114, 0.56),
    duct("M81 81V68h52v13", heat, s === 0),
    duct("M158 100h25", forest, s === 1),
    duct("M229 114h20", forest, s === 2),
    s === 0
      ? label(84, 60, coal ? "Chaudière" : "Réacteur", heat)
      : s === 1
        ? label(202, 65, "Turbine", cold)
        : label(274, 68, "Générateur", cold),
  ];
}
function nucleus(id: string, x: number, y: number, s: number, total: number) {
  return moved(
    x,
    y,
    [
      ...Array.from({ length: total }, (_, i) => {
        const a = i % Math.max(2, total > 7 ? 5 : 3),
          b = Math.floor(i / (total > 7 ? 5 : 3));
        return oval(
          a * 10 + (b % 2) * 5 - (total > 7 ? 22 : 10),
          -7 + b * 9 + Math.sin(a * 1.25) * 2,
          6.6,
          6.5,
          paint(id, i % 2 ? "copper" : "glass"),
          dark,
        );
      }),
    ],
    s,
  );
}
function fuelPump(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      tile(id, -33, 33, 65, 12, "iron", 7),
      surface(id, "M-22-36l8-6h28l9 6v70h-45Z", "steel", 1.2),
      block(-14, -28, 28, 18, paint(id, "soot"), dark, 2),
      duct("M24-16h8v35h-10", heat),
      stroke("M-17 13h31m-33 13h36", "#a4b49a", 1.38),
    ],
    s,
  );
}
export const energyIllustrations = {
  detailFrenchGridFlows: {
    foot: [
      "Plusieurs sites alimentent le réseau",
      "Les usages prélèvent au même moment",
      "L’échange se fait dans les deux sens",
    ],
    draw: (s, id) => [
      station(id, 73, 113, 0.71, 0),
      station(id, 140, 120, 0.54, 1),
      transformerLine(id, 194, 104, 0.9),
      station(id, 281, 115, 0.67, 2),
      stroke("M75 78q55 35 116 12 49 12 101-13", "#849e85", 2.05),
      s === 0
        ? [stream(95, 106, 169, 105, forest), label(92, 63, "Production", cold)]
        : s === 1
          ? [stream(215, 114, 261, 114, forest), label(270, 66, "Usages", cold)]
          : [
              stroke("M239 66v98", "#a88e5c", 1.35, "5 3"),
              stream(213, 101, 267, 101, forest),
              stream(275, 134, 215, 134, heat),
              label(267, 57, "Frontière", cold),
            ],
    ],
  },
  detailCoalSteam: {
    foot: [
      "Le charbon fournit de la chaleur",
      "La vapeur entraîne la turbine",
      "La rotation entraîne le générateur",
    ],
    draw: (s, id) => generator(id, s, true),
  },
  detailFossilInputs: {
    foot: [
      "Le pétrole fournit des carburants",
      "Le gaz peut fournir de la chaleur",
      "Certaines molécules servent de matières",
    ],
    draw: (s, id) => [
      tank(id, 67, 78, 78, 77, s === 1 ? "steel" : "copper", 0.64),
      stream(147, 110, 189, 110, forest),
      s === 0
        ? [automobile(id, 188, 100, 0.56, false, true, "copper"), label(247, 74, "Transport", cold)]
        : s === 1
          ? [fuelPump(id, 252, 112, 0.99), label(252, 67, "Chaleur", heat)]
          : [exchanger(id, 251, 108, 0.87), label(252, 58, "Industrie", cold)],
    ],
  },
  fission: {
    foot: [
      "Un neutron peut déclencher la fission",
      "Des fragments et des neutrons ressortent",
      "Deux circuits échangent de la chaleur",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            nucleus(id, 218, 110, 1.44, 17),
            oval(84, 110, 8.5, 8.5, paint(id, "glass"), cold),
            stream(109, 110, 162, 110, forest),
            label(91, 77, "Neutron", cold),
          ]
        : s === 1
          ? [
              nucleus(id, 124, 105, 1.26, 10),
              nucleus(id, 237, 108, 1.09, 7),
              ...[166, 194, 275].map((a, i) =>
                oval(a, 78 + i * 20, 5.4, 5.4, paint(id, "glass"), dark),
              ),
              label(182, 63, "Fragments", heat),
              stream(147, 137, 106, 148, heat),
              stream(240, 137, 281, 147, forest),
            ]
          : [
              tank(id, 63, 78, 71, 71, "steel"),
              exchanger(id, 178, 106, 0.66, "copper"),
              rotor(id, 266, 111, 32),
              duct("M99 78V64h63v23", heat),
              duct("M98 152v10h64v-31", heat),
              duct("M196 90h42l10 12", cold),
              duct("M245 132h-46", cold),
              label(95, 61, "Primaire", heat),
              label(259, 66, "Vapeur", cold),
            ]),
    ],
  },
  nuclearwaste: {
    foot: [
      "Activité et durée de vie sont distinctes",
      "L’effectif moyen se divise par deux",
      "Plusieurs barrières freinent la dispersion",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            tank(id, 137, 77, 82, 79, "steel", 0.51),
            label(72, 117, "Activité", heat),
            label(264, 117, "Durée", cold),
          ]
        : s === 1
          ? [
              panel(id, 57, 62, 245, 99, "cream"),
              stroke("M78 75v72h206", "#839577", 1.5),
              stroke("M85 80q20 1 51 32 35 27 136 31", "#ad8055", 2.55),
              ...[95, 144, 195, 251].map((a, i) =>
                oval(a, [84, 116, 135, 141][i]!, 4.5, 4.5, paint(id, "copper"), dark),
              ),
              label(246, 83, "Demi-vies", cold),
            ]
          : [
              surface(id, "M48 70l48-17h166l51 21v72l-55 16H48Z", "copper", 1.16),
              stroke("M55 83l43-18h165l40 21m-247 48h249", "#d7b486", 1.44),
              tank(id, 143, 82, 70, 70, "steel", 0.69),
              link(258, 69, "Roche", "M250 74l20 19", forest),
              label(100, 148, "Conteneur", cold),
            ]),
    ],
  },
  detailReactorFleet: {
    foot: [
      "Le réacteur libère de la chaleur",
      "La vapeur transfère de l’énergie",
      "Le générateur produit de l’électricité",
    ],
    draw: (s, id) => generator(id, s),
  },
  fusion: {
    foot: [
      "Deux noyaux d’hydrogène différents",
      "La réaction produit hélium et neutron",
      "Le champ confine le plasma chargé",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            nucleus(id, 106, 102, 1.88, 2),
            nucleus(id, 247, 102, 1.91, 3),
            label(103, 146, "Deutérium", cold),
            label(247, 146, "Tritium", heat),
          ]
        : s === 1
          ? [
              nucleus(id, 130, 110, 1.56, 4),
              stream(189, 111, 246, 111, forest),
              oval(260, 111, 9, 9, paint(id, "glass"), cold),
              label(125, 69, "Hélium", heat),
              label(261, 69, "Neutron", cold),
            ]
          : [
              oval(177, 112, 107, 47, paint(id, "iron"), dark),
              oval(177, 112, 73, 31, paint(id, "ember"), heat),
              oval(177, 112, 45, 15, paint(id, "glass"), dark),
              ...[96, 134, 174, 218, 257].map((a, i) =>
                stroke(`M${a} 74q${i < 2 ? -13 : 13} 32 0 69`, "#a7b99d", 1.78),
              ),
              label(178, 63, "Tokamak", cold),
            ],
    ],
  },
  backgroundrad: {
    foot: [
      "Des rayons viennent de l’espace",
      "Certaines roches libèrent du radon",
      "Le corps contient des radionucléides",
    ],
    draw: (s, id) => [
      fillPath("M46 135q127-49 269-3v32H46Z", "#aa9771", "#7c8263", 1.18),
      s === 0
        ? [
            ...[96, 152, 215, 268].map((a, i) => stream(a, 58, a - 11, 106 - (i % 2) * 8, cold)),
            label(183, 60, "Rayons", cold),
          ]
        : s === 1
          ? [
              ...[112, 178, 229].map((a, i) => stream(a, 135, a + 6, 98 - (i % 2) * 11, heat)),
              label(262, 70, "Radon", heat),
            ]
          : [
              surface(id, "M145 159v-20q12-26 23-26h27q14 2 22 24v22Z", "steel", 1.18),
              oval(179, 99, 16, 19, paint(id, "cream"), dark),
              ...[167, 178, 189, 197].map((a, i) =>
                oval(a, 132 + (i % 2) * 9, 3, 3, paint(id, "copper"), dark),
              ),
              label(250, 65, "Potassium 40", cold),
            ],
    ],
  },
  energyServices: {
    foot: [
      "Le rayonnement varie dans le temps",
      "Le panneau produit de l’électricité",
      "Une réserve décale certains usages",
    ],
    draw: (s, id) => [
      oval(85, 70, 14, 14, paint(id, "copper"), heat),
      surface(id, "M63 129l49-38h100l-35 55H63Z", "iron", 1.23),
      stroke(
        "M75 127h113m-92-15h104m-77-19-28 45m44-45-24 45m47-45-25 45m49-45-26 45",
        "#a1b39c",
        1.32,
      ),
      s === 0
        ? [stream(92, 89, 125, 118, heat), label(230, 67, "Rayonnement", cold)]
        : s === 1
          ? [duct("M176 143h82v-32", cold), label(265, 82, "Courant", cold)]
          : [
              tank(id, 242, 84, 56, 63, "steel"),
              stream(201, 120, 239, 120, forest),
              label(267, 68, "Réserve", cold),
            ],
    ],
  },
  detailHydrogenDensity: {
    foot: ["H₂ contient deux atomes d’hydrogène", "La densité varie selon l’état"],
    draw: (s, id) => [
      ...(s === 0
        ? [
            stroke("M133 109h93", "#819377", 7),
            oval(130, 109, 31, 30, paint(id, "glass"), dark),
            oval(230, 109, 31, 30, paint(id, "glass"), dark),
            label(129, 116, "H"),
            label(231, 116, "H"),
          ]
        : [
            tank(id, 71, 82, 71, 72, "glass", 0.48),
            tank(id, 222, 82, 71, 72, "steel", 0.75),
            ...[0, 1, 2, 3, 4, 5].map((i) =>
              oval(84 + ((i * 17) % 44), 107 + ((i * 11) % 33), 2.1, 2.1, "#d2ca93"),
            ),
            ...Array.from({ length: 12 }, (_, i) =>
              oval(231 + (i % 4) * 13, 118 + Math.floor(i / 4) * 7, 2, 2, "#d1cf9c"),
            ),
            label(106, 65, "Gaz", cold),
            label(256, 65, "Liquide", cold),
          ]),
    ],
  },
  gridcascade: {
    foot: [
      "Deux liaisons desservent les usagers",
      "Une liaison reportera une partie du flux",
      "Délester peut préserver une partie",
    ],
    draw: (s, id) => [
      station(id, 66, 119, 0.63, 0),
      transformerLine(id, 176, 101, 0.74),
      station(id, 282, 120, 0.7, 2),
      duct("M100 104h42l35-35 35 35h36", forest, s === 0),
      duct("M102 121h46l31 25 41-25h34", s === 1 ? heat : forest),
      s === 0
        ? label(176, 59, "Deux liaisons", cold)
        : s === 1
          ? [stroke("M159 75l19 17m-18 0 20-18", heat, 2.65), label(222, 65, "Report", heat)]
          : [stroke("M267 115l15 14m-15 0 16-14", heat, 2.51), label(250, 64, "Délestage", cold)],
    ],
  },
} satisfies Record<string, Study>;
