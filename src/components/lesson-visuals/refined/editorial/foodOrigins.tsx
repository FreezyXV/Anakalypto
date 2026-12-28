import {
  parcel,
  chains,
  footprint,
  emissions,
  season,
  cover,
  housing,
  waste,
  dryer,
  chilling,
  selection,
  dates,
} from "../atlas/Food";
import {
  type Study,
  fillPath,
  forest,
  grounding,
  heat,
  moved,
  oval,
  paint,
  stroke,
  surface,
} from "./art";

export function sprig(
  id: string,
  x: number,
  y: number,
  scale: number,
  fruit = false,
  roots = false,
) {
  return moved(
    x,
    y,
    [
      stroke("M0 5q-4-35 1-62m-1 31-22-13m22 10 22-16", forest, 2.7),
      fillPath(
        "M-3-21q-27-28-31-11 8 17 31 14M2-33q24-28 35-18-7 16-35 21M1-48q-19-17-8-25 17 12 9 26Z",
        "#899a66",
        "#576e50",
        1.15,
      ),
      stroke("M-27-33l20 12m34-25-24 14", "#bec89b", 1.15),
      fruit && [
        oval(-16, -15, 8, 8, paint(id, "ember"), heat),
        oval(16, -23, 9, 8, paint(id, "ember"), heat),
        stroke("M-16-23l8-11m24 3-2-9", "#73835f", 1.8),
      ],
      roots &&
        stroke(
          "M0 3v30l-8 20m8-35-17 15-7 13m25-29 14 14 12 19m-22-20 2 17m-22-14-3 16m32-16 13 4",
          "#bd9b72",
          1.58,
        ),
    ],
    scale,
  );
}
export function produce(
  id: string,
  x: number,
  y: number,
  s: number,
  style: "tomato" | "grain" | "carrot" | "greens" | "apple",
) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 20, 35),
      style === "carrot"
        ? [
            surface(id, "M-23-14q13-29 31-12l11 10-7 17-38 32 1-25Z", "ember", 1.13),
            stroke("M-18-7l18 6m-24 4 18 7m-19 3 8 4", "#e3bb82", 1.35),
            fillPath(
              "M6-24q-3-22 7-25 3 8-1 16 10-16 22-12-3 8-19 17 11-6 21-1-9 9-24 11Z",
              "#789157",
              "#536e4f",
              1,
            ),
          ]
        : style === "grain"
          ? [
              [-18, 1],
              [-7, -8],
              [0, 12],
              [8, -1],
              [20, 11],
              [20, -10],
            ].map(([a, b], i) => [
              oval(a!, b!, 10, 5, paint(id, i % 2 ? "copper" : "cream"), "#a2855d"),
              stroke(`M${a! - 6} ${b! + 1}q5-4 10-1`, "#ad8959", 0.9),
            ])
          : style === "greens"
            ? [
                fillPath(
                  "M-32 2q-16-19 5-24 1-16 17-9 9-12 21-3 22-6 24 17 13 8-1 21-5 17-24 12-15 10-24 0-15 4-18-14Z",
                  "#8d9f68",
                  "#586f50",
                  1.16,
                ),
                stroke(
                  "M-22-17q26 14 22 35m-24-16 14-1m30-21-18 20m28-7-16 11m-33-10 9 4",
                  "#c1ca9f",
                  1.53,
                ),
              ]
            : [
                surface(
                  id,
                  "M0-18q19-13 29 4 11 21-3 31-10 13-26 4-14 8-26-7-13-22 1-32 10-6 25 0Z",
                  style === "tomato" ? "ember" : "copper",
                  1.25,
                ),
                fillPath("M-17-16 0-19l17 1-11 5 4 4-12-4-7 4 1-6Z", "#7f9058", "#566e51", 0.89),
                stroke("M0-17q0-9 7-13m-30 23q-4 10 2 15", "#d3bc87", 1.57),
              ],
    ],
    s,
  );
}
export function soilSlice(id: string, x: number, y: number, scale: number, fields = false) {
  return moved(
    x,
    y,
    [
      grounding(id, 7, 49, 137),
      surface(id, "M-129-7l58-38h173l39 30v51l-23 19H-129Z", "copper", 1.23),
      fillPath("M-129-7l58-38h173l39 30-23 12H-129Z", "#a0a785", "#687e5f", 1.15),
      fillPath("M-129-4h248v46h-248Z", "#a38760", "#7b6d50", 0.93),
      stroke("M-123 8q67-8 124 0t110-2m-232 14q40 4 99-1t132 1m-225 15h233", "#d5b98a", 1.33),
      ...Array.from({ length: 28 }, (_, i) =>
        oval(
          -117 + ((i * 37) % 225),
          4 + ((i * 17) % 34),
          i % 2 ? 1.6 : 2.6,
          1.1,
          i % 2 ? "#735f50" : "#bca573",
        ),
      ),
      fields && [-104, -65, -24, 20, 64].map((a) => stroke(`M${a} -8l44-31`, "#d9cba4", 2.3)),
    ],
    scale,
  );
}
export const foodOrigins = {
  detailOrganicParcel: {
    naturalist: true,
    foot: [
      "Des cultures occupent des bandes",
      "Les cultures se succèdent",
      "La haie ajoute un habitat",
    ],
    draw: parcel,
  },
  localChains: {
    naturalist: true,
    foot: [
      "Ferme et client échangent directement",
      "Un intermédiaire suffit ici",
      "Proche et court décrivent deux choses",
    ],
    draw: chains,
  },
  hiddenWater: {
    naturalist: true,
    foot: [
      "La pluie est stockée dans le sol",
      "Une source alimente la culture",
      "L’eau grise est un volume théorique",
    ],
    draw: footprint,
  },
  plateEmissions: {
    naturalist: true,
    foot: ["Production", "Transformation", "Transport"],
    draw: emissions,
  },
  growingSeason: {
    naturalist: true,
    foot: [
      "Les conditions suivent la saison",
      "Une serre peut fournir de la chaleur",
      "Le climat dépend du lieu",
    ],
    draw: season,
  },
  detailLivingCover: {
    naturalist: true,
    foot: [
      "Le couvert protège la surface",
      "Les racines atteignent divers niveaux",
      "Une part de l’eau peut s’infiltrer",
    ],
    draw: cover,
  },
  detailAnimalHousing: {
    naturalist: true,
    foot: [
      "L’animal accède à l’eau",
      "Le repos demande un espace dédié",
      "Les interactions se lisent en contexte",
    ],
    draw: housing,
  },
  foodWaste: {
    naturalist: true,
    foot: [
      "La production mobilise des ressources",
      "Des pertes peuvent précéder la vente",
      "Le gaspillage peut suivre l’achat",
    ],
    draw: waste,
  },
  solardryer: {
    naturalist: true,
    foot: [
      "Le capteur sombre reçoit le Soleil",
      "L’air chaud traverse les claies",
      "L’air humide s’évacue",
    ],
    draw: dryer,
  },
  fridgezones: {
    naturalist: true,
    foot: [
      "Mesurer dans la zone indiquée",
      "Un couvercle retient les jus du cru",
      "Le froid ralentit la multiplication",
    ],
    draw: chilling,
  },
  fishSelectivity: {
    naturalist: true,
    foot: [
      "Plusieurs tailles et espèces cohabitent",
      "La capture peut mêler plusieurs tailles",
      "Une maille peut laisser passer des petits",
    ],
    draw: selection,
  },
  fooddates: {
    naturalist: true,
    foot: [
      "DLC · une limite de sécurité",
      "DDM · une qualité attendue",
      "Une règle propre après ouverture",
    ],
    draw: dates,
  },
} satisfies Record<string, Study>;
