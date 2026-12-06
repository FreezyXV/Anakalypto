import { Arrow } from "../../DrawingPrimitives";
import { block, fillPath, label, moved, oval, stroke } from "../../detail100/plate";
import { windTriangle, inertialBiasDisplacement } from "@/lib/lesson-visuals/aeronautics-models";
import {
  cold,
  dark,
  fastener,
  forest,
  heat,
  link,
  naturalistPlate,
  paint,
  stream,
  surface,
} from "../transport/plate";
import { aircraft, aircraftTop } from "./aircraft";

function chartTerrain(id: string) {
  return [
    surface(id, "M24 65l304-11 8 111-305 17Z", "cream", 1.3),
    fillPath(
      "M26 70l86-2 30 33-43 19-64-17Zm154-5 80-5 47 24-37 33-54-12Zm-66 89 33-41 81 20 33 32-132 10Z",
      "#c0cdb7",
      "#92a98f",
      1,
    ),
    stroke("M37 118q49-36 110-24t81 14 95-28m-287 44q51-37 113-20t80 15 96-29", "#e9eeee", 2),
    stroke("M26 149q53-41 102-23t83 22 89-24l31-5", "#88abbb", 3.3),
    stroke("M29 78l80 89m-63 7 246-100m-139 1 43 90m-17 1 130-48", "#fff8e9", 1.85),
    ...[73, 123, 173, 223, 273, 323].map((x) => stroke(`M${x} 65v103`, "#a6b0a7", 0.92, "2 4")),
    ...[80, 107, 134, 160].map((y) => stroke(`M31 ${y}h292`, "#a6b0a7", 0.92, "2 4")),
    stroke("M42 166v-22m-4 5 4-6 4 6", "#596e77", 1.45),
  ];
}

const round = (n: number) => Math.round(n * 100) / 100;
const reckoning = naturalistPlate(
  ["Sans vent", "Vent de travers", "Orienter le nez"],
  [],
  (step, id) => {
    const f = windTriangle(178, step === 0 ? 0 : 60, step === 2);
    const o = { x: 77, y: step === 2 ? 140 : 84 };
    const end = { x: round(o.x + f.air.x), y: round(o.y + f.air.y) };
    const result = { x: round(o.x + f.ground.x), y: round(o.y + f.ground.y) };
    return [
      chartTerrain(id),
      stroke(`M${o.x} ${o.y}H312`, "#6e827b", 1.25, "4 4"),
      <Arrow key="air" x1={o.x} y1={o.y} x2={end.x} y2={end.y} width={3.7} color={cold} />,
      step > 0 && [
        <Arrow
          key="wind"
          x1={end.x}
          y1={end.y}
          x2={result.x}
          y2={result.y}
          width={3}
          color={heat}
        />,
        <Arrow
          key="ground"
          x1={o.x}
          y1={o.y}
          x2={result.x}
          y2={result.y}
          width={2.2}
          dashed
          color={forest}
        />,
        link(293, 178, "Vent", step === 2 ? "M290 165l-28-63" : "M286 166l-29-35", heat),
      ],
      aircraftTop(
        id,
        126,
        o.y + (f.air.y / f.air.x) * 49,
        0.42,
        90 + (Math.atan2(f.air.y, f.air.x) * 180) / Math.PI,
        true,
      ),
      oval(o.x, o.y, 4, 4, cold, "#f7f8f2", 1.3),
      step !== 0 && label(145, 193, "Route au sol", forest),
    ];
  },
);

function avionics(id: string) {
  return [
    surface(id, "M82 88l21-18h155l20 18v69l-20 19H82Z", "iron", 1.5),
    surface(id, "M87 90h172v71H87Z", "steel", 1.2),
    fillPath("M101 99h144v51H101Z", "#446c5b", "#234c45", 1.15),
    stroke("M104 108h133m-130 36h129m-114-41V148m23-44v44m39-46v46m36-46v46", "#b8b68c", 1.03),
    ...[107, 151, 195].map((x, i) => [
      surface(id, `M${x} 114h28v23h-28Z`, i === 1 ? "iron" : "soot", 1),
      stroke(`M${x + 4} 118h19m-19 4h19m-17 6h12`, "#a3b3ad", 0.9),
      ...[4, 10, 16, 22].map((d) => stroke(`M${x + d} 111v4m0 22v4`, "#d4bd7a", 1.4)),
    ]),
    ...[
      [92, 95],
      [247, 95],
      [93, 156],
      [246, 156],
      [270, 97],
      [270, 147],
    ].flatMap(([x, y]) => fastener(x!, y!, 2.65)),
    stroke("M262 101v48m3-46v44m-162-71h151m6 83 11-11", "#c6d6df", 1.1),
  ];
}
function satellite(id: string, x: number, y: number) {
  return moved(
    x,
    y,
    [
      surface(id, "M-17-12h34v27h-34Z", "steel", 1.2),
      surface(id, "M-44-11l21 2v22l-21-2ZM44-11l-21 2v22l21-2Z", "iron", 1.1),
      stroke("M-44-3l20 2m-20 3 20 2m49-5 19-2m-19 7 19-2m-59-2h10m27 0h9", "#add3e1", 1.12),
      oval(0, 0, 10, 8, paint(id, "copper"), dark, 1.1),
      oval(1, -1, 5, 4, paint(id, "steel"), "#7894a4", 0.65),
    ],
    0.83,
  );
}

