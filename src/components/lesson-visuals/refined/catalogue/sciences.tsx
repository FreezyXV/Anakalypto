import {
  automobile,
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
import { printedPage, screen } from "../editorial/mediaWorkshop";
import { produce, soilSlice } from "../editorial/foodOrigins";
import { insect } from "./nutrition";

function handset(id: string, x: number, y: number, scale: number, frame: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 58, 41),
      surface(id, "M-39-54l7-8h64l8 8v106l-8 8h-64l-7-8Z", "iron"),
      block(-34, -50, 68, 94, paint(id, "cream"), dark, 4),
      stroke("M-8-55H9m-21 105h24", "#ceccaa", 1.35),
      ...[0, 1, 2].map((i) => [
        block(-30, -44 + i * 28, 60, 20, paint(id, i === frame ? "glass" : "steel"), "#778577", 2),
        oval(-23, -34 + i * 28, 3.3, 3.1, paint(id, i === frame ? "copper" : "cream"), "#807759"),
        stroke(`M-15 ${-37 + i * 28}h36m-36 7h24`, i === frame ? "#54736b" : "#879582", 1.1),
      ]),
    ],
    scale,
  );
}

function chip(id: string, x: number, y: number, tone: TransportTone, s = 1) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 33, 52),
      ...Array.from({ length: 9 }, (_, i) =>
        stroke(`M${i * 8 - 32} -34v9m0 50v9`, "#bba371", 2.25),
      ),
      surface(id, "M-46-17l9-10h74l9 8v37l-9 8h-75l-8-8Z", "soot"),
      surface(id, "M-32-15h64v30h-64Z", tone),
      stroke("M-27-11h54m-53 22h52M-39-14v26m79-27v28", "#d0c6a1", 1.2),
    ],
    s,
  );
}

function seal(id: string, x: number, y: number, s = 1) {
  return moved(
    x,
    y,
    [
      oval(0, 0, 12, 12, paint(id, "copper"), heat),
      oval(0, 0, 9, 9, "none", "#e7cb95"),
      stroke("M-5 0l3 4 7-8", "#375b56", 2),
    ],
    s,
  );
}

function caseBox(id: string, x: number, y: number, tone: TransportTone, w = 88) {
  return moved(x, y, [
    grounding(id, 3, 39, w * 0.65),
    surface(id, `M-${w / 2} -21l14-14h${w - 15}l12 14v46l-13 11h-${w - 10}l-12-11Z`, tone),
    surface(id, `M-${w / 2} -19h${w}v47h-${w}Z`, tone),
    stroke(`M-${w / 2 - 4} -16h${w - 8}m-${w - 8} 37h${w - 8}`, "#d8c7a2", 1.15),
    oval(4, 3, 3, 3, paint(id, "glass"), dark),
  ]);
}

function encryptionSheet(id: string, x: number, y: number, encoded: boolean, s = 1) {
  return moved(
    x,
    y,
    [
      surface(id, "M-36-44h53l14 13v70l-6 5h-61Z", encoded ? "steel" : "cream"),
      stroke("M16-42v13h13", "#96895e", 1.15),
      ...Array.from({ length: 8 }, (_, i) =>
        encoded
          ? Array.from({ length: 11 }, (_, j) =>
              oval(
                -28 + j * 4.9,
                -17 + i * 6,
                1.1,
                1.1,
                (i + j * 3) % 4 < 2 ? "#6c8372" : "#c1c4a4",
                "#869280",
              ),
            )
          : stroke(`M-27 ${-18 + i * 6}h${33 + (i % 3) * 9}`, "#8e7656", 1.2),
      ),
    ],
    s,
  );
}

function keyShape(id: string, x: number, y: number, tone: TransportTone, s = 1) {
  return moved(
    x,
    y,
    [
      oval(-14, 0, 12, 12, paint(id, tone), dark),
      oval(-14, 0, 5, 5, "#eae1c8", "#766d56"),
      surface(id, "M-5-4h39v9h-8v6h-7V5h-8v5H5V5H-5Z", tone),
      stroke("M-5-2h35", "#d8cea6", 1.12),
    ],
    s,
  );
}

