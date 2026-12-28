import { specimen, motion, flow, trace, transfer } from "../atlas/Parts";
import { block, fillPath, label, moved, oval, stroke } from "../../detail100/plate";
import { pin } from "../material";
import { cold, dark, gold, grounding, heat, link, paint, surface, naturalistPlate } from "./plate";

function antenna(id: string, x: number, y: number, scale: number) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 33, 23),
      surface(id, "M-13 30L-4-18h8l10 48Z", "iron"),
      stroke("M-12 24l21-18-19 6 17-17-13 4", "#b5baa0", 0.9),
      surface(id, "M-24-14q22 10 41-15l8-5q-5 24-19 29-19 6-30-9Z", "steel"),
      stroke("M-10-12l16-15m-4 5 7-5", dark, 1.2),
    ],
    scale,
  );
}

const adsb = naturalistPlate(
  ["Calculer à bord", "Diffuser un message", "Afficher une trace"],
  [
    "Des signaux de navigation arrivent",
    "L’avion émet sa position par radio",
    "Les points proviennent de messages",
  ],
  (s, id) => [
    specimen("avion", 54, 54, 192, 132),
    ...(s === 0
      ? [
          ...[
            [62, 63],
            [191, 55],
            [286, 70],
          ].map(([x, y]) =>
            moved(x!, y!, [
              surface(id, "M-6-5h12v10H-6Z", "steel"),
              surface(id, "M-20-4h13v8h-13Zm28 0h13v8H8Z", "glass"),
              stroke("M-17-3v6m4-6v6m24-6v6m4-6v6", "#658076", 0.8),
              oval(1, -1, 2.35, 2.35, "#d1b480", "#8b7654"),
            ]),
          ),
          flow("M62 69l110 38m19-44-13 44m107-33-101 33", cold, 1.8),
          pin(178, 106, cold),
          link(260, 169, "Récepteur", "M252 157l-70-46", cold),
        ]
      : s === 1
        ? [
            antenna(id, 283, 144, 0.89),
            stroke(
              "M184 126q8 20 24 21m-5-27q12 20 29 24m-10-31q12 21 27 25m-7-31q11 15 23 23",
              cold,
              2.25,
            ),
            transfer(211, 106, 261, 106),
            link(146, 77, "Message radio", "M149 82l35 25", cold),
          ]
        : [
            antenna(id, 66, 138, 0.92),
            surface(id, "M230 68l15-11h79l13 11v78l-8 9h-99Z", "iron"),
            block(239, 77, 85, 58, paint(id, "glass"), dark, 2),
            trace("M245 125l11-12 14-5 20-16 26-8", cold, 1.9),
            ...[
              [253, 116],
              [276, 105],
              [294, 92],
            ].map(([x, y]) => pin(x!, y!, cold)),
            stroke("M245 140h69m-46 6h21", "#b1b8a0", 1.11),
            transfer(95, 154, 158, 154),
            link(193, 62, "Trace", "M203 68l51 47", cold),
          ]),
  ],
);

const recorders = naturalistPlate(
  ["Sons du poste de pilotage", "Paramètres de vol", "Relire les mémoires"],
  ["Le CVR conserve des sons", "Le FDR conserve des mesures", "Rapprocher des sources distinctes"],
  (s, id) => [
    specimen(s === 2 ? "memoire" : "enregistreur", s === 2 ? 15 : 186, 51, 160, 119),
    s !== 2 && label(265, 179, s === 0 ? "CVR" : "FDR", dark),
    ...(s === 0
      ? [
          block(34, 83, 115, 56, paint(id, "iron"), dark, 5),
          trace(
            "M42 112h14l4-9 5 17 5-24 6 31 5-16 7 11 6-19 4 16 6-4 6 7 8-11 5 7h17",
            "#ead1a2",
            1.45,
          ),
          transfer(153, 108, 186, 108, heat),
          label(95, 71, "Sons", heat),
        ]
      : s === 1
        ? [
            block(34, 82, 117, 57, paint(id, "glass"), dark, 5),
            stroke("M45 127V93m0 34h94m-90-11q29 7 44-13l18-1 23-8", cold, 1.4),
            trace("M52 119l17-4 14 2 15-3 17 3 19-4", heat, 1.35),
            transfer(151, 113, 185, 113, cold),
            label(93, 68, "Paramètres", cold),
          ]
        : [
            block(206, 66, 118, 90, paint(id, "iron"), dark, 6),
            block(215, 75, 100, 67, paint(id, "glass"), dark, 2),
            stroke("M224 97h16l4-7 5 14 7-11 6 3h45", heat, 1.5),
            trace("M223 128q19-15 41-12t43-6", cold, 1.5),
            stroke("M235 80v55m24-55v55m24-55v55m24-55v55", "#8ea599", 0.7),
            transfer(173, 112, 203, 112, heat),
            link(112, 60, "Mémoires", "M114 66l-15 35", gold),
          ]),
  ],
);

const scooper = naturalistPlate(
  ["L’amphibie touche l’eau", "Une écope s’ouvre sous la coque", "La charge reste en soute"],
  [
    "La coque glisse sur l’eau",
    "L’eau entre sous le mouvement",
    "La soute emmène l’eau recueillie",
  ],
  (s) => [
    <g key="hull" transform={s === 2 ? "translate(0 -29)" : undefined}>
      <g className={s === 2 ? motion.rise : undefined}>
        {specimen("amphibie", 38, 55, 284, 137)}
        {s > 0 && (
          <rect
            x={141}
            y={128}
            width={81}
            height={15}
            rx="4"
            fill="#3099c6"
            stroke="#17465c"
            opacity={0.88}
          />
        )}
      </g>
    </g>,
    <path
      key="water"
      d="M17 148q33-5 66 0t66 0t66 0t66 0t62 0v30H17Z"
      fill="#d9eff5"
      fillOpacity=".85"
    />,
    flow("M342 158Q286 152 228 162T93 162L19 163", cold, 2),
    s === 0 && [transfer(38, 53, 102, 53), link(72, 113, "Coque", "M74 118l50 23", gold)],
    s === 1 && [
      fillPath("M168 147h15v9l12 5h-20Z", "#cc8743", dark, 1.5),
      transfer(218, 161, 190, 159, cold),
      transfer(178, 157, 178, 132, cold),
      link(269, 187, "Écope", "M242 177l-50-19", cold),
    ],
    s === 2 && [link(98, 75, "Soute", "M110 82l52 23", cold), transfer(279, 100, 324, 74)],
  ],
);

export const airframePlates = { adsb, recorders, scooper };
