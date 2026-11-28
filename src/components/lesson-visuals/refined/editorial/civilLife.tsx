import {
  type Study,
  block,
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
import { printedPage, screen } from "./mediaWorkshop";
import { coins } from "./economyHistory";
import { headProfile } from "./mindAndNerves";

function dwelling(id: string, x: number, y: number, s: number, inside = false) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 49, 71),
      surface(id, "M-56-8l56-41 52 40 14 14v40H-56Z", "cream", 1.18),
      surface(id, "M-60-5 0-49 55-11 13 14-29-6L0-38-53 0Z", "copper", 1.18),
      surface(id, "M-24 8h19v37h-19Z", "iron", 0.95),
      block(18, 7, 23, 18, paint(id, "glass"), dark, 2),
      stroke("M19 15h21m-10-7v14m-82 16h55m4 0h61", "#a5a080", 1.21),
      inside && [
        fillPath("M7 9h44v35H7Z", "#b5a780", "#727e63", 0.95),
        stroke("M8 29h37m-5-19v31", "#e2c999", 1.7),
      ],
    ],
    s,
  );
}
function keyShape(id: string, x: number, y: number, s: number) {
  return moved(
    x,
    y,
    [
      oval(-20, 0, 13, 12, paint(id, "copper"), dark),
      oval(-21, 0, 5, 5, paint(id, "cream"), dark),
      surface(id, "M-9-4h54v10H35v8h-9v-8H15v5h-8v-6H-9Z", "copper", 1.19),
      stroke("M-7-1h47", "#e0be86", 1.18),
    ],
    s,
  );
}
function parcel(id: string, x: number, y: number, s: number, chosen: boolean) {
  return moved(
    x,
    y,
    [
      surface(id, "M-67-50h116l17 17v81H-67Z", "cream", 1.12),
      fillPath("M-57-39h105l9 13v62H-57Z", "#a4ad87", "#728669", 1.01),
      fillPath("M-55-11l101-18 10 7v12l-111 20Z", "#d6c49a", "#9a8965", 0.87),
      stroke("M-38-35l14 73m14-74 13 73m19-72 16 72M-57 17h112m-42-42v61", "#899476", 1.01),
      chosen && fillPath("M-9-37h30l5 18-33 5Z", "#b8915d", "#8d7853", 1.25),
    ],
    s,
  );
}
function packageBox(id: string, x: number, y: number, s: number, open = false) {
  return moved(
    x,
    y,
    [
      grounding(id, 2, 33, 53),
      surface(id, "M-41-20l19-15h60l13 15v40l-17 15h-75Z", "copper", 1.16),
      fillPath("M-40-19h72v53h-72Z", "#b18d60", "#887351", 0.93),
      stroke("M-39-18h71l18-17m-43 2v17m2-1v15m-34 19h23", "#e1c38d", 1.54),
      ...(open
        ? [
            fillPath("M-40-19l-10-12 63-13 20 24Z", "#d0ad78", "#8e7958", 1),
            fillPath("M33-20l17-14 11 4-13 19Z", "#ad8d61", "#8b7656", 1),
          ]
        : []),
    ],
    s,
  );
}
function workDesk(id: string, x: number, y: number, s: number, mode: number) {
  return moved(
    x,
    y,
    [
      tile(id, -65, 23, 138, 14, "iron", 9),
      screen(id, 11, 0, 0.66),
      stroke("M-41 31v23m81-23v23", "#78897b", 4),
      mode === 2 && [
        surface(id, "M-49 16l20-12h27l16 13-7 5h-56Z", "cream", 1.03),
        stroke("M-41 15h31", "#9e9676", 1.3),
      ],
    ],
    s,
  );
}
export const civilLife = {
  editionRentedRooms: {
    foot: [
      "Le bail encadre la mise à disposition",
      "Le bail crée des obligations réciproques",
      "Deux états du logement se comparent",
    ],
    draw: (s, id) => [
      dwelling(id, 111, 111, 1.02, s === 2),
      printedPage(id, 265, 109, 0.8, "form", s + 2),
      s === 0
        ? [keyShape(id, 199, 137, 0.6), label(263, 64, "Bail", cold)]
        : s === 1
          ? [
              coins(id, 191, 142, 0.73, 4),
              stream(189, 111, 223, 111, forest),
              label(260, 63, "Obligations", cold),
            ]
          : [
              link(260, 62, "État des lieux", "M256 67v20", forest),
              stroke("M237 127l9 5 16-13", "#92a57b", 1.9),
            ],
    ],
  },
  editionHoldingTitle: {
    foot: ["Utiliser un bien est une situation de fait", "Le titre éclaire le droit de propriété"],
    draw: (s, id) => [
      dwelling(id, 120, 111, 1),
      s === 0
        ? [keyShape(id, 259, 113, 1.2), label(250, 65, "Usage", cold)]
        : [printedPage(id, 260, 111, 0.92, "form", 5), label(261, 62, "Propriété", cold)],
    ],
  },
  editionSharedRisk: {
    foot: [
      "Les primes sont mises en commun",
      "Un événement peut ouvrir une demande",
      "Le contrat précise la couverture",
    ],
    draw: (s, id) => [
      panel(id, 49, 59, 263, 103, "cream"),
      ...(s === 0
        ? [
            [96, 3],
            [171, 5],
            [251, 4],
          ].map(([a, n]) => coins(id, a!, 121, 0.88, n!))
        : s === 1
          ? [
              dwelling(id, 112, 106, 0.75),
              stroke("M107 76l9 19 13-17", heat, 2.51),
              printedPage(id, 247, 108, 0.71, "form", 4),
              stream(168, 109, 207, 109, forest),
            ]
          : [
              printedPage(id, 114, 108, 0.77, "form", 4),
              surface(id, "M223 79h62v59l-32 16-30-16Z", "glass", 1.18),
              stroke("M240 117l10 9 18-24", "#a7bb91", 2.65),
            ]),
      label(180, 154, ["Mutualisation", "Demande", "Garanties"][s]!, cold),
    ],
  },
  detailParcelTitle: {
    foot: ["Le cadastre représente les parcelles", "Le titre établit une autre information"],
    draw: (s, id) => [
      parcel(id, 118, 111, 0.98, true),
      s === 0
        ? link(255, 69, "Parcelle", "M223 74l-83 13", cold)
        : [printedPage(id, 253, 110, 0.93, "form", 4), label(254, 57, "Titre", cold)],
    ],
  },
  detailInventionRights: {
    foot: [
      "Le droit d’auteur concerne une œuvre",
      "Le brevet porte sur une invention",
      "La marque distingue une offre",
    ],
    draw: (s, id) => [
      ...(s === 0
        ? [
            surface(id, "M63 67h119v85H63Z", "copper", 1.12),
            fillPath("M72 135l28-36 33 11 24-29 15 56Z", "#8eaa8c", "#6f8a71", 1.03),
            label(121, 61, "Œuvre", cold),
          ]
        : s === 1
          ? [
              tile(id, 65, 133, 120, 17, "iron", 10),
              surface(id, "M88 131v-36l24-20h36v56Z", "steel", 1.12),
              oval(131, 108, 13, 12, paint(id, "copper"), dark),
              label(120, 64, "Invention", cold),
            ]
          : [
              packageBox(id, 119, 110, 0.87),
              fillPath("M106 99l16-11 17 11-17 14Z", "#bfcaa0", "#84956e", 0.9),
              label(122, 62, "Signe", cold),
            ]),
      printedPage(id, 251, 109, 0.84, "form", s + 2),
      stream(171, 115, 202, 115, forest),
    ],
  },
  editionLoanSchedule: {
    foot: [
      "Le capital est la somme prêtée",
      "Les paiements peuvent inclure des frais",
      "Le TAEG aide à comparer le coût",
    ],
    draw: (s, id) => [
      s === 0
        ? [
            coins(id, 113, 128, 1.25, 7),
            printedPage(id, 253, 109, 0.9, "form", 4),
            label(124, 62, "Capital", cold),
          ]
        : [
            panel(id, 55, 63, 248, 101, "cream"),
            stroke("M78 145h200", "#809173", 1.35),
            ...[95, 140, 185, 231].map((a, i) =>
              surface(
                id,
                `M${a} ${s === 1 ? 93 - i * 4 : 102 - i * 5}h27v${s === 1 ? 51 + i * 4 : 42 + i * 5}h-27Z`,
                i % 2 ? "copper" : "steel",
                0.92,
              ),
            ),
            label(177, 82, s === 1 ? "Paiements" : "Coût annuel", cold),
          ],
    ],
  },
  editionGoodsConformity: {
    foot: [
      "La description précise le bien attendu",
      "Le bien livré peut présenter un écart",
      "Une solution peut être prévue",
    ],
    draw: (s, id) => [
      packageBox(id, 119, 114, 1.04, s === 1),
      printedPage(id, 258, 113, 0.88, "form", s + 3),
      s === 0
        ? label(248, 62, "Description", cold)
        : s === 1
          ? [stroke("M172 98l27 24m0-24-27 24", heat, 2.51), label(260, 62, "Écart", heat)]
          : [stream(178, 113, 210, 113, forest), label(258, 63, "Solution", cold)],
    ],
  },
  editionOrderReturn: {
    foot: [
      "La commande précède la réception",
      "Un droit peut s’appliquer à distance",
      "Les suites dépendent de la commande",
    ],
    draw: (s, id) => [
      workDesk(id, 100, 111, 0.86, 0),
      packageBox(id, 256, 115, 0.95, s === 0),
      s === 0
        ? [stream(156, 110, 211, 110, forest), label(251, 65, "Livraison", cold)]
        : s === 1
          ? [printedPage(id, 179, 99, 0.55, "form", 4), label(254, 65, "Rétractation", cold)]
          : [stream(212, 123, 157, 123, heat), label(252, 66, "Retour", cold)],
    ],
  },
  editionAdvertisingClaims: {
    foot: [
      "La publicité peut faire une promesse",
      "Une promesse demande des éléments",
      "La présentation peut orienter le choix",
    ],
    draw: (s, id) => [
      packageBox(id, 118, 115, 0.96),
      ...(s === 0
        ? [
            panel(id, 197, 73, 104, 62, "cream"),
            stroke("M209 86h74m-74 15h60m-60 12h50", "#a58a5a", 1.8),
            label(253, 157, "Promesse", cold),
          ]
        : s === 1
          ? [
              printedPage(id, 252, 112, 0.88, "form", 4),
              oval(246, 112, 22, 21, "#c2d0ad65", "#708e75"),
              stroke("M261 125l19 17", "#9c835a", 3.2),
              label(249, 60, "Éléments", cold),
            ]
          : [
              packageBox(id, 249, 116, 0.83, true),
              stream(166, 102, 198, 102, forest),
              label(250, 66, "Choix", cold),
            ]),
    ],
  },
  editionEmploymentExchange: {
    foot: [
      "Le contrat organise le travail",
      "Le travail donne lieu à rémunération",
      "L’employeur organise la prestation",
    ],
    draw: (s, id) => [
      workDesk(id, 107, 111, 0.98, s),
      s === 0
        ? [printedPage(id, 262, 110, 0.82, "form", 4), label(260, 63, "Contrat", cold)]
        : s === 1
          ? [
              coins(id, 250, 129, 1.12, 6),
              stream(164, 109, 212, 109, forest),
              label(251, 72, "Rémunération", cold),
            ]
          : [
              panel(id, 213, 85, 84, 55, "cream"),
              stroke("M221 102h60m-60 11h50m-50 12h48", "#a3a47d", 1.6),
              label(254, 70, "Organisation", cold),
            ],
    ],
  },
  editionStrikeDialogue: {
    foot: [
      "L’arrêt du travail est collectif",
      "Le collectif porte des revendications",
      "La discussion peut chercher une issue",
    ],
    draw: (s, id) => [
      headProfile(id, 97, 115, 0.82, 0),
      headProfile(id, 253, 115, 0.82, s === 2 ? 1 : 0),
      s === 0
        ? [
            stroke("M140 89l82 48m0-48-82 48", "#aa8655", 1.78),
            label(178, 64, "Arrêt collectif", heat),
          ]
        : s === 1
          ? [printedPage(id, 179, 115, 0.54, "form", 4), label(180, 61, "Revendications", cold)]
          : [
              stream(147, 98, 209, 98, forest),
              stream(209, 125, 147, 125, heat),
              label(180, 62, "Dialogue", cold),
            ],
    ],
  },
  detailPayslipFlow: {
    foot: [
      "Le brut précède certaines retenues",
      "Des cotisations changent le montant",
      "Le bulletin distingue le net avant impôt",
      "Le net à payer indique la somme versée",
    ],
    draw: (s, id) => [
      printedPage(id, 109, 112, 1.01, "form", s + 2),
      panel(id, 198, 63, 106, 104, "cream"),
      stroke("M209 140h80m-80-22h80m-80-21h80", "#a49570", 1.3),
      surface(id, `M219 ${88 + s * 15}h60v17h-60Z`, s === 0 ? "copper" : "glass", 0.88),
      label(251, 159, ["Brut", "Cotisations", "Net", "Versé"][s]!, cold),
    ],
  },
  editionRemoteWork: {
    foot: [
      "Certaines tâches s’effectuent hors site",
      "Horaires, lieux et outils s’organisent",
      "Le temps et les droits restent encadrés",
    ],
    draw: (s, id) => [
      dwelling(id, 106, 107, 0.9, true),
      workDesk(id, 256, 110, 0.84, s),
      s === 0
        ? [stroke("M162 100h48", "#84a088", 1.6, "4 3"), label(254, 58, "Hors site", cold)]
        : s === 1
          ? [
              panel(id, 157, 65, 47, 32, "cream"),
              stroke("M166 79h27m-27 6h25", "#9a9771", 1.42),
              label(251, 59, "Cadre", cold),
            ]
          : [printedPage(id, 179, 116, 0.51, "form", 4), label(250, 59, "Droits", cold)],
    ],
  },
} satisfies Record<string, Study>;