function envelope(
  id: string,
  x: number,
  y: number,
  closed: boolean,
  tone: TransportTone = "cream",
) {
  return moved(x, y, [
    grounding(id, 0, 44, 65),
    surface(id, "M-53-25h106v62H-53Z", tone),
    stroke("M-51 34-2 0 51 34", "#9d8a68", 1.4),
    closed
      ? [surface(id, "M-53-25h106L2 7Z", tone), seal(id, 0, 8)]
      : [surface(id, "M-53-24 0-52l53 28Z", tone), keyShape(id, -2, -16, "copper", 0.83)],
  ]);
}

function processVessel(id: string, x: number, y: number, tall: boolean) {
  const h = tall ? 80 : 63;
  return moved(x, y, [
    grounding(id, 0, h / 2 + 13, 50),
    stroke(`M-23 ${h / 2 - 4}v15m45-15v15`, "#677066", 4),
    surface(id, `M-34 -${h / 2}h68v${h}q-34 16-68 0Z`, "steel"),
    oval(0, -h / 2, 34, 9, paint(id, "iron"), dark),
    surface(id, `M-28 -${h / 2 - 8}h31v${h - 10}q-14 8-31 0Z`, tall ? "glass" : "ember"),
    ...Array.from({ length: tall ? 7 : 4 }, (_, i) =>
      stroke(`M-23 ${-h / 2 + 14 + i * 9}h46`, tall ? "#c2caaf" : "#c1976d", 1.4),
    ),
    stroke(`M6 -${h / 2 - 9}v${h - 10}m20-${h - 12}v${h - 15}`, "#e2d7ae", 1.6),
  ]);
}

function crop(id: string, x: number, y: number, tall: boolean, s = 1) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 38, 30),
      stroke(`M1 35q-2-39 4-${tall ? 68 : 55}`, "#697e54", 2.9),
      fillPath(
        "M0 20Q-21-3-32 0q3 19 32 22Zm1-5q18-29 33-24-11 22-33 26Z",
        "#8c9c6a",
        "#60714f",
        1,
      ),
      ...Array.from({ length: tall ? 7 : 5 }, (_, i) => [
        oval(0 - (i % 2) * 4, -49 + i * 4.6, 4.1, 6, paint(id, "cream"), gold),
        oval(8 + (i % 2) * 4, -49 + i * 4.6, 4.1, 6, paint(id, "copper"), gold),
      ]),
      stroke("M5-52 1-21", "#b39760", 1.35),
    ],
    s,
  );
}

function reel(id: string, x: number, y: number, width: number, mode: number) {
  return moved(x, y, [
    panel(id, 0, 0, width, 70, "cream"),
    ...[0, 1, 2].map((n) => [
      stroke(`M13 ${19 + n * 16}h${width - 27}`, "#c4b897", 1),
      ...Array.from({ length: Math.floor((width - 27) / 9) }, (_, i) => {
        const active = (i + n * n + mode) % 7 > 1 && !(mode === 3 && n === 2 && i > 3);
        return (
          active &&
          block(
            13 + i * 9,
            15 + n * 16,
            7,
            8,
            paint(id, n % 2 === 0 ? "glass" : "copper"),
            n % 2 === 0 ? cold : heat,
            1,
          )
        );
      }),
    ]),
  ]);
}

function flask(id: string, x: number, y: number, tone: TransportTone, bubbles = false) {
  return moved(x, y, [
    grounding(id, 0, 41, 53),
    surface(id, "M-12-39h24v26l26 33q11 17-4 19h-66q-18-4-9-18l29-34Z", "glass"),
    surface(id, "M-21 5q23-10 44 0l12 24q1 5-6 6h-56q-7-2-6-6Z", tone),
    stroke("M-9-31v17l-22 37m4 8H24", "#e7e0bc", 1.8),
    surface(id, "M-14-42h28v6h-28Z", "steel"),
    bubbles &&
      [
        [-11, 16],
        [4, 20],
        [11, 5],
        [-4, -6],
        [3, -20],
      ].map(([x, y], i) => oval(x!, y!, 3 + i * 0.4, 3 + i * 0.4, "none", "#eae1ba")),
  ]);
}

