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
  label,
  link,
  moved,
  oval,
  paint,
  panel,
  stream,
  stroke,
  surface,
  tank,
  tile,
} from "./art";
import { produce, soilSlice, sprig } from "./foodOrigins";
import { plateFood } from "./nutritionStudies";

function insect(id: string, x: number, y: number, s: number, spotted: boolean) {
  return moved(
    x,
    y,
    [
      ...[-13, 0, 13].map((a) => stroke(`M${a} -6l-7-11-9-4m16 27-7 11-9 4`, "#59654c", 1.9)),
      oval(-21, 0, 9, 10, paint(id, "soot"), dark),
      oval(2, 0, 24, 18, paint(id, spotted ? "ember" : "glass"), "#645d4a"),
      stroke("M-15 0h40m-48-7-9-8m9 22-9 8", "#7a6b4d", 1.45),
      ...(spotted
        ? [
            [-7, -8],
            [5, 7],
            [13, -6],
            [-4, 8],
          ].map(([a, b]) => oval(a!, b!, 3.5, 3.6, "#5c5d4b"))
        : []),
    ],
    s,
  );
}
function shoot(id: string, x: number, y: number, s: number, kind: number) {
  return kind === 0
    ? sprig(id, x, y, s)
    : moved(
        x,
        y,
        [
          stroke("M0 8q-3-32 2-62", forest, 2.8),
          ...(kind === 1
            ? [-2, -12, -22, -32, -42].map((a, i) =>
                oval(i % 2 ? 5 : -4, a - 4, 5, 9, paint(id, "copper"), "#887757"),
              )
            : [
                fillPath(
                  "M2-41q20-22 31-10-4 12-30 14m-4 16q-23-27-39-10 7 10 38 16",
                  "#86986a",
                  "#5e7654",
                  1,
                ),
                oval(4, -19, 10, 8, paint(id, "ember"), heat),
              ]),
        ],
        s,
      );
}
function corn(id: string, x: number, y: number, s: number, small: boolean) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 39, 43),
      fillPath(
        "M-15 47q-27-35-16-61 12 16 26 25 18-27 36-23 3 32-18 58Z",
        "#87955e",
        "#5c7652",
        1.06,
      ),
      surface(
        id,
        small
          ? "M-13 23q-2-49 13-52 17 9 15 52l-9 9H-4Z"
          : "M-26 18q-9-50 9-59 22-18 38 4 18 32-1 61-12 13-36 4Z",
        "copper",
        1.27,
      ),
      ...Array.from({ length: small ? 6 : 30 }, (_, i) => {
        const n = small ? 2 : 5,
          a = small ? -6 : -17;
        return oval(
          a + (i % n) * (small ? 9 : 8),
          -22 + Math.floor(i / n) * (small ? 15 : 9),
          small ? 4.1 : 4.5,
          5.1,
          paint(id, i % 3 ? "cream" : "copper"),
          "#a98759",
        );
      }),
      stroke("M-21 34l-12-31m56 27 9-31", "#c6bf99", 1.2),
    ],
    s,
  );
}
function samples(id: string, s: number) {
  return [
    panel(id, 44, 54, 268, 106, "cream"),
    ...[87, 176, 260].map((a, i) =>
      moved(a, 110, [
        block(-31, -33, 60, 57, paint(id, "glass"), dark, 3),
        ...Array.from({ length: 9 }, (_, j) =>
          oval(
            -23 + ((j * 13) % 46),
            -23 + ((j * 17) % 34),
            4 - i * 1.1,
            3.1 - i * 0.75,
            paint(id, j % 2 ? "copper" : "steel"),
            "#8a8e69",
          ),
        ),
        s > 0 && stroke(`M-27 ${s === 1 ? -3 : 16 - i * 8}h51`, "#d1c398", 2.1),
      ]),
    ),
    label(87, 158, "Sable", heat),
    label(177, 158, "Limon", cold),
    label(263, 158, "Argile", forest),
  ];
}
export const landAndCrops = {
  detailFarmBalances: {
    foot: [
      "Racines et couvert modifient le sol",
      "Pente et couvert modifient l’écoulement",
      "Une bordure complète le champ",
    ],
    draw: (s, id) => [
      soilSlice(id, 177, 129, 0.97, true),
      ...Array.from({ length: 4 }, (_, i) =>
        sprig(id, 81 + i * 55, 106 + i * 3, s === 2 && i === 3 ? 0.86 : 0.48, false, s === 0),
      ),
      s === 0
        ? label(264, 61, "Couvert", forest)
        : s === 1
          ? [
              stream(106, 75, 184, 119, cold),
              stroke("M127 118l48-33", "#78985f", 5),
              label(259, 64, "Ruissellement", cold),
            ]
          : [
              stroke("M231 109l54-31", "#6d8d60", 5),
              link(262, 57, "Bordure", "M264 63l-9 26", forest),
            ],
    ],
  },
  mulchsoil: {
    foot: [
      "La surface est directement exposée",
      "La paille recouvre le sol",
      "Le paillis freine la perte d’eau",
    ],
    draw: (s, id) => [
      soilSlice(id, 178, 127, 0.94),
      sprig(id, 177, 112, 0.94, false, true),
      s > 0 &&
        Array.from({ length: 26 }, (_, i) => {
          const x = 64 + ((i * 31) % 218),
            y = 109 + ((i * 11) % 17);
          return stroke(`M${x} ${y}l13-6`, "#c2a065", 1.6);
        }),
      s === 0
        ? [stream(116, 76, 115, 103, cold), label(247, 67, "Sol nu", heat)]
        : s === 1
          ? label(255, 66, "Paille", heat)
          : [
              stream(105, 76, 105, 98, cold),
              stroke("M109 104l-16 7m16-7 15 5", "#d7dfb2", 1.3),
              label(240, 67, "Évaporation", cold),
            ],
    ],
  },
  detailAnimalTraction: {
    foot: [
      "L’animal transmet un effort à l’outil",
      "La matière organique peut revenir au sol",
      "L’élevage peut fournir des aliments",
    ],
    draw: (s, id) => [
      soilSlice(id, 176, 131, 0.93),
      surface(
        id,
        "M66 95q29-28 67-21l21-6 21 18-5 13-18-3-9 30h-9l-2-25-37 3-8 24h-11l2-26Z",
        "copper",
        1.22,
      ),
      stroke("M75 94l-16 16m93-41q5-11 15-12m-1 20 12-7", "#b69164", 1.5),
      oval(166, 85, 2.3, 2.3, dark),
      s === 0
        ? [
            stroke("M127 91l96 27 26-9 12 12-14 15h-45", "#83694c", 3),
            label(251, 72, "Traction", heat),
          ]
        : s === 1
          ? [
              ...[203, 221, 239].map((x) => oval(x, 127, 7, 3.8, paint(id, "copper"), heat)),
              label(247, 70, "Apport organique", forest),
            ]
          : [tank(id, 240, 80, 49, 51, "steel", 0.73), label(262, 68, "Aliments", cold)],
    ],
  },
  dripwater: {
    foot: [
      "Un tube suit la rangée",
      "Des goutteurs libèrent de l’eau",
      "L’eau peut se répartir dans le sol",
    ],
    draw: (s, id) => [
      soilSlice(id, 177, 126, 0.95),
      ...[99, 167, 238].map((x) => sprig(id, x, 111, 0.73, false, s === 2)),
      duct("M57 112l223 0", cold),
      ...[95, 166, 238].map((x) => oval(x, 112, 4, 3.9, paint(id, "copper"), dark)),
      s === 0
        ? label(255, 64, "Tube", cold)
        : s === 1
          ? [
              ...[95, 166, 238].map((x) => stream(x, 113, x, 136, cold)),
              label(254, 63, "Goutteurs", cold),
            ]
          : [
              ...[95, 166, 238].map((x) => oval(x, 143, 20, 10, "#87a49288", "#80998a")),
              label(251, 66, "Zone humide", cold),
            ],
    ],
  },
  rootnodules: {
    foot: [
      "Des bactéries vivent dans des nodules",
      "L’azote devient utilisable par la plante",
      "La plante fournit aussi du carbone",
    ],
    draw: (s, id) => [
      soilSlice(id, 180, 122, 0.94),
      sprig(id, 173, 110, 1.02, false, true),
      ...[
        [162, 125],
        [186, 130],
        [172, 140],
      ].map(([x, y]) => oval(x!, y!, 4.8, 4.6, paint(id, "copper"), dark)),
      s === 0
        ? link(262, 71, "Nodule", "M247 77l-76 50", heat)
        : s === 1
          ? [stream(236, 136, 203, 137, forest), label(264, 108, "Azote", cold)]
          : [stream(184, 83, 185, 117, heat), label(254, 77, "Carbone", heat)],
    ],
  },
  biocontrol: {
    foot: [
      "Les pucerons utilisent la plante",
      "La coccinelle peut en consommer",
      "Divers habitats abritent des auxiliaires",
    ],
    draw: (s, id) => [
      fillPath("M55 136q99-112 245-51-57 90-223 71Z", "#a3ae77", "#6d895e", 1.21),
      stroke("M68 140q86-38 208-53m-165 42 11-32m35 16 38-29m35 12 34 19", "#d3d7a7", 2),
      ...[103, 143, 179]
        .slice(0, s === 1 ? 2 : 3)
        .map((a, i) => insect(id, a, 117 - i * 7, 0.29, false)),
      s === 0
        ? label(239, 66, "Pucerons", cold)
        : s === 1
          ? [insect(id, 235, 111, 1, true), label(240, 67, "Coccinelle", heat)]
          : [
              insect(id, 253, 126, 0.65, true),
              sprig(id, 80, 112, 0.62),
              label(220, 64, "Habitat", forest),
            ],
    ],
  },
  croprotation: {
    foot: [
      "Une légumineuse occupe la parcelle",
      "Une céréale succède sur le même sol",
      "Une autre famille arrive ensuite",
    ],
    draw: (s, id) => [
      soilSlice(id, 177, 126, 0.94, true),
      ...[80, 137, 191, 248].map((x, i) => shoot(id, x, 116 - (i % 2) * 6, 0.8, s)),
      label(220, 60, ["Légumineuse", "Céréale", "Autre culture"][s]!, cold),
    ],
  },
  maizeSelection: {
    foot: [
      "La téosinte porte peu de grains",
      "Les caractères sont transmis sur la durée",
      "L’épi de maïs porte plusieurs rangées",
    ],
    draw: (s, id) => [
      corn(id, s === 2 ? 171 : 119, 107, 1.03, s !== 2),
      s === 0
        ? link(249, 71, "Téosinte", "M221 75l-84 18", cold)
        : s === 1
          ? [
              stream(150, 112, 208, 111, forest),
              corn(id, 252, 110, 0.82, false),
              label(241, 56, "Générations", forest),
            ]
          : link(265, 69, "Rangées", "M241 74l-50 21", heat),
    ],
  },
  graftunion: {
    foot: [
      "Racines et partie haute ont deux origines",
      "Les cambiums se rencontrent",
      "Les tissus peuvent se reconnecter",
    ],
    draw: (s, id) => [
      surface(id, "M153 133l12-39h20v53h-14l-8 18h-11l6-23-26 20h-10Z", "copper", 1.21),
      surface(id, s === 0 ? "M207 50h22l-17 47-24-9Z" : "M167 49h26l-8 55-22-8Z", "glass", 1.08),
      stroke(s === 0 ? "M208 53l-14 39" : "M172 53l-5 63 2 38", "#d4d5a5", 2.48),
      s === 0
        ? [label(236, 62, "Greffon", cold), label(251, 146, "Porte-greffe", heat)]
        : s === 1
          ? link(258, 101, "Cambium", "M220 105l-43-10", forest)
          : [stroke("M172 79l1 48", "#a5b18b", 4.2), label(253, 109, "Continuité", forest)],
    ],
  },
  editionNourishmentVariety: {
    foot: [
      "Les féculents apportent de l’amidon",
      "Des légumineuses riches en protéines",
      "Varier les familles diversifie les apports",
    ],
    draw: (s, id) => [
      s < 2
        ? [
            produce(id, 113, 119, 1.15, s === 0 ? "grain" : "greens"),
            ...[179, 211, 244, 277].map((x, i) =>
              oval(x, 109 + (i % 2) * 16, 12, 8, paint(id, i % 2 ? "cream" : "copper"), "#8a7653"),
            ),
            label(227, 73, s === 0 ? "Amidon" : "Protéines", cold),
          ]
        : [
            plateFood(id, 174, 110, 1.29, 3),
            produce(id, 267, 119, 0.78, "carrot"),
            label(188, 166, "Variété", forest),
          ],
    ],
  },
  seedvault: {
    foot: [
      "Les variétés sont conservées par lots",
      "Le Svalbard stocke des duplicatas",
      "Le déposant peut récupérer ses lots",
    ],
    draw: (s, id) => [
      tile(id, 51, 146, 251, 20, "iron", 12),
      ...[76, 115, 154].map((a, i) => [
        surface(id, `M${a} 94h29l4 39H${a - 4}Z`, i % 2 ? "steel" : "copper", 1),
        stroke(`M${a + 3} 101h22m-20 11h18`, "#e0cda5", 1.2),
      ]),
      s === 0
        ? label(239, 79, "Lots", cold)
        : [
            fillPath("M188 141l26-63 49-23 41 59-17 31Z", "#9eab9d", "#638177", 1.07),
            surface(id, "M225 107l26-25h24l9 59h-59Z", "iron", 1.12),
            s === 1
              ? [stream(165, 115, 211, 115, forest), label(259, 66, "Svalbard", cold)]
              : [stream(211, 115, 164, 115, heat), label(261, 67, "Retour", cold)],
          ],
    ],
  },
  rootmicrobes: {
    foot: [
      "La racine libère des composés carbonés",
      "Les filaments étendent l’exploration",
      "Deux partenaires peuvent échanger",
    ],
    draw: (s, id) => [
      soilSlice(id, 180, 123, 1),
      sprig(id, 170, 107, 1, false, true),
      ...(s === 0
        ? [
            ...[144, 162, 185, 206].map((x, i) =>
              oval(x, 129 + (i % 2) * 13, 3.8, 3.8, paint(id, "copper"), dark),
            ),
            label(267, 64, "Carbone", forest),
          ]
        : [
            stroke("M176 139l28 7 19-9 21 11 25-9m-64 7 13 9m8-18 8-15m12 27 8 10", "#d0bd97", 2),
            s === 1
              ? label(256, 61, "Filaments", cold)
              : [
                  stream(184, 127, 228, 127, heat),
                  stream(229, 150, 195, 149, cold),
                  label(250, 65, "Échanges", forest),
                ],
          ]),
    ],
  },
  soilTexture: {
    foot: [
      "Sable, limon et argile ont des tailles",
      "Des particules restent en suspension",
      "Les plus grosses se déposent plus vite",
    ],
    draw: (s, id) => samples(id, s),
  },
  soilEcosystem: {
    foot: [
      "Les débris apportent de la matière",
      "Les organismes transforment les débris",
      "La faune déplace des fragments",
    ],
    draw: (s, id) => [
      soilSlice(id, 178, 123, 1),
      fillPath("M74 100q53-47 94-15-34 37-82 23Z", "#ae905d", "#8a744f", 1.14),
      stroke("M83 102l70-14m-43 11-9-13m19 10 21 5", "#cfb17c", 1.2),
      s === 0
        ? label(263, 67, "Litière", heat)
        : s === 1
          ? [
              stroke("M113 137q45-16 97 2m-64-7 19 18m-5-18 21-10", "#d9c8a0", 1.8),
              label(257, 66, "Décomposition", cold),
            ]
          : [
              stroke("M120 147q22-23 51-14t55 4", "#916e59", 6),
              stroke("M120 144q22-23 51-14t55 4", "#d0a47d", 2.2),
              label(265, 67, "Galerie", cold),
            ],
    ],
  },
} satisfies Record<string, Study>;