const inertial = naturalistPlate(
  ["Mesurer à bord", "Accumuler une erreur", "Combiner les sources"],
  [],
  (s, id) => {
    if (s === 0)
      return [
        avionics(id),
        stream(167, 118, 167, 61, forest),
        stream(167, 118, 246, 118, cold),
        stream(167, 118, 121, 148, heat),
        link(296, 76, "Capteurs", "M278 80l-50 37", cold),
      ];
    const estimate = Array.from({ length: 20 }, (_, i) => {
      const t = i / 19;
      return `${i ? "L" : "M"}${round(54 + 246 * t)} ${round(136 - 46 * t + inertialBiasDisplacement(75, t))}`;
    }).join("");
    return [
      chartTerrain(id),
      stroke("M54 136L300 90", cold, 2.4, "5 4"),
      stroke(estimate, heat, 2.7),
      aircraftTop(id, 300, 90, 0.32, 79, true),
      s === 1 && [
        oval(300, 127.5, 4, 4, heat, "#fff", 1.35),
        link(280, 187, "Estimation", "M288 172l12-43", heat),
        link(164, 55, "Référence", "M167 61l16 52", cold),
      ],
      s === 2 && [
        satellite(id, 93, 69),
        stroke("M119 77l160 12", forest, 1.4, "4 4"),
        stream(300, 128, 300, 102, forest),
        link(251, 187, "Recalage", "M264 172l33-52", forest),
      ],
    ];
  },
);

const tcas = naturalistPlate(
  ["Interroger et recevoir", "Alerter sur le trafic", "Coordonner les avis"],
  [],
  (s, id) => [
    stroke("M31 63h300M31 103h300M31 151h300", "#aabbc5", 1.2, "5 5"),
    ...[64, 104, 151].map((y) => stroke(`M30 ${y - 4}v8m299-8v8`, "#8a9ba8", 1.05)),
    aircraft(id, 91, 104, 0.58, 0, "airliner"),
    moved(271, 104, [
      <g key="countertraffic" transform="scale(-1 1)">
        {aircraft(id, 0, 0, 0.58)}
      </g>,
    ]),
    s === 0 && [
      stroke("M136 94h86M222 119h-86", cold, 1.8, "3 3"),
      stream(179, 94, 219, 94, cold),
      stream(179, 119, 138, 119, heat),
      link(178, 72, "Radio", "M176 76v12", cold),
    ],
    s === 1 && [
      fillPath("M174 81l16 36h-32Z", "#f6d29b", "#9a6543", 1.45),
      stroke("M174 92v13m0 3v2", "#72503e", 2.4),
      stroke("M227 78h82v53h-82Z", heat, 1.7, "4 4"),
      label(168, 175, "Trafic signalé", heat),
    ],
    s === 2 && [
      stroke("M125 95Q176 93 214 55", forest, 2.55),
      stroke("M234 113q-50 7-88 40", cold, 2.55),
      stream(184, 78, 214, 55, forest),
      stream(174, 132, 147, 153, cold),
      label(252, 60, "Monter", forest),
      label(110, 176, "Descendre", cold),
    ],
  ],
);

const airrates = naturalistPlate(
  ["Compter les accidents", "Compter les départs", "Calculer un taux"],
  [],
  (s, id) => [
    s === 0 && [
      label(178, 62, "95 accidents", dark),
      ...Array.from({ length: 95 }, (_, i) =>
        oval(
          48 + (i % 19) * 14.6,
          79 + Math.floor(i / 19) * 14,
          3.8,
          3.5,
          i < 10 ? "#ba584a" : "#688fa2",
          i < 10 ? "#853b30" : "#476d83",
          0.8,
        ),
      ),
      oval(96, 167, 4.6, 4.4, "#ba584a", "#853b30"),
      label(193, 173, "dont 10 mortels", heat),
    ],
    s === 1 && [
      ...[74, 180, 286].map((x, i) => aircraft(id, x, 92 + (i % 2) * 4, 0.42, 0, "airliner")),
      stroke("M34 123h291", "#9bb2bf", 1.3),
      <text
        key="count"
        x="180"
        y="156"
        fontSize="33"
        fontWeight="700"
        fill={dark}
        textAnchor="middle"
      >
        37,09 millions
      </text>,
      label(181, 181, "de départs", cold),
    ],
    s === 2 && [
      block(33, 65, 123, 84, paint(id, "steel"), dark, 4),
      stroke("M49 103h88", "#5c7688", 1.75),
      label(94, 92, "95", dark),
      label(94, 125, "37,09", dark),
      label(179, 108, "≈", dark),
      <text
        key="rate"
        x="260"
        y="115"
        fontSize="40"
        fontWeight="700"
        fill={dark}
        textAnchor="middle"
      >
        2,56
      </text>,
      label(180, 168, "accidents par million de départs", dark),
    ],
  ],
);
export const navigationPlates = { reckoning, inertial, tcas, airrates };