function dish(id: string, x: number, y: number, clear: boolean, s = 1) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 41, 64),
      oval(0, 7, 63, 35, paint(id, "steel"), dark),
      oval(0, -2, 63, 31, paint(id, "cream"), "#7e8b73"),
      oval(0, -2, 57, 25, paint(id, "glass"), "#9da88d"),
      clear && oval(-2, -2, 25, 17, "#e5d8a8", "#c1ae79"),
      ...Array.from({ length: 28 }, (_, i) => {
        const theta = i * 2.4,
          r = 9 + (i % 5) * 9;
        return (
          (!clear || r >= 34) &&
          oval(
            Math.cos(theta) * r,
            -2 + Math.sin(theta) * r * 0.47,
            1.4 + (i % 3) * 0.4,
            1.4,
            "#9a8259",
            "#857454",
          )
        );
      }),
      clear && [
        oval(-2, -2, 11, 7, "#87966e", "#536951"),
        stroke("M-10-1q10-3 17 2m-13-6q9-1 12 0", "#ced0a4", 1),
      ],
    ],
    s,
  );
}

function mammoth(id: string, x: number, y: number, s: number, tone: TransportTone = "copper") {
  return moved(
    x,
    y,
    [
      grounding(id, 2, 37, 77),
      surface(
        id,
        "M-65-2q-5-33 26-44 37-13 72 9 5-7 22-2 27 4 33 23l-2 23-10 19-12 4 3-14 7-22-9-4-17 12 3 32H34L24 5-19 14l-2 22h-14l-3-28-16-1-2 28h-14l7-40Z",
        tone,
      ),
      stroke(
        "M-57-8q28-23 62-14t38-1m-92 10 4 15m12-22 7 25m41-21 8 21m13-19 7 15",
        "#dbbd90",
        1.25,
      ),
      oval(72, -15, 3, 2.5, "#352c25", "#be9b68"),
      fillPath("M54 0q35 27 50-8-5 28-38 20Z", "#ece1be", "#927e5e", 1),
    ],
    s,
  );
}

function mugwort(id: string, x: number, y: number, scale: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 35, 46),
      stroke("M1 29Q4-14 0-49M0-19l-23-21m23 11 20-17", "#667651", 1.65),
      ...[
        [-25, -31, -34],
        [23, -20, 42],
        [-31, -3, -64],
        [28, 9, 67],
      ].map(([a, b, angle]) =>
        moved(
          a!,
          b!,
          <g transform={`rotate(${angle})`}>
            {fillPath(
              "M0 24-4 12-12 7l8 1-4-13 7 4L-3-16 0-27 4-16 4-4l7-5L7 2l8-1-7 11-4 1Z",
              "#8b9970",
              "#636f4d",
              0.85,
            )}
            {stroke("M0-19v34m0-18 6 1m-6 5-6-3", "#b7c39a", 0.82)}
          </g>,
        ),
      ),
      ...[
        [-22, -42],
        [-18, -37],
        [0, -48],
        [19, -47],
        [14, -43],
      ].map(([a, b]) => oval(a!, b!, 2.7, 2.7, "#a99b69", "#7b724c")),
    ],
    scale,
  );
}

function bloodForm(id: string, x: number, y: number, fetal: boolean, s = 1) {
  return moved(
    x,
    y,
    [
      surface(
        id,
        "M-30-18q32-25 58 0 18 18-1 36-28 22-57 0-17-18 0-36Z",
        fetal ? "ember" : "copper",
      ),
      oval(0, -1, 17, 9, paint(id, fetal ? "glass" : "ember"), heat),
      stroke("M-24-10q19-13 35-7m-18 32q17 6 30-7", "#e3b693", 1.7),
    ],
    s,
  );
}

function flameSection(id: string, hot: boolean) {
  return [
    surface(id, "M61 123l39-18 172 2 27 22-24 20H70Z", "copper"),
    ...Array.from({ length: 5 }, (_, i) =>
      oval(107 + i * 35, 128 - (i % 2) * 7, 14, 5, paint(id, hot ? "ember" : "soot"), heat),
    ),
    hot &&
      surface(
        id,
        "M151 117q-11-21 13-41 16-16 13-28 21 9 23 31 20-7 22-18 13 20-2 40l-10 20Z",
        "ember",
      ),
    !hot && stroke("M142 101q-11-13 3-23t4-24m50 46q-7-15 5-20t6-17", "#a7a998", 2, "4 4"),
  ];
}

