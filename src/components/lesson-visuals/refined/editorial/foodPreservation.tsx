import {
  type Study,
  type TransportTone,
  block,
  cold,
  duct,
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
import { produce } from "./foodOrigins";
import { microbe } from "./nutritionStudies";
import { screen } from "./mediaWorkshop";

function droplet(x: number, y: number, s: number, color = "#8cb2a7") {
  return moved(
    x,
    y,
    [
      fillPath("M0-12q-9 12-9 16 0 9 9 9t9-9q0-4-9-16Z", color, "#557c78", 0.93),
      stroke("M-3-1q-4 4-3 8", "#d5d7ae", 1),
    ],
    s,
  );
}
function jar(
  id: string,
  x: number,
  y: number,
  s: number,
  kind: TransportTone,
  open = false,
  solids = 0,
) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 50, 59),
      surface(id, "M-47-27l9-11h76l10 10v67q-2 10-12 13h-70q-12-2-13-13Z", "glass", 1.2),
      surface(id, "M-40-11q41-9 81 0v48q-4 8-15 8h-54q-10 0-12-8Z", kind, 0.93),
      oval(0, -10, 39, 7, paint(id, kind), "#73846d"),
      ...Array.from({ length: solids }, (_, i) => {
        const a = -28 + ((i * 19) % 56),
          b = 7 + (i % 3) * 11;
        return surface(id, `M${a} ${b}l14-5 5 8-12 10Z`, i % 2 ? "cream" : "copper", 0.7);
      }),
      stroke("M-41-25v58m74-60v62m-60 8h56", "#d0d7ab", 1.33),
      surface(
        id,
        open ? "M-38-37l58-17 27 4-9 8-71 13Z" : "M-42-40q42-12 84 0v13q-43 7-84 0Z",
        "steel",
        1.08,
      ),
      !open && stroke("M-39-33h80", "#d5ceab", 1.12, "3 2"),
    ],
    s,
  );
}
function cuttingBoard(id: string, x: number, y: number, s: number, tone: TransportTone) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 21, 69),
      surface(id, "M-65 5l19-36H58l11 14-16 42H-58Z", tone, 1.1),
      stroke("M-60 7h118m-107 10h98m-91-38h90m-100 18h99", "#dac29a", 1.15),
      oval(-48, -6, 5, 3, "#8b7c58"),
    ],
    s,
  );
}
function rawMeat(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      fillPath(
        "M-32 5q-4-13 7-22 8-12 24-7 5 8 18 7 13 0 20 11-7 17-35 22-22 0-34-11Z",
        "#c6967e",
        "#906c5d",
        1.1,
      ),
      stroke("M-18 7q13-5 28-4 11 1 22-10m-41-6q-10-2-13 9", "#dabb98", 1.82),
    ],
    s,
  );
}
function chamber(id: string, x: number, y: number, s: number, kind: "froid" | "air" | "chaleur") {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 50, 77),
      surface(id, "M-66-41l13-9H53l15 11v77l-11 13H-66Z", "iron", 1.2),
      surface(id, "M-57-35H53v71H-57Z", "glass", 0.95),
      stroke("M-51-29h96m-95 58h95", "#ced6ae", 1.27),
      tile(id, -51, -1, 96, 12, "iron", 7),
      ...[-30, -7, 17].map((a, i) => produce(id, a, -5, 0.31, i % 2 ? "apple" : "carrot")),
      kind === "froid"
        ? stroke("M21-27v18m-8-14 16 10m0-10-16 10", "#cae1b9", 2)
        : kind === "air"
          ? stroke("M-50 13h68m4 0 13-7m-79 16h59", "#d4d8af", 2, "4 3")
          : stroke("M12-25q-6 5 0 10m12-13q-6 5 0 10m10-9q-6 5 0 10", "#d4a96d", 2),
    ],
    s,
  );
}
function tissue(id: string, x: number, y: number, s: number, stage: number) {
  return moved(
    x,
    y,
    [
      fillPath("M-72-35h144v68H-72Z", "#c4aa79", "#8d7c5e", 1.17),
      ...Array.from({ length: 12 }, (_, i) => {
        const a = -52 + (i % 4) * 34,
          b = -23 + Math.floor(i / 4) * 22;
        return [
          surface(
            id,
            `M${a} ${b}l13-5 17 6-1 14-17 5-13-6Z`,
            stage === 1 ? "steel" : "cream",
            0.72,
          ),
          stage === 1 && stroke(`M${a + 1} ${b + 10}l25-11m-13-2 7 18`, "#8fa9a5", 1.32),
          stage === 2 && [
            stroke(`M${a + 8} ${b - 1}l5 4-3 9`, "#a57f5f", 1),
            droplet(a + 14, b + 8, 0.27),
          ],
        ];
      }),
    ],
    s,
  );
}
function comparisonTable(id: string, s: number) {
  return [
    cuttingBoard(id, 117, 123, 1, "copper"),
    ...(s === 2
      ? [cuttingBoard(id, 254, 124, 0.88, "steel"), produce(id, 252, 111, 0.66, "greens")]
      : [produce(id, s === 0 ? 261 : 211, s === 0 ? 109 : 130, 0.65, "greens")]),
    s !== 2 ? rawMeat(id, 101, 115, 0.84) : rawMeat(id, 100, 113, 0.84),
    ...(s < 2
      ? [
          ...[
            [89, 119],
            [111, 102],
            [129, 116],
          ].map(([x, y], i) => microbe(id, x!, y!, 0.28, "ember", 10 * i)),
          s === 1
            ? [stream(131, 123, 183, 128, heat), microbe(id, 211, 120, 0.28)]
            : link(99, 63, "Cru", "M98 68v30", heat),
        ]
      : [
          stroke("M183 66v94", "#81977a", 2, "5 3"),
          label(109, 74, "Cru", heat),
          label(257, 73, "Prêt à servir", forest),
        ]),
  ];
}
export const foodPreservation = {
  editionFoodHazards: {
    foot: [
      "Un organisme peut être en cause",
      "Une substance peut atteindre l’aliment",
      "Un fragment peut provoquer une blessure",
    ],
    draw: (s, id) => [
      cuttingBoard(id, 117, 129, 1, "copper"),
      produce(id, 120, 112, 0.92, "apple"),
      oval(249, 108, 49, 44, paint(id, "cream"), "#928164"),
      stroke("M283 140l25 23", "#a78d5b", 5),
      s === 0
        ? [
            microbe(id, 241, 104, 1.15, "ember", -23),
            microbe(id, 268, 120, 0.78, "steel", 17),
            label(248, 57, "Biologique", cold),
          ]
        : s === 1
          ? [droplet(254, 109, 1.55, "#bd9564"), label(249, 57, "Chimique", heat)]
          : [
              surface(id, "M224 121l31-37 18 13-9 27-27 8Z", "glass", 1.22),
              stroke("M233 116l23-24 8 5", "#dbe0be", 1.1),
              label(248, 57, "Fragment", cold),
            ],
    ],
  },
  editionKitchenSurfaces: {
    foot: [
      "Une surface peut transférer des microbes",
      "Séparer limite les contacts",
      "Nettoyer interrompt certains trajets",
    ],
    draw: (s, id) =>
      s < 2
        ? comparisonTable(id, s === 1 ? 2 : 1)
        : [
            cuttingBoard(id, 137, 122, 1.15, "steel"),
            block(110, 99, 57, 18, paint(id, "copper"), heat, 4),
            ...[188, 212, 236].map((a, i) => droplet(a, 94 + i * 13, 0.44)),
            stream(170, 111, 206, 111, cold),
            label(232, 66, "Nettoyage", cold),
          ],
  },
  editionPesticideResidue: {
    foot: [
      "Le contrôle part d’un échantillon",
      "Le laboratoire mesure un résidu",
      "La limite dépend de la substance",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            produce(id, 125, 106, 1.1, "apple"),
            jar(id, 255, 116, 0.76, "cream", false, 2),
            stream(161, 113, 212, 113, forest),
            label(252, 65, "Échantillon", cold),
          ]
        : [
            panel(id, 66, 69, 235, 85, "iron"),
            stroke("M78 130h44l9-15 11 14h28l12-31 11 32h91", "#c3d0ae", 2),
            s === 2 && stroke("M76 110h211", "#c99b69", 1.63, "5 3"),
            label(249, s === 1 ? 59 : 99, s === 1 ? "Résidu" : "Limite", cold),
          ]),
    ],
  },
  crossboard: {
    foot: [
      "Du cru à la planche",
      "De la planche à la salade",
      "Séparer les préparations coupe le trajet",
    ],
    draw: (s, id) => comparisonTable(id, s),
  },
  sealedPreserve: {
    foot: [
      "Le récipient isole son contenu",
      "Un procédé validé maîtrise des microbes",
      "La fermeture protège après traitement",
    ],
    draw: (s, id) => [
      jar(id, s === 1 ? 183 : 144, 108, 1.12, "copper", false, 6),
      s === 0
        ? link(262, 100, "Récipient", "M228 105l-34 9", cold)
        : s === 1
          ? [
              stroke(
                "M80 91q-13 12 0 28m-18-35q-18 17 0 44m211-37q13 12 0 28m18-35q18 17 0 44",
                "#a78251",
                2.1,
              ),
              label(178, 166, "Traitement", heat),
            ]
          : [
              link(262, 71, "Fermeture", "M222 75l-35-8", cold),
              microbe(id, 268, 113, 0.71),
              microbe(id, 248, 137, 0.55, "copper"),
              stroke("M211 97v47", "#809e88", 2.1, "4 3"),
            ],
    ],
  },
  honeywater: {
    foot: [
      "Les abeilles retirent une part de l’eau",
      "Les sucres limitent l’eau disponible",
      "Un pot ouvert peut reprendre de l’eau",
    ],
    draw: (s, id) => [
      jar(id, 232, 112, 0.97, "copper", s === 2),
      ...(s === 0
        ? [
            ...[
              [-23, 0],
              [-7, 14],
              [13, 3],
              [25, 21],
            ].map(([x, y]) => oval(108 + x!, 87 + y!, 10, 7, paint(id, "copper"), heat)),
            stream(142, 107, 182, 108, forest),
            label(101, 68, "Nectar", heat),
          ]
        : s === 1
          ? [
              ...[
                [89, 103],
                [114, 124],
                [144, 102],
              ].map(([x, y]) => oval(x!, y!, 8, 7, paint(id, "cream"), heat)),
              droplet(124, 82, 0.48),
              label(114, 157, "Sucres", heat),
            ]
          : [
              droplet(98, 85, 0.78),
              droplet(126, 103, 0.48),
              stream(139, 81, 186, 81, cold),
              label(112, 147, "Humidité", cold),
            ]),
    ],
  },
  barrierpack: {
    foot: [
      "L’emballage forme une barrière",
      "Le vide retire surtout de l’air",
      "Des microbes peuvent encore subsister",
    ],
    draw: (s, id) => [
      fillPath(
        s === 0
          ? "M67 69q112-14 226 0l9 84q-105 18-235-1Z"
          : "M68 79q52-17 92 9 39-21 82-17l50 8 7 71q-68 11-108-6-39 10-119 9Z",
        "#9bb9ad7f",
        "#668378",
        1.55,
      ),
      plateSlice(id, 181, 117),
      stroke("M74 82q121-14 212 0m-211 61q112 16 216-1", "#d4dbb4", 1.75),
      ...(s === 0
        ? [microbe(id, 314, 104, 0.45), label(165, 60, "Enveloppe", cold)]
        : s === 1
          ? [stream(77, 114, 43, 114, cold), label(237, 59, "Air retiré", cold)]
          : [microbe(id, 244, 104, 0.54), label(230, 60, "Microbes", heat)]),
    ],
  },
  cellarRoots: {
    foot: [
      "Le sous-sol atténue les écarts",
      "L’air influe sur l’humidité",
      "L’état des légumes peut évoluer",
    ],
    draw: (s, id) => [
      surface(id, "M48 73l30-17h192l46 20v86H48Z", "copper", 1.25),
      fillPath("M81 160v-45q5-31 30-34h122q27 7 30 35v44Z", "#718476", "#526f61", 1.19),
      ...[121, 166, 211].map((a, i) =>
        produce(id, a, 137, s === 2 && i === 1 ? 0.54 : 0.78, i === 2 ? "apple" : "carrot"),
      ),
      stroke("M89 150h166m-200-72h45m164 0h44", "#d5bd8f", 1.5),
      s === 0
        ? label(181, 72, "Volume enterré", cold)
        : s === 1
          ? [
              duct("M111 84V51h36m74 32V52h34", cold),
              stream(146, 54, 116, 54, cold),
              label(181, 109, "Air", cold),
            ]
          : [
              stroke("M162 107l-9 10m22-7 4 9", "#8d975c", 1.45),
              label(193, 72, "État des racines", heat),
            ],
    ],
  },
  freezefood: {
    foot: [
      "L’eau occupe les tissus du fruit",
      "La glace peut déformer les cellules",
      "Au dégel, du jus peut s’échapper",
    ],
    draw: (s, id) => [
      produce(id, 90, 114, 0.94, "apple"),
      tissue(id, 226, 108, 1, s),
      stroke("M122 111h43", "#a59d72", 1.43, "3 3"),
      label(228, 63, ["Cellules", "Cristaux", "Tissu au dégel"][s]!, cold),
      s === 2 && [droplet(214, 150, 0.49), droplet(237, 150, 0.32)],
    ],
  },
  dryingSmoking: {
    foot: [
      "L’eau disponible joue sur la croissance",
      "Le séchage retire une partie de l’eau",
      "La fumée dépose certains composés",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            plateSlice(id, 183, 114),
            ...[106, 174, 246].map((x, i) => droplet(x, 81 + (i % 2) * 9, 0.65)),
            label(181, 60, "Eau disponible", cold),
          ]
        : [
            chamber(id, 171, 110, 1.14, "air"),
            s === 1
              ? [stream(220, 64, 255, 55, cold), label(271, 92, "Air humide", cold)]
              : [
                  stroke("M82 132q-25-22 11-31 13 0 5-21m154 38q42-14 7-26", "#b6a995", 2.3, "5 3"),
                  label(277, 74, "Fumée", heat),
                ],
          ]),
    ],
  },
  editionPreservationModes: {
    foot: [
      "Le froid ralentit des transformations",
      "Le séchage réduit l’eau disponible",
      "Associer traitement et protection",
    ],
    draw: (s, id) => [
      s < 2
        ? [
            chamber(id, 155, 109, 1.12, s === 0 ? "froid" : "air"),
            s === 0
              ? label(269, 78, "Froid", cold)
              : link(274, 76, "Eau retirée", "M257 81l-39 23", cold),
          ]
        : [
            chamber(id, 116, 117, 0.77, "chaleur"),
            jar(id, 252, 113, 0.91, "copper", false, 5),
            stream(175, 112, 212, 112, heat),
            label(247, 61, "Contenant fermé", cold),
          ],
    ],
  },
  yogurtculture: {
    foot: [
      "Des ferments sont ajoutés au lait",
      "Une partie du lactose est transformée",
      "Les caséines forment un réseau",
    ],
    draw: (s, id) => [
      jar(id, 114, 111, 0.95, "cream", false),
      ...(s === 0
        ? [
            microbe(id, 227, 98, 1.05),
            microbe(id, 265, 115, 0.84, "steel", -20),
            label(249, 66, "Ferments", cold),
          ]
        : s === 1
          ? [
              stream(167, 109, 208, 109, heat),
              droplet(252, 111, 1.17, "#cba97a"),
              label(251, 70, "Acide lactique", heat),
            ]
          : [
              tissue(id, 236, 107, 0.87, 0),
              stroke("M188 122q31-36 79-26 19 5 24 23m-91-24q41 25 82 3", "#b88f66", 1.9),
              label(234, 62, "Réseau", cold),
            ]),
    ],
  },
  vinegarair: {
    foot: [
      "Le vin contient de l’éthanol",
      "Les bactéries utilisent de l’oxygène",
      "L’acide acétique s’accumule",
    ],
    draw: (s, id) => [
      jar(id, 103, 112, 0.95, s === 2 ? "ember" : "copper", s === 1),
      s === 0
        ? [droplet(245, 107, 1.21, "#bc936b"), label(247, 70, "Éthanol", heat)]
        : s === 1
          ? [
              stream(108, 62, 108, 83, cold),
              microbe(id, 229, 108, 1.12, "ember", -24),
              microbe(id, 267, 134, 0.84, "steel", 16),
              label(253, 66, "Oxygène", cold),
            ]
          : [
              stream(163, 113, 216, 113, forest),
              jar(id, 254, 112, 0.87, "copper"),
              label(253, 60, "Acide acétique", heat),
            ],
    ],
  },
  lactojar: {
    foot: [
      "Les légumes sont sous le liquide",
      "Les bactéries transforment des sucres",
      "L’acidification modifie le milieu",
    ],
    draw: (s, id) => [
      jar(id, 115, 109, 1.08, "glass", false, 10),
      s === 0
        ? link(249, 92, "Sous le liquide", "M211 97l-49 9", cold)
        : s === 1
          ? [
              microbe(id, 235, 110, 1.17, "ember", -11),
              microbe(id, 267, 133, 0.75, "copper", 20),
              label(252, 65, "Fermentation", heat),
            ]
          : [
              screen(id, 247, 113, 0.78),
              stream(267, 117, 233, 117, heat),
              label(247, 62, "pH plus bas", cold),
            ],
    ],
  },
} satisfies Record<string, Study>;

function plateSlice(id: string, x: number, y: number) {
  return moved(x, y, [
    surface(id, "M-64 0l31-24 60 2 38 26-19 23-96-1Z", "copper", 1.19),
    surface(id, "M-52 3l24-18 48 1 35 20-22 13-76-2Z", "cream", 0.99),
    stroke("M-35 7l18-8 28 1 27 9m-56 6 27-2", "#b89b6d", 1.35),
  ]);
}
