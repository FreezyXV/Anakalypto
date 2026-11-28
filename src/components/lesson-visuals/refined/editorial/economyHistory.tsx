import { RING_WIDTHS, RING_MATCH_X, RING_END_X } from "@/lib/lesson-visuals/horizons50-models";
import {
  type Study,
  block,
  cold,
  dark,
  forest,
  grounding,
  heat,
  label,
  link,
  moved,
  oval,
  paint,
  panel,
  rotor,
  stream,
  stroke,
  surface,
} from "./art";
import { produce, soilSlice, sprig } from "./foodOrigins";
import { printedPage } from "./mediaWorkshop";

export function coins(id: string, x: number, y: number, s: number, n: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 6, 34),
      ...Array.from({ length: n }, (_, i) => [
        oval(0, -i * 4.4, 25.5, 8.9, paint(id, "copper"), "#98764f"),
        stroke(`M-19 ${-i * 4.4 + 2}q18 6 37-1`, "#dec594", 0.96),
      ]),
      oval(0, -(n - 1) * 4.4, 19.8, 5.9, "none", "#a98955"),
    ],
    s,
  );
}
function shop(id: string, x: number, y: number, s: number, closed = false) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 40, 46),
      surface(id, "M-42-27l10-9h65l12 9v65h-87Z", "cream", 1.13),
      surface(id, "M-46-26h94l-10 22h-74Z", "copper", 1.12),
      ...[-36, -15, 6, 27].map((a, i) => stroke(`M${a} -24l${i - 2} 17`, "#e6c49a", 1.35)),
      surface(id, "M-33 3h38v24h-38Z", closed ? "iron" : "glass", 0.97),
      surface(id, "M14 2h22v36H14Z", "iron", 0.89),
      stroke("M-34 31h40m14-13h5", "#c6c4a0", 1.3),
    ],
    s,
  );
}
function mill(id: string, x: number, y: number, s: number, smoke = false) {
  return moved(
    x,
    y,
    [
      grounding(id, 2, 42, 78),
      surface(id, "M-62 39v-35l24-23 27 11 22-20 18 15 28-18v70Z", "copper", 1.17),
      surface(id, "M37-10v-49h13l7 51Z", "iron", 1.05),
      ...[-45, -21, 5, 30].map((a) => block(a, 12, 16, 16, paint(id, "glass"), dark, 1)),
      stroke("M-60 5h113m-106 33h105", "#d8b786", 1.44),
      smoke && stroke("M43-57q15-21 38-6 22-10 37-4", "#9aa493", 4, "5 4"),
    ],
    s,
  );
}
function bronze(id: string, x: number, y: number, s: number, plain = false) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 53, 66),
      surface(
        id,
        "M-60-16q59-20 119 0 8 34-10 55-16 16-49 16-45 0-56-24-7-15-4-47Z",
        plain ? "cream" : "copper",
        1.32,
      ),
      oval(-1, -16, 60, 15, paint(id, "iron"), dark),
      oval(0, -16, 54, 11.5, paint(id, "soot"), "#aa9b70"),
      stroke("M-47 15q44 20 92 1m-84 13q38 23 77 2", "#dfba87", 1.65),
      ...(plain
        ? []
        : [-1, 1].map((a) =>
            moved(a * 49, -4, [
              oval(0, 0, 11, 10, paint(id, "copper"), heat),
              stroke("M-6-2l5 2 7-2m-9 8 4-2 5 1", "#72583d", 1.15),
              oval(1, 15, 9, 13, "none", "#98754b"),
            ]),
          )),
    ],
    s,
  );
}
export const economyHistory = {
  priceBasket: {
    foot: [
      "Dans cet exemple, le total vaut 10 €",
      "Un seul prix modifie déjà le total",
      "Les prix agissent ensemble sur le total",
    ],
    draw: (s, id) => [
      ...(["grain", "apple", "carrot"] as const).map((item, i) =>
        produce(id, [87, 178, 270][i]!, 105, 0.86, item),
      ),
      ...([s === 2 ? 3 : 2, s > 0 ? 4 : 3, 5] as const).map((v, i) =>
        label([87, 178, 270][i]!, 150, v + " €", s > 0 && i === 1 ? heat : cold),
      ),
      stroke("M52 127h251", "#a9a072", 1.47),
      label(178, 62, "Total " + [10, 11, 12][s]! + " €", cold),
    ],
  },
  editionBodinPrices: {
    foot: [
      "Plus de monnaie dans l’explication",
      "Le même bien peut coûter davantage",
      "C’est un facteur parmi les explications",
    ],
    draw: (s, id) => [
      coins(id, 114, 126, 1, s === 0 ? 7 : 3),
      produce(id, 252, 109, 1.05, "grain"),
      s === 0
        ? label(120, 73, "Monnaie", heat)
        : s === 1
          ? [coins(id, 177, 124, 0.81, 5), label(247, 63, "Même bien", cold)]
          : [printedPage(id, 181, 104, 0.6, "form", 3), label(181, 56, "Explication", cold)],
    ],
  },
  barterExchange: {
    foot: [
      "Des biens peuvent changer de mains",
      "Les attentes peuvent ne pas coïncider",
      "La monnaie peut séparer les opérations",
    ],
    draw: (s, id) => [
      produce(id, 96, 114, 0.95, "grain"),
      produce(id, 267, 116, 0.96, "carrot"),
      s === 0
        ? [
            stream(139, 100, 222, 100, forest),
            stream(220, 134, 139, 134, heat),
            label(179, 66, "Échange direct", cold),
          ]
        : s === 1
          ? [stroke("M159 99l38 36m0-36-38 36", heat, 2.4), label(179, 63, "Pas d’accord", cold)]
          : [
              coins(id, 181, 116, 0.76, 5),
              stream(133, 122, 153, 122, forest),
              stream(214, 122, 235, 122, forest),
              label(180, 65, "Monnaie", cold),
            ],
    ],
  },
  marketEntry: {
    foot: [
      "Plusieurs offres répondent au besoin",
      "Un obstacle peut freiner l’entrée",
      "Dans cet exemple, un seul vendeur",
    ],
    draw: (s, id) => [
      ...[83, 179, 275]
        .slice(0, s === 2 ? 1 : 3)
        .map((a, i) => shop(id, a, 108, 0.9, s === 1 && i === 2)),
      s === 0
        ? label(176, 63, "Plusieurs offres", cold)
        : s === 1
          ? [stroke("M217 75v80", "#a98c5c", 2.25, "5 4"), label(269, 64, "Barrière", heat)]
          : [stream(149, 114, 199, 114, forest), label(257, 108, "Un vendeur", cold)],
    ],
  },
  externalCost: {
    foot: [
      "Des effets peuvent toucher le voisinage",
      "La pollution peut imposer un coût",
      "La pollinisation peut aider le voisin",
    ],
    draw: (s, id) => [
      soilSlice(id, 181, 132, 0.97),
      ...[208, 249, 282].map((a) => sprig(id, a, 114, 0.67, true)),
      s < 2
        ? [
            mill(id, 99, 103, 0.77, s === 1),
            s === 1 ? label(238, 62, "Pollution", heat) : label(238, 65, "Verger", cold),
          ]
        : [
            bronze(id, 89, 109, 0.55, true),
            [143, 169, 194].map((a, i) =>
              oval(a, 84 - (i % 2) * 7, 5, 4, paint(id, "copper"), heat),
            ),
            label(142, 59, "Pollen", forest),
          ],
    ],
  },
  industrialTransition: {
    foot: [
      "Des ateliers peuvent être dispersés",
      "Les machines peuvent être regroupées",
      "Le transport rapproche des marchés",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            ...[86, 177, 269].map((a) => shop(id, a, 111, 0.72)),
            label(179, 61, "Petits ateliers", cold),
          ]
        : s === 1
          ? [
              mill(id, 181, 106, 1.03),
              rotor(id, 266, 118, 27, "steel"),
              label(157, 61, "Usine", cold),
            ]
          : [
              mill(id, 98, 104, 0.72),
              stroke("M58 156h242m-242 8h242", "#778875", 1.43),
              surface(id, "M169 113h103l18 19v18H169Z", "iron", 1.12),
              ...[
                [192, 149],
                [266, 149],
              ].map(([x, y]) => oval(x!, y!, 8, 8, paint(id, "steel"), dark)),
              label(252, 77, "Transport", cold),
            ]),
    ],
  },
  marshallAid: {
    foot: [
      "Les destructions freinent les échanges",
      "L’aide finance des approvisionnements",
      "La reprise dépend de plusieurs facteurs",
    ],
    draw: (s, id) => [
      mill(id, 108, 109, 0.88),
      s === 0
        ? [stroke("M51 82l32 25m49-27 32 29", "#a58361", 3.3), label(246, 76, "Dommages", heat)]
        : s === 1
          ? [
              coins(id, 249, 129, 1.06, 6),
              stream(214, 106, 165, 106, forest),
              label(245, 63, "Financement", cold),
            ]
          : [
              shop(id, 253, 117, 0.82),
              stream(170, 112, 205, 112, forest),
              label(250, 64, "Reprise", cold),
            ],
    ],
  },
  editionLaborWorkshop: {
    foot: [
      "L’usine concentre certaines activités",
      "Des travailleurs s’organisent",
      "Des règles encadrent le travail",
    ],
    draw: (s, id) => [
      mill(id, s === 0 ? 185 : 120, 111, s === 0 ? 0.95 : 0.72),
      s === 0
        ? label(242, 62, "Atelier", cold)
        : s === 1
          ? [
              ...[212, 239, 270].map((a, i) => [
                oval(a, 99 - (i % 2) * 6, 7, 8, paint(id, "cream"), dark),
                surface(id, `M${a - 12} 136v-18q13-15 24 0v18Z`, "glass", 0.91),
              ]),
              label(244, 70, "Collectif", cold),
            ]
          : [printedPage(id, 251, 111, 0.91, "form", 4), label(251, 65, "Règles", cold)],
    ],
  },
  treeringmatch: {
    foot: [
      "Les cernes enregistrent la croissance",
      "On compare les largeurs successives",
      "La séquence se raccorde à la référence",
    ],
    draw: (s, id) => [
      panel(id, 24, 49, 312, 135, "cream"),
      ...[0, 1].slice(0, s ? 2 : 1).map((row) => {
        const widths = row ? RING_WIDTHS.slice(2) : RING_WIDTHS;
        return (
          <g
            key={row}
            transform={`translate(${row === 0 ? 36 : s === 1 ? 135 : RING_MATCH_X} ${row === 0 ? 74 : 167})`}
          >
            {widths.map((w, i) => {
              const a = widths.slice(0, i).reduce<number>((n, v) => n + v, 0) * 1.55;
              return (
                <g key={i}>
                  <rect
                    x={a}
                    y={row ? -30 : 0}
                    width={w * 1.55}
                    height="28"
                    fill={paint(id, i % 2 ? "copper" : "cream")}
                    stroke="#9f895e"
                    strokeWidth=".8"
                  />
                  <path d={`M${a + 2} ${row ? -24 : 7}v13`} stroke="#9f825f" strokeWidth=".7" />
                </g>
              );
            })}
          </g>
        );
      }),
      s === 2 && (
        <path
          key="match"
          data-ring-match="true"
          d={`M${RING_MATCH_X} 115V162M${RING_END_X} 115V162`}
          stroke="#7d9d82"
          strokeWidth="1.75"
          strokeDasharray="4 3"
        />
      ),
      label(182, 68, "Référence", cold),
      s < 2 && label(181, 125, s === 0 ? "Cernes" : "Bois étudié", heat),
    ],
  },
  historyEvidence: {
    foot: [
      "Une trace a un contexte d’origine",
      "Des points de vue peuvent différer",
      "Une source indépendante aide à recouper",
    ],
    draw: (s, id) => [
      printedPage(id, 100, 108, 1, "news", s + 2),
      ...(s === 0
        ? [link(249, 80, "Origine", "M218 85l-72 10", cold)]
        : [
            printedPage(id, 254, 110, 0.96, "form", s + 3),
            stroke("M147 110h64", "#a39367", 2, "5 3"),
            s === 2 && printedPage(id, 179, 95, 0.56, "plain", 3),
            label(251, 61, s === 1 ? "Comparer" : "Recouper", cold),
          ]),
    ],
  },
  detailChippedStone: {
    foot: [
      "La forme initiale laisse des indices",
      "Des enlèvements laissent des facettes",
      "Des profils différents restent visibles",
    ],
    draw: (s, id) => [
      grounding(id, 171, 160, 100),
      surface(
        id,
        s === 0
          ? "M87 106q21-59 79-55 45-7 74 32 20 35-11 63-72 28-123 10Z"
          : "M92 120l31-56 65-10 55 24-3 40-42 37-77-7Z",
        "iron",
        1.27,
      ),
      stroke(
        s === 0
          ? "M100 114q69-42 128-19"
          : "M126 66l24 43 45-52-8 87m-33-35-58 14m147-44-55 38 31 23",
        "#c9c3a0",
        1.55,
      ),
      s === 2
        ? [stroke("M246 70l36 30-29 41", "#aa8a59", 2.3), label(270, 66, "Profil", heat)]
        : link(266, 69, s === 0 ? "Galet" : "Facettes", "M253 73l-40 18", cold),
    ],
  },
  lavauObjects: {
    foot: [
      "Une chambre abritait un char et des objets",
      "Le bronze garde des traces",
      "Les objets signalent des échanges",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            soilSlice(id, 175, 127, 0.96),
            surface(id, "M121 95h121v46H121Z", "soot", 1.14),
            ...[148, 191].map((x) => oval(x, 125, 13, 13, paint(id, "copper"), dark)),
            label(254, 70, "Chambre", cold),
          ]
        : [
            bronze(id, s === 1 ? 167 : 109, 104, s === 1 ? 1.15 : 0.83),
            s === 1
              ? link(277, 78, "Anse", "M255 84l-34 24", heat)
              : [
                  printedPage(id, 259, 113, 0.87, "form", 3),
                  stream(163, 111, 212, 111, forest),
                  label(255, 66, "Échanges", cold),
                ],
          ]),
    ],
  },
  neolithicVillage: {
    foot: [
      "Les habitats laissent des traces",
      "Culture et élevage modifient le paysage",
      "Une réserve peut recevoir des récoltes",
    ],
    draw: (s, id) => [
      soilSlice(id, 176, 132, 0.98, true),
      shop(id, 112, 101, 0.72),
      shop(id, 172, 105, 0.61),
      s === 0
        ? label(258, 67, "Habitats", cold)
        : s === 1
          ? [
              ...[211, 243, 274].map((a) => sprig(id, a, 121, 0.71, true)),
              label(257, 64, "Cultures", forest),
            ]
          : [bronze(id, 253, 115, 0.65, true), label(255, 68, "Réserve", heat)],
    ],
  },
} satisfies Record<string, Study>;