export const sciencePlates = {
  vehicleSecurityZones: {
    foot: [
      "Plusieurs fonctions dans un véhicule",
      "Une passerelle contrôle les échanges",
      "La mise à jour peut être vérifiée",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            automobile(id, 73, 70, 1.0, false, true, "steel"),
            chip(id, 137, 125, "glass", 0.39),
            chip(id, 220, 125, "copper", 0.39),
            label(105, 61, "Services", cold),
            label(252, 61, "Fonctions critiques", heat),
            s === 1 && [
              stroke("M154 124h46", "#486f78", 2.25),
              block(173, 116, 14, 18, paint(id, "soot"), dark),
              link(177, 173, "Passerelle", "M177 162v-24", dark),
            ],
          ]
        : [
            caseBox(id, 101, 111, "copper"),
            seal(id, 105, 103),
            stream(159, 110, 204, 110),
            chip(id, 251, 112, "glass", 0.88),
            label(100, 165, "Paquet signé", heat),
            label(252, 166, "Vérification", cold),
          ],
  },
  newsFeedDiscovery: {
    foot: [
      "Une nouvelle peut apparaître dans le fil",
      "Une personne peut relayer une nouvelle",
      "Retrouver le contexte de publication",
    ],
    draw: (s, id) =>
      s === 0
        ? [handset(id, 170, 114, 0.84, 1), link(258, 83, "Nouvelle", "M228 87l-29 7", cold)]
        : s === 1
          ? [
              handset(id, 100, 102, 0.82, 2),
              printedPage(id, 247, 107, 0.92, "news", 4),
              stream(135, 114, 195, 114),
              label(100, 172, "Relais", cold),
              label(248, 169, "Source citée", forest),
            ]
          : [
              printedPage(id, 107, 106, 0.94, "news", 5),
              handset(id, 257, 103, 0.8, 1),
              stream(230, 112, 169, 112, forest),
              label(106, 168, "Original", forest),
              label(257, 168, "Extrait", cold),
            ],
  },
  chemicalPlantFlow: {
    foot: [
      "Transformer dans un équipement",
      "Une séparation crée plusieurs flux",
      "Une matière peut revenir dans le cycle",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            flask(id, 91, 108, "copper"),
            processVessel(id, 238, 112, false),
            stream(141, 110, 194, 110, heat),
            label(91, 166, "Matière", heat),
            label(241, 60, "Réacteur", cold),
          ]
        : s === 1
          ? [
              processVessel(id, 173, 108, true),
              stream(62, 109, 131, 109, cold),
              stream(211, 87, 274, 87, forest),
              stream(211, 128, 274, 128, heat),
              label(273, 75, "Sortie A", forest),
              label(273, 153, "Sortie B", heat),
            ]
          : [
              processVessel(id, 106, 110, false),
              processVessel(id, 239, 106, true),
              stream(146, 111, 195, 111),
              stroke("M239 153v11H106v-20", forest, 2.7),
              stream(106, 163, 106, 148, forest),
              label(176, 68, "Boucle de retour", forest),
            ],
  },
  encryptionViews: {
    foot: [
      "Le message clair peut être lu",
      "Le message chiffré protège le contenu",
      "Le destinataire retrouve le texte",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            encryptionSheet(id, 170, 111, false, 1.12),
            link(260, 98, "Texte clair", "M230 102l-22-2", cold),
          ]
        : s === 1
          ? [
              encryptionSheet(id, 109, 111, false, 0.87),
              encryptionSheet(id, 251, 111, true, 0.91),
              stream(146, 111, 200, 111, cold),
              label(108, 166, "Clair", forest),
              label(252, 169, "Chiffré", heat),
            ]
          : [
              encryptionSheet(id, 99, 111, true, 0.86),
              keyShape(id, 172, 107, "copper", 0.77),
              encryptionSheet(id, 265, 111, false, 0.84),
              label(171, 153, "Clé", heat),
              label(263, 168, "Message retrouvé", forest),
            ],
  },
  rsaEnvelope: {
    foot: [
      "Vérifier l’identité associée à la clé",
      "L’enveloppe protège la clé de session",
      "La clé de session protège les données",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            keyShape(id, 108, 110, "steel", 1.05),
            printedPage(id, 248, 106, 0.88, "form", 4),
            seal(id, 251, 125, 0.86),
            label(109, 162, "Clé publique", cold),
            label(247, 162, "Identité", forest),
          ]
        : s === 1
          ? [
              envelope(id, 112, 111, false),
              envelope(id, 251, 111, true),
              stream(170, 112, 190, 112),
              label(111, 169, "Clé de session", heat),
              label(253, 169, "Enveloppe scellée", cold),
            ]
          : [
              envelope(id, 96, 112, false, "steel"),
              stream(152, 118, 210, 118),
              encryptionSheet(id, 261, 112, true, 0.93),
              label(100, 169, "Clé récupérée", heat),
              label(253, 169, "Données", cold),
            ],
  },
  defensiveSecurityLayers: {
    foot: [
      "Une correction réduit l’exposition",
      "Le compte a une protection de plus",
      "Restaurer depuis une copie séparée",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            chip(id, 100, 113, "copper", 1),
            chip(id, 252, 112, "glass", 1),
            seal(id, 252, 107),
            stream(153, 111, 196, 111),
            label(99, 167, "Ancienne version", heat),
            label(253, 167, "Version corrigée", forest),
          ]
        : s === 1
          ? [
              handset(id, 92, 115, 0.82, 2),
              screen(id, 250, 112, 0.8),
              seal(id, 252, 106, 1.1),
              stream(132, 110, 188, 110),
              label(90, 169, "Autre facteur", heat),
              label(253, 163, "Accès vérifié", cold),
            ]
          : [
              caseBox(id, 102, 111, "copper"),
              caseBox(id, 254, 111, "glass"),
              stream(156, 112, 200, 112),
              label(100, 165, "Copie séparée", heat),
              label(255, 165, "Restauration", cold),
            ],
  },
  antivirusSignals: {
    foot: [
      "Une empreinte peut être reconnue",
      "Un comportement livre des indices",
      "Un fichier suspect peut être isolé",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            reel(id, 58, 77, 244, 2),
            oval(172, 110, 16, 20, "none", heat),
            label(180, 162, "Zone comparée", heat),
          ]
        : s === 1
          ? [
              panel(id, 70, 72, 220, 76),
              stroke("M95 114h49l34-24 36 44h45m-83-44 43 4h38", forest, 2.3),
              ...[95, 143, 178, 222, 256].map((x, i) =>
                oval(
                  x,
                  [114, 114, 90, 133, 94][i]!,
                  4.5,
                  4.5,
                  paint(id, i === 2 ? "copper" : "glass"),
                  dark,
                ),
              ),
              label(181, 164, "Événements", cold),
            ]
          : [
              caseBox(id, 99, 110, "steel"),
              caseBox(id, 252, 110, "copper"),
              stroke("M179 73v79", "#827858", 2.7, "4 3"),
              seal(id, 252, 106),
              label(99, 164, "En service", cold),
              label(250, 164, "Quarantaine", heat),
            ],
  },
  rnaCropAssessment: {
    foot: [
      "Mesurer un signal biologique",
      "Comparer plusieurs organismes",
      "Observer aussi le devenir du produit",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            panel(id, 70, 71, 222, 84),
            stroke("M87 137h183m-174 0V83", "#a5a78a", 1.35),
            stroke("M103 95q28-9 53 3t99 27", cold, 3.1),
            label(181, 168, "Variation d’un signal", cold),
          ]
        : s === 1
          ? [
              crop(id, 86, 112, true, 0.72),
              insect(id, 178, 119, true, 0.76),
              insect(id, 270, 120, false, 0.72),
              label(83, 165, "Plante", forest),
              label(225, 165, "Organismes observés", heat),
            ]
          : [
              soilSlice(id, 157, 112, 0.91, true),
              flask(id, 267, 104, "steel"),
              label(98, 61, "Sol et plantes", forest),
              label(264, 168, "Eau", cold),
            ],
  },
  plantSelectionComparison: {
    foot: [
      "Des caractères varient dans un groupe",
      "Deux démarches de sélection",
      "Le milieu compte dans les essais",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            crop(id, 96, 109, true),
            crop(id, 180, 114, false, 0.84),
            crop(id, 262, 109, true, 0.95),
            label(180, 167, "Hauteurs différentes", forest),
          ]
        : s === 1
          ? [
              reel(id, 60, 74, 241, 1),
              oval(202, 100, 13, 13, "none", heat),
              label(103, 162, "Variations", cold),
              label(250, 162, "Zone ciblée", heat),
            ]
          : [
              soilSlice(id, 101, 115, 0.6),
              soilSlice(id, 251, 117, 0.6),
              crop(id, 105, 99, true, 0.67),
              crop(id, 248, 106, false, 0.67),
              label(105, 165, "Milieu A", forest),
              label(253, 165, "Milieu B", cold),
            ],
  },
  seedLifeCycle: {
    foot: [
      "Le fruit contient les graines",
      "Les lots se conservent séparément",
      "La germination donne un indice",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            produce(id, 108, 112, 0.92, "tomato"),
            oval(245, 111, 37, 31, paint(id, "ember"), heat),
            oval(245, 111, 26, 23, paint(id, "cream"), gold),
            ...[
              [232, 106],
              [243, 121],
              [255, 105],
              [247, 99],
            ].map(([x, y]) => oval(x!, y!, 2.5, 4.5, paint(id, "copper"), heat)),
            label(111, 158, "Fruit", heat),
            label(247, 158, "Graines", forest),
          ]
        : s === 1
          ? [
              envelope(id, 106, 107, true),
              envelope(id, 250, 107, true, "steel"),
              label(105, 162, "Lot A", heat),
              label(250, 162, "Lot B", forest),
            ]
          : [
              panel(id, 67, 92, 229, 52),
              ...[101, 150, 204, 258].map((x, i) => [
                oval(x, 112, 8, 4, paint(id, "copper"), gold),
                i % 3 !== 1 && stroke(`M${x} 111q12-23 18-17m-18 18q-2 10 8 16`, forest, 1.8),
              ]),
              label(178, 165, "Test de germination", forest),
            ],
  },
  plantBreedingTrials: {
    foot: [
      "Le caractère dépend de l’objectif",
      "Le champ permet une comparaison",
      "Plusieurs sites donnent plus d’indices",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            crop(id, 102, 110, true),
            crop(id, 249, 110, false, 0.92),
            label(105, 166, "Épi long", forest),
            label(249, 166, "Épi court", heat),
          ]
        : s === 1
          ? [
              soilSlice(id, 176, 112, 0.94, true),
              crop(id, 127, 108, true, 0.69),
              crop(id, 211, 111, false, 0.72),
              stroke("M175 91v51", gold, 1.4, "4 3"),
              label(126, 166, "Parcelle A", cold),
              label(214, 166, "Parcelle B", forest),
            ]
          : [
              surface(id, "M70 109l25-38 156 8 45 43-32 27H85Z", "glass"),
              stroke("M114 109 184 123 248 102", "#b4a977", 2, "4 3"),
              ...[
                [114, 106],
                [184, 121],
                [248, 96],
              ].map(([x, y]) => crop(id, x!, y!, true, 0.53)),
              label(180, 172, "Sites d’essai", forest),
            ],
  },
  genomicPlantLaw: {
    foot: [
      "Un changement se décrit précisément",
      "Le règlement distingue les catégories",
      "La date change le cadre applicable",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            reel(id, 68, 76, 224, 0),
            oval(177, 113, 15, 20, "none", heat),
            label(179, 164, "Zone concernée", heat),
          ]
        : s === 1
          ? [
              printedPage(id, 101, 109, 0.92, "form", 4),
              printedPage(id, 250, 109, 0.94, "form", 5),
              label(101, 163, "NTG 1", forest),
              label(253, 163, "NTG 2", heat),
            ]
          : [
              printedPage(id, 99, 109, 0.83, "form", 4),
              panel(id, 180, 76, 108, 70),
              stroke("M204 95v39m24-40v39m24-39v39m-62-28h88m-88 14h88", "#899b80", 1.3),
              oval(243, 117, 6.5, 6.5, "none", heat),
              label(100, 163, "Texte", cold),
              label(233, 167, "Application", forest),
            ],
  },
  syntheticBiologyGovernance: {
    foot: [
      "Définir la fonction étudiée",
      "Comparer attente et observation",
      "Évaluer les risques et la responsabilité",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            oval(79, 114, 16, 16, paint(id, "copper"), heat),
            stream(101, 114, 140, 114),
            chip(id, 179, 115, "glass", 0.7),
            stream(218, 115, 258, 115),
            oval(279, 114, 16, 16, paint(id, "steel"), dark),
            label(179, 160, "Modèle de fonction", forest),
          ]
        : s === 1
          ? [
              panel(id, 72, 74, 218, 76),
              stroke("M87 130q39-36 74-20t112-18", cold, 2.6),
              stroke("M87 136q36-17 69-20t115-4", heat, 2.1, "5 3"),
              label(111, 165, "Prévision", cold),
              label(249, 165, "Observation", heat),
            ]
          : [
              printedPage(id, 101, 108, 0.88, "form", 4),
              printedPage(id, 250, 108, 0.9, "form", 5),
              seal(id, 256, 126),
              label(101, 165, "Usage prévu", cold),
              label(249, 165, "Évaluation", forest),
            ],
  },
  fermentationCarbonPaths: {
    foot: [
      "Les microbes utilisent certains sucres",
      "Une transformation peut dégager du gaz",
      "Une autre produit notamment un acide",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            produce(id, 98, 113, 0.92, "grain"),
            stream(149, 112, 200, 112),
            flask(id, 249, 110, "copper"),
            label(99, 162, "Sucre disponible", heat),
          ]
        : s === 1
          ? [flask(id, 171, 109, "copper", true), link(260, 87, "Bulles", "M238 91l-56 20", cold)]
          : [
              flask(id, 97, 110, "ember"),
              panel(id, 164, 81, 138, 59),
              ...Array.from({ length: 6 }, (_, i) =>
                block(177 + i * 18, 108, 15, 13, paint(id, i < 3 ? "ember" : "glass"), dark, 1),
              ),
              stream(250, 98, 203, 98, heat),
              label(233, 164, "Plus acide", heat),
            ],
  },
  geneTherapyFollowup: {
    foot: [
      "Deux formes d’hémoglobine",
      "Le traitement vise à réactiver une forme",
      "Le suivi distingue bénéfices et risques",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            bloodForm(id, 101, 112, true, 0.97),
            bloodForm(id, 255, 112, false, 0.97),
            label(101, 165, "Fœtale", cold),
            label(257, 165, "Adulte", heat),
          ]
        : s === 1
          ? [
              surface(id, "M62 88q102-22 232 0v49q-123 22-232 0Z", "glass"),
              ...[107, 177, 248].map((x, i) => bloodForm(id, x, 114, i < 2, 0.63)),
              label(182, 166, "Effet recherché", cold),
            ]
          : [
              panel(id, 63, 78, 234, 71),
              stroke("M86 115h186", cold, 2.7),
              ...[89, 132, 181, 228, 269].map((x, i) =>
                oval(
                  x,
                  115,
                  4 + i * 0.35,
                  4 + i * 0.35,
                  paint(id, i % 2 ? "copper" : "glass"),
                  dark,
                ),
              ),
              label(180, 168, "Points de suivi", forest),
            ],
  },
  crisprOutcomes: {
    foot: [
      "Repérer une zone du génome",
      "Plusieurs états sont possibles",
      "Comparer objectif et résultat",
    ],
    draw: (s, id) =>
      s < 2
        ? [
            reel(id, 62, 76, 236, s === 0 ? 0 : 3),
            oval(s === 0 ? 165 : 217, 110, 18, 27, "none", s === 0 ? cold : heat),
            label(182, 166, s === 0 ? "Localisation" : "États observés", s === 0 ? cold : heat),
          ]
        : [
            reel(id, 48, 81, 115, 1),
            reel(id, 194, 81, 115, 3),
            stream(169, 110, 190, 110, forest),
            label(100, 168, "Attendu", cold),
            label(253, 168, "Observé", heat),
          ],
  },
  mammothAncientDna: {
    foot: [
      "Une dent peut conserver des fragments",
      "Les fragments se recouvrent en partie",
      "Reconstituer des données sur le passé",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            surface(id, "M81 88q35-27 71-7l32 20-13 41-83 7-26-29Z", "cream"),
            stroke("M91 89l5 43m14-51v49m16-48v43m15-39v38m15-25v26", "#aa8e63", 2.4),
            reel(id, 203, 82, 99, 3),
            label(109, 167, "Dent fossile", heat),
            label(251, 167, "Fragments", cold),
          ]
        : s === 1
          ? [
              reel(id, 60, 73, 242, 3),
              oval(145, 101, 15, 20, "none", heat),
              label(173, 165, "Alignements partiels", cold),
            ]
          : [
              reel(id, 49, 79, 110, 1),
              mammoth(id, 251, 119, 0.7),
              stream(167, 115, 193, 115),
              label(102, 165, "Données", cold),
              label(260, 165, "Animal disparu", heat),
            ],
  },
  penicillinObservation: {
    foot: [
      "Une zone claire autour de la moisissure",
      "Comparer après l’observation",
      "Du premier indice au médicament",
    ],
    draw: (s, id) =>
      s === 0
        ? [dish(id, 164, 110, true, 1.21), link(264, 71, "Zone claire", "M234 75l-46 28", heat)]
        : s === 1
          ? [
              dish(id, 109, 110, true, 0.89),
              dish(id, 251, 110, false, 0.89),
              label(107, 162, "Avec un effet", forest),
              label(250, 162, "Comparaison", cold),
            ]
          : [
              dish(id, 106, 113, true, 0.78),
              stream(160, 113, 200, 113),
              caseBox(id, 254, 108, "cream"),
              label(105, 166, "Observation", heat),
              label(253, 166, "Médicament", forest),
            ],
  },
  medicinalPlantEvidence: {
    foot: [
      "Une plante contient plusieurs composés",
      "L’effet d’une substance s’étudie",
      "Une preuve concerne un usage précis",
    ],
    draw: (s, id) =>
      s === 0
        ? [mugwort(id, 168, 116, 1.3), link(254, 91, "Armoise", "M234 95l-30 8", forest)]
        : s === 1
          ? [
              mugwort(id, 89, 116, 0.83),
              flask(id, 243, 109, "cream"),
              stream(140, 111, 191, 111, cold),
              label(90, 163, "Plante entière", forest),
              label(246, 164, "Substance étudiée", heat),
            ]
          : [
              printedPage(id, 107, 113, 0.91, "form", 4),
              printedPage(id, 250, 112, 0.91, "form", 5),
              seal(id, 251, 122),
              label(106, 166, "Indication", cold),
              label(252, 166, "Données", forest),
            ],
  },
  wrangelGenomes: {
    foot: [
      "L’isolement réduit les échanges",
      "Les génomes couvrent plusieurs dates",
      "Les causes restent à examiner",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            surface(id, "M68 94l148-24 71 45-46 36-148-11Z", "glass"),
            surface(id, "M117 116l24-26 48-11 52 15 11 27-51 16Z", "cream"),
            mammoth(id, 175, 112, 0.53),
            label(176, 167, "Île de Wrangel", cold),
          ]
        : s === 1
          ? [reel(id, 58, 74, 245, 0), label(181, 164, "Dates différentes", cold)]
          : [
              reel(id, 54, 75, 168, 3),
              block(241, 79, 60, 64, "none", "#9a8861", 3),
              label(269, 117, "?", heat),
              label(179, 169, "Une histoire incomplète", heat),
            ],
  },
  fireConditions: {
    foot: [
      "Les conditions agissent ensemble",
      "Une condition absente interrompt le feu",
      "La chaleur peut rester sous la cendre",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            flameSection(id, true),
            stroke("M90 80h37m103 0h45m-85-29h32", "#a3916e", 1.5, "4 3"),
            label(97, 73, "Air", cold),
            label(264, 73, "Chaleur", heat),
            label(182, 171, "Combustible", dark),
          ]
        : s === 1
          ? [
              stroke("M104 147l70-74 26 27m21 22 23 25H104", cold, 3),
              stroke("M199 117l20-14m-14-2 12 22", heat, 2.4),
              label(176, 170, "Condition manquante", heat),
            ]
          : [
              flameSection(id, false),
              link(268, 80, "Chaleur", "M249 84l-30 35", heat),
              label(180, 168, "Sous la cendre", cold),
            ],
  },
  abelPrizeSelection: {
    foot: [
      "Des contributions sont examinées",
      "Un comité étudie les candidatures",
      "Un prix reconnaît une contribution",
    ],
    draw: (s, id) =>
      s === 0
        ? [
            printedPage(id, 111, 108, 0.89, "plain", 4),
            printedPage(id, 241, 106, 0.87, "plain", 5),
            stroke("M229 102l10-15 15 18-25-3 M99 105h25m-12-11v24", "#78918a", 1.55),
            label(180, 165, "Travaux mathématiques", forest),
          ]
        : s === 1
          ? [
              ...[97, 178, 259].map((x, i) => printedPage(id, x, 101, 0.65, "form", i + 2)),
              stroke("M97 144v10h161v-10m-79 10v9", forest, 1.7),
              label(181, 174, "Recommandation", cold),
            ]
          : [
              oval(105, 108, 31, 33, paint(id, "copper"), heat),
              oval(105, 108, 24, 25, "none", "#bb9a65"),
              stroke("M96 122q-10-16 9-29 20 6 5 18l8 8", "#805c46", 1.75),
              printedPage(id, 246, 110, 0.94, "plain", 5),
              label(102, 164, "Prix", heat),
              label(251, 164, "Travaux", cold),
            ],
  },
} satisfies Record<string, Study>;
