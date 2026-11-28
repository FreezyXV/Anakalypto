import {
  type Study,
  type TransportTone,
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
  tank,
  tile,
} from "./art";
import { produce, soilSlice, sprig } from "./foodOrigins";
import { plateFood } from "./nutritionStudies";
import { printedPage } from "./mediaWorkshop";

function sachet(id: string, x: number, y: number, s: number, tone: TransportTone) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 51, 49),
      surface(id, "M-37-44l10-6h54l13 7-7 29 8 57-10 7h-67l-8-9 9-53Z", tone, 1.22),
      stroke("M-30-40h60m-63 79h67", "#cfbc91", 2.25, "3 2"),
      surface(id, "M-25-20h49v49h-49Z", "cream", 0.96),
      stroke("M-17-12h25m-25 7h35m-35 6h35m-35 10h29m-29 7h26", "#a59a75", 1.15),
    ],
    s,
  );
}
function bowl(id: string, x: number, y: number, s: number, fill: TransportTone) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 25, 64),
      surface(id, "M-56-14h113q-9 36-36 41h-38q-27-6-39-41Z", "steel", 1.2),
      oval(0, -14, 57, 15, paint(id, "cream"), dark),
      oval(0, -14, 49, 10, paint(id, fill), "#877b60"),
      stroke("M-45 5q44 24 87-1", "#dcd3a7", 1.31),
    ],
    s,
  );
}
function balance(id: string, s: number) {
  return [
    tile(id, 121, 154, 117, 17, "iron", 9),
    surface(id, "M172 82h15v72h-15Z", "steel", 1.22),
    stroke("M72 83h215m-197 1-22 37m22-38 26 37m149-37-24 38m25-40 24 39", "#7f876d", 2),
    oval(180, 83, 9, 8, paint(id, "copper"), dark),
    bowl(id, 92, 126, 0.57, s === 0 ? "copper" : "cream"),
    bowl(id, 265, 126, 0.59, "glass"),
    ...Array.from({ length: s === 0 ? 9 : 5 }, (_, i) =>
      oval(76 + (i % 5) * 8, 117 - Math.floor(i / 5) * 5, 3.5, 3.7, paint(id, "cream"), "#998660"),
    ),
    ...Array.from({ length: s === 0 ? 9 : 2 }, (_, i) =>
      oval(
        246 + (i % 5) * 8,
        117 - Math.floor(i / 5) * 5,
        3.5,
        3.7,
        paint(id, "copper"),
        "#998660",
      ),
    ),
  ];
}
function palmSlice(id: string, x: number, y: number, s: number, cut: number) {
  return moved(
    x,
    y,
    [
      oval(0, 0, 39, 47, paint(id, "ember"), "#815b44"),
      oval(2, 0, 32, 40, paint(id, "copper"), "#8e6348"),
      cut > 0 && oval(6, 3, 18, 28, paint(id, "iron"), "#79674e"),
      cut === 2 && oval(6, 3, 10, 18, paint(id, "cream"), "#9b8362"),
      stroke("M-29-8q-5-13 1-21m54 14q7 19-2 35", "#dbad79", 1.86),
    ],
    s,
  );
}
function biscuit(id: string, x: number, y: number, s: number, low: boolean) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 19, 50),
      surface(
        id,
        low
          ? "M-42 2q3-19 40-14 43 2 44 17-2 14-41 14-36 0-43-17Z"
          : "M-42 3q4-18 39-26 41 4 46 25-4 20-39 20-43 0-46-19Z",
        "copper",
        1.19,
      ),
      ...Array.from({ length: 14 }, (_, i) =>
        oval(-31 + ((i * 13) % 63), -5 + ((i * 11) % 20), 2.1, 1.36, i % 2 ? "#e7bd84" : "#8f664a"),
      ),
      stroke("M-35 8q35 11 70 1", "#d7a975", 1.3),
    ],
    s,
  );
}
export const foodComposition = {
  seaweedLayers: {
    foot: [
      "Les algues vivent dans l’eau",
      "La lumière influence la profondeur",
      "Les usages diffèrent selon les algues",
    ],
    draw: (s, id) => [
      s < 2
        ? [
            panel(id, 42, 54, 278, 111, "glass"),
            fillPath("M46 135q129-18 271-9v37H46Z", "#978964", "#6e7c63", 1.1),
            ...[86, 139, 225, 278].map((a, i) =>
              moved(
                a,
                137 - (i % 2) * 12,
                [
                  stroke(
                    "M0 0q-9-24 0-58m0 38q24-6 26-28m-30 39q-21-12-19-31",
                    i % 2 ? "#63805e" : "#8b8660",
                    5.2,
                  ),
                  stroke("M-12-8q-2-21 16-36m5 22q15-14 11-17", "#bac79c", 1.61),
                ],
                0.7 + i * 0.08,
              ),
            ),
            s === 1
              ? [stream(179, 52, 178, 100, heat), label(239, 70, "Lumière", cold)]
              : label(241, 73, "Eau de mer", cold),
          ]
        : [
            bowl(id, 110, 112, 1.19, "glass"),
            tile(id, 211, 106, 93, 23, "copper"),
            label(111, 69, "Aliments", cold),
            label(259, 72, "Matières", forest),
          ],
    ],
  },
  detailIngredientStages: {
    foot: [
      "Le grain est un point de départ",
      "La préparation change sa forme",
      "L’étiquette renseigne sur la formulation",
    ],
    draw: (s, id) => [
      produce(id, 104, 111, 1.34, "grain"),
      s === 0
        ? link(246, 80, "Grains", "M213 84l-69 24", cold)
        : s === 1
          ? [
              bowl(id, 247, 115, 0.98, "cream"),
              stream(155, 112, 187, 112, forest),
              label(246, 74, "Préparation", cold),
            ]
          : [
              sachet(id, 248, 111, 1, "glass"),
              stream(154, 111, 192, 111, forest),
              label(249, 63, "Ingrédients", cold),
            ],
    ],
  },
  wheatflour: {
    foot: [
      "Le son entoure l’amande",
      "Des cylindres et des tamis séparent",
      "La complète garde aussi son et germe",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            oval(155, 109, 45, 36, paint(id, "copper"), heat),
            oval(159, 110, 33, 27, paint(id, "cream"), "#937653"),
            oval(136, 125, 10, 8, paint(id, "ember"), heat),
            link(253, 77, "Amande", "M223 85l-37 13", cold),
            link(231, 151, "Germe", "M200 145l-57-16", heat),
            link(86, 73, "Son", "M98 80l20 12", heat),
          ]
        : s === 1
          ? [
              tile(id, 65, 145, 232, 20, "iron", 12),
              ...[82, 145].map((a, i) =>
                surface(id, `M${a} 84h97v19h-97Z`, i ? "copper" : "steel", 1.06),
              ),
              stroke("M86 114h185m-170 9h153m-137 11h124", "#a89971", 1.4, "4 2"),
              label(244, 77, "Tamis", cold),
            ]
          : [
              bowl(id, 101, 112, 1.1, "cream"),
              bowl(id, 252, 112, 1.07, "copper"),
              label(103, 154, "Blanche", cold),
              label(251, 153, "Complète", heat),
            ]),
    ],
  },
  editionSupplementLabel: {
    foot: [
      "Le nom précise la substance",
      "La quantité dépend de la portion",
      "Une substance peut être commune",
    ],
    draw: (s, id) => [
      sachet(id, 114, 111, 0.99, "glass"),
      printedPage(id, 248, 112, 0.9, "form", s + 3),
      s === 0
        ? link(248, 62, "Substance", "M244 67v24", cold)
        : s === 1
          ? link(245, 62, "Quantité / portion", "M242 68v23", heat)
          : [
              sachet(id, 179, 124, 0.72, "copper"),
              stroke("M105 152h104", "#8a9c79", 1.5, "5 3"),
              label(253, 61, "Substance commune", forest),
            ],
    ],
  },
  cookingRetention: {
    foot: [
      "Les nutriments se trouvent dans les tissus",
      "Certains passent dans l’eau de cuisson",
      "La chaleur altère certaines vitamines",
    ],
    draw: (s, id) => [
      produce(id, 106, 115, 1.05, "carrot"),
      s === 0
        ? link(253, 76, "Tissus", "M228 80l-83 28", cold)
        : [
            tank(id, 202, 87, 92, 69, s === 1 ? "glass" : "ember", 0.68),
            stream(144, 112, 191, 112, cold),
            ...[220, 244, 270].map((a, i) =>
              oval(a, 125 + (i % 2) * 11, 4.3, 4.3, paint(id, "copper"), dark),
            ),
            s === 1
              ? label(251, 64, "Dissolution", cold)
              : [
                  stroke("M221 86q-7-12 1-19m24 19q-7-12 1-19", "#c19863", 1.88),
                  label(279, 66, "Chaleur", heat),
                ],
          ],
    ],
  },
  sweetnessDose: {
    foot: [
      "Deux substances au goût sucré",
      "Une masse moindre peut suffire",
      "Le sucre change aussi la texture",
    ],
    draw: (s, id) => [
      ...(s < 2
        ? [...balance(id, s), label(175, 62, s === 0 ? "Sensation" : "Masses", cold)]
        : [
            biscuit(id, 105, 119, 1.05, false),
            biscuit(id, 249, 119, 1.09, true),
            stroke("M53 151h246", "#b8ac82", 1.1, "4 3"),
            label(102, 73, "Volume", cold),
            label(251, 73, "Structure", heat),
          ]),
    ],
  },
  palmFruit: {
    foot: [
      "Les fruits poussent en régime",
      "La pulpe donne l’huile de palme",
      "L’amande donne l’huile de palmiste",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            stroke("M170 76q-5-20 18-31l25 6", "#78935f", 4.3),
            ...Array.from({ length: 13 }, (_, i) =>
              palmSlice(
                id,
                120 + (i % 5) * 30,
                90 + Math.floor(i / 5) * 24,
                0.29 + (i % 3) * 0.04,
                0,
              ),
            ),
            link(266, 76, "Régime", "M245 81l-38 16", forest),
          ]
        : [
            palmSlice(id, 156, 110, 1.1, s),
            link(
              258,
              79,
              s === 1 ? "Pulpe" : "Amande",
              s === 1 ? "M234 84l-47 18" : "M230 84l-66 25",
              heat,
            ),
            s === 2 && label(255, 145, "Dans le noyau", cold),
          ],
    ],
  },
  pulseRoots: {
    foot: [
      "Les racines ramifient l’exploration",
      "Les nodosités contribuent à fixer l’azote",
      "Les graines contiennent des protéines",
    ],
    draw: (s, id) => [
      ...(s < 2
        ? [
            soilSlice(id, 178, 128, 0.94),
            sprig(id, 176, 109, 1.1, false, true),
            s === 0
              ? link(251, 67, "Racines", "M238 73l-51 57", cold)
              : [
                  ...[
                    [167, 129],
                    [192, 133],
                    [178, 145],
                  ].map(([x, y]) => oval(x!, y!, 5, 5, paint(id, "copper"), heat)),
                  link(265, 75, "Nodosités", "M242 79l-43 58", forest),
                ],
          ]
        : [
            fillPath("M66 130q86-88 224-38-87 53-211 54Z", "#9da571", "#647957", 1.22),
            ...[101, 134, 167, 200, 234].map((x, i) =>
              oval(x, 125 - i * 6, 12, 8, paint(id, "cream"), "#8f835e"),
            ),
            label(256, 68, "Graines", cold),
          ]),
    ],
  },
  saltIngredients: {
    foot: [
      "Le sel peut déjà faire partie de la recette",
      "Exemple · 1,2 g pour 100 g",
      "50 g de produit apportent 0,6 g",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            plateFood(id, 119, 110, 1.01, 2),
            sachet(id, 249, 112, 0.92, "glass"),
            label(251, 61, "Ingrédients", cold),
          ]
        : [
            panel(id, 58, 68, 242, 94, "cream"),
            stroke("M74 139h207", "#938968", 1.3),
            ...[109, 222].map((x, i) =>
              surface(
                id,
                `M${x} ${i ? 111 : 85}h44v${i ? 28 : 54}h-44Z`,
                i ? "glass" : "copper",
                0.95,
              ),
            ),
            label(130, 155, "100 g"),
            label(245, 155, "50 g"),
            label(130, 77, "1,2 g", cold),
            s === 2 && label(246, 102, "0,6 g", cold),
          ]),
    ],
  },
  sugarPortion: {
    foot: [
      "Une sauce salée peut contenir des sucres",
      "À 100 g, la sauce A en contient davantage",
      "Les portions peuvent inverser le résultat",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            tank(id, 76, 83, 70, 73, "ember", 0.66),
            tank(id, 213, 83, 70, 73, "copper", 0.53),
            label(112, 65, "Sauce A", cold),
            label(251, 65, "Sauce B", cold),
          ]
        : [
            panel(id, 57, 62, 245, 102, "cream"),
            stroke("M75 137h204", "#88976f", 1.43),
            surface(id, `M104 ${s === 1 ? 79 : 114}h49v${s === 1 ? 58 : 23}h-49Z`, "copper", 1.02),
            surface(id, "M216 105h49v32h-49Z", "steel", 1.08),
            label(126, s === 1 ? 72 : 106, s === 1 ? "8 g" : "1,6 g", heat),
            label(240, 97, "4 g", cold),
            label(126, 156, s === 1 ? "A · 100 g" : "A · 20 g"),
            label(242, 156, "B · 100 g"),
          ]),
    ],
  },
} satisfies Record<string, Study>;
