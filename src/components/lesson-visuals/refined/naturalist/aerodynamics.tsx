import { flow, motion, shift, trace, transfer } from "../atlas/Parts";
import { Arrow } from "../../DrawingPrimitives";
import { arrow, fillPath, label, layers, moved, oval, stroke } from "../../detail100/plate";
import { glideForces, machAngle } from "@/lib/lesson-visuals/aeronautics-models";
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
import { aircraft } from "./aircraft";

function testProfile(id: string) {
  return [
    surface(id, "M75 132q28-30 70-32 58-2 144 32-107 22-214 0Z", "steel", 1.7),
    surface(id, "M83 132q33-23 74-23 51 3 115 24-89 16-189-1Z", "cream", 1.05),
    stroke("M91 130q77-14 168 5m-115-19-3 21m17-21-2 22m66-12-2 11", "#647b8b", 1.08),
    stroke("M83 128q30-22 64-24l39 3", "#fff7e2", 1.65),
    ...[107, 128, 168, 190, 210, 232, 248].map((x, i) =>
      oval(x, 132 + (i % 3) * 1.3, 1.25, 1.05, "#d9e3ea", "#658092"),
    ),
  ];
}

const boundary = naturalistPlate(
  ["Près de la paroi", "Couches ordonnées", "Fluctuations et mélange"],
  [],
  (step, id) => [
    surface(id, "M32 146l22-10h248l25 10v24H32Z", "steel", 1.35),
    surface(id, "M33 148h293v22H33Z", "iron", 1),
    stroke("M41 154h277m-251-6v21m74-21v21m76-21v21m69-21v21", "#9fb3be", 1.1),
    ...[48, 87, 127, 162, 200, 234, 276, 311].flatMap((x) => fastener(x, 159, 1.6)),
    fillPath("M57 137Q155 98 317 68V137Z", "#d6eaf1", "#7096aa", 1.18),
    stroke("M57 136Q159 99 317 68", cold, 1.5, "4 4"),
    ...[129, 114, 96, 72].map((y, i) =>
      transfer(241, y, 241 + (step === 2 ? [41, 54, 64, 76] : [16, 33, 56, 76])[i]!, y, cold),
    ),
    step === 1 &&
      [0, 1, 2, 3].map((i) =>
        flow(`M62 ${131 - i * 3}q64 ${-11 - i * 4} 148 ${-19 - i * 8}`, cold, 1.22),
      ),
    step === 2 &&
      [0, 1, 2].map((i) =>
        flow(`M65 ${131 - i * 4}q18-17 30-7t22-6t26-12t29-6t31-9`, "#427d96", 1.44),
      ),
    link(87, 65, "Couche limite", "M99 73l41 36", cold),
    link(94, 187, "Paroi", "M100 178l22-14", dark),
  ],
);
const sonicboom = naturalistPlate(["Mach 0,5", "Mach 1", "Mach 2"], [], (step, id) => {
  const mach = [0.5, 1, 2][step]!;
  const size = 19,
    x = 255,
    y = 109;
  const spread = step === 2 ? 130 * Math.tan(machAngle(2)) : 0;
  return [
    step === 2 &&
      fillPath(`M125 ${y - spread}L255 109 125 ${y + spread}Z`, "#dcebf1", "#86a9bd", 1),
    ...[4, 3, 2, 1].map((age) => [
      <g key="front" style={{ animationDelay: (4 - age) * -0.44 + "s" }} className={motion.wave}>
        {oval(
          x - mach * size * age,
          y,
          age * size,
          age * size,
          "none",
          age === 1 ? "#5f90ae" : "#8caebb",
          age === 1 ? 1.7 : 1.15,
        )}
      </g>,
      oval(x - mach * size * age, y, 2, 2, "#597c92", "#edf4f5"),
    ]),
    step === 2 && stroke(`M125 ${y - spread}L255 109 125 ${y + spread}`, heat, 2.1),
    aircraft(id, 253, 108, 0.27, 0, "light"),
    stream(276, 109, 325, 109, cold),
    step === 2
      ? link(80, 174, "Cône de Mach", "M112 172l26-4", heat)
      : link(87, 177, "Fronts d’onde", "M90 164l34-29", cold),
  ];
});
export const glideScene = (airliner = false) =>
  naturalistPlate(
    ["Trajectoire descendante", "Équilibre des forces", "Distance et hauteur"],
    [],
    (step, id) => {
      const f = glideForces(3, 63);
      const origin = { x: 170, y: 99 };
      const round = (n: number) => Math.round(n * 100) / 100;
      return [
        fillPath("M30 183l41-15 25 4 35-10 54 14 42-4 55 7 47-8v17H30Z", "#e0e9df", "#a4b7a8", 1),
        stroke("M39 184l55-5 38-9 49 12 49-6 38 7 48-7", "#b8c5a6", 1.15),
        flow("M55 60L313 146", "#387a9e", 1.85),
        <g key="descent" className={step === 0 ? motion.arrive : undefined}>
          {aircraft(
            id,
            172,
            99,
            airliner ? 0.68 : 0.75,
            (Math.atan(1 / 3) * 180) / Math.PI,
            airliner ? "airliner" : "glider",
          )}
        </g>,
        step === 0 && [
          stream(244, 124, 305, 144, cold),
          link(85, 143, airliner ? "Moteurs arrêtés" : "Vol sans moteur", "M102 131l40-26", cold),
        ],
        step === 1 && [
          <Arrow
            key="lift"
            x1={origin.x}
            y1={origin.y}
            x2={round(origin.x + f.lift.x)}
            y2={round(origin.y + f.lift.y)}
            color={forest}
          />,
          <Arrow
            key="drag"
            x1={origin.x}
            y1={origin.y}
            x2={round(origin.x + f.drag.x)}
            y2={round(origin.y + f.drag.y)}
            color={heat}
          />,
          arrow(170, 99, 170, 162, dark),
          label(226, 49, "Portance", forest),
          label(93, 92, "Traînée", heat),
          label(211, 167, "Poids", dark),
        ],
        step === 2 && [
          trace("M55 60H313V146m-11-86v11h11", dark, 1.5),
          label(155, 52, "Distance : 3", cold),
          label(316, 113, "1", dark),
        ],
      ];
    },
  );
const glider = glideScene();
const transonic = naturalistPlate(
  ["Sous Mach 1", "Poche supersonique", "Choc et séparation"],
  [],
  (step, id) => [
    ...[0, 1, 2, 3].map((i) =>
      flow(
        `M26 ${86 - i * 10}Q131 ${48 - i * 10} 213 ${73 - i * 8}T334 ${91 - i * 7}`,
        "#709caf",
        i === 0 ? 1.7 : 1.15,
      ),
    ),
    step > 0 && fillPath("M109 106Q157 62 226 91V120Q169 103 109 106Z", "#f0c593", "#bd946c", 1.05),
    testProfile(id),
    step > 0 && [stroke("M226 81v44", heat, 2.7), link(281, 57, "Choc", "M267 62l-39 21", heat)],
    step === 0 && link(193, 170, "Profil d’aile", "M197 158l-10-18", cold),
    step === 2 && flow("M230 105q15-15 28-7t20 4 26 3m-65 3q15-5 25 8t37 1", "#b67450", 1.65),
    stream(29, 142, 71, 142, cold),
    stream(290, 144, 332, 147, cold),
  ],
);
const turbulence = naturalistPlate(
  ["Chauffage du sol", "Relief et obstacles", "Cisaillement"],
  [],
  (s, id) => [
    s === 0 && [
      surface(id, "M28 153l56-10 36-2 43 2 53-2 56 5 57-3v26H28Z", "cream"),
      fillPath("M28 158l62-5 77-1 52 3 110 0v10H28Z", "#9f835a", "none"),
      stroke("M37 163l44-6m19 4 39-2m41 1 38 2m25-4 62 1", "#dcb78c", 1.06),
      oval(63, 66, 21, 21, paint(id, "copper"), "#a67149", 1.2),
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
        stroke(
          `M${63 + 25 * Math.cos(i * 0.785)} ${66 + 25 * Math.sin(i * 0.785)}l${7 * Math.cos(i * 0.785)} ${7 * Math.sin(i * 0.785)}`,
          "#bd894f",
          1.6,
        ),
      ),
      shift(aircraft(id, 236, 99, 0.39, 7, "light"), -20, 14),
      transfer(124, 143, 124, 62, heat),
      transfer(147, 142, 152, 83, heat),
      flow("M125 71q44-31 92-8m18 59q-51 26-80 17", cold, 1.65),
      label(213, 52, "Convection", heat),
    ],
    s === 1 && [
      fillPath("M22 168L92 83l38 31 32 54h166v18H22Z", "#899e8f", "#536e6a", 1.45),
      fillPath("M62 119l30-36 38 31 32 54-41-22-20 1-12-37Z", "#c0c5ae", "#8da192", 1),
      stroke("M31 168l48-41m33 23-14-33m27 28 14 10m-104 23h288", "#b9c9ad", 1.05),
      flow("M18 98Q95 37 151 92t84 0 99 17M21 117q75-65 131-3t83 0 97 14", cold, 1.55),
      flow("M166 151q22-23 33-1t-17 11q-5-8 5-8", "#618ba0", 1.7),
      aircraft(id, 245, 118, 0.38, 7, "airliner"),
      label(241, 62, "Sous le vent", cold),
    ],
    s === 2 && [
      fillPath("M28 61h307v42H28Z", "#dceaf2", "#7c9eae", 1),
      fillPath("M28 118h307v46H28Z", "#ece5d7", "#a78b6d", 1),
      ...[71, 90].map((y) => transfer(49, y, 171, y, cold)),
      ...[131, 149].map((y) => transfer(49, y, 110, y, heat)),
      stroke("M33 107q15-7 29 2t28 1 29-1 28 1 28-1 29 1 30-1 28 2 28-1 24 0", "#8995a8", 1.48),
      aircraft(id, 247, 110, 0.46, -5, "airliner"),
      link(244, 190, "Zone de cisaillement", "M247 178l13-60", heat),
    ],
  ],
);
function instrument(
  id: string,
  x: number,
  y: number,
  r: number,
  type: number,
  active = true,
  step = 0,
) {
  const horizon = type === 1;
  const clips = `${id}-horizon-${x}-${y}`;
  const bank = step === 1 ? -24 : 0;
  const pitch = step === 2 ? r * 0.29 : 0;
  return moved(x, y, [
    oval(0, 0, r + 5, r + 5, paint(id, "iron"), dark, 1.55),
    oval(0, 0, r + 1.6, r + 1.6, "#657a8b", "#9eb2be", 1.08),
    oval(0, 0, r - 1, r - 1, paint(id, "soot"), "#233745", 0.9),
    ...[0, 1, 2, 3].flatMap((i) =>
      fastener(
        (r + 2) * Math.cos(0.785 + (i * Math.PI) / 2),
        (r + 2) * Math.sin(0.785 + (i * Math.PI) / 2),
        r > 40 ? 2.45 : 1.55,
      ),
    ),
    horizon && [
      <defs key="clip">
        <clipPath id={clips}>
          <circle r={r - 3} />
        </clipPath>
      </defs>,
      <g key="horizon" clipPath={`url(#${clips})`}>
        <g transform={`rotate(${bank}) translate(0 ${pitch})`}>
          <g
            className={step === 1 ? motion.roll : step === 2 ? motion.climb : undefined}
            style={{ "--pitch": pitch + "px" } as React.CSSProperties}
          >
            <rect x={-2 * r} y={-2 * r} width={4 * r} height={2 * r} fill="#6797b7" />
            <rect x={-2 * r} y="0" width={4 * r} height={2 * r} fill="#a87e5d" />
            {stroke(`M${-2 * r} 0H${2 * r}`, "#f7f4e3", r > 40 ? 2.35 : 1.45)}
            {layers(
              [-2, -1, 1, 2].map((n) =>
                stroke(
                  `M${-r * (n % 2 ? 0.19 : 0.25)} ${n * r * 0.19}h${r * (n % 2 ? 0.38 : 0.5)}`,
                  "#ffeac9",
                  r > 40 ? 1.6 : 1,
                ),
              ),
            )}
          </g>
        </g>
      </g>,
    ],
    ...Array.from({ length: 24 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 15})`}>
        {stroke(
          `M0 ${-r + 3}v${i % 3 === 0 ? r * 0.105 : r * 0.064}`,
          active ? "#e1eaf0" : "#93a4ad",
          i % 3 === 0 ? 1.45 : 0.83,
        )}
      </g>
    )),
    horizon
      ? [
          stroke(
            `M${-r * 0.52} 0h${r * 0.31}l${r * 0.21} ${r * 0.13} ${r * 0.21} ${-r * 0.13}h${r * 0.31}`,
            "#ffdf84",
            r > 40 ? 3.4 : 2.1,
          ),
          fillPath(
            `M${-r * 0.07} ${-r * 0.77}L0 ${-r * 0.89} ${r * 0.07} ${-r * 0.77}Z`,
            "#f8f2d4",
          ),
        ]
      : [
          stroke(
            type === 3
              ? `M${-r * 0.52} 0H${r * 0.52}M0 0l${-r * 0.32} ${-r * 0.31}`
              : `M0 0l${r * (type === 5 ? 0.56 : 0.35)} ${-r * (type === 5 ? 0.14 : 0.55)}`,
            active ? "#ffdb85" : "#b3c1c6",
            2.5,
          ),
          type === 2 && stroke(`M0 0l${-r * 0.38} ${-r * 0.15}`, "#f1f0e2", 1.6),
        ],
    oval(0, 0, r > 40 ? 3.15 : 2.25, r > 40 ? 3.15 : 2.25, "#ead197", "#837251", 0.86),
  ]);
}
const sixpack = naturalistPlate(
  ["Pressions de l’air", "Références gyroscopiques", "Croiser les informations"],
  [],
  (s, id) => [
    surface(id, "M18 45h324v150H18Z", "iron", 1.35),
    stroke("M21 49h318m-318 141h318M29 81h302M29 154h302", "#9fb3be", 1.05),
    ...[
      [28, 57],
      [332, 57],
      [28, 185],
      [332, 185],
    ].flatMap(([x, y]) => fastener(x!, y!, 2.55)),
    ...["Vitesse", "Assiette", "Altitude", "Virage", "Cap", "Var. alt."].map((name, i) => {
      const x = 75 + (i % 3) * 105;
      const y = i < 3 ? 86 : 157;
      const active = s === 2 || (s === 0 ? [0, 2, 5] : [1, 3, 4]).includes(i);
      return [
        instrument(id, x, y, 20, i, active),
        fillPath(`M${x - 42} ${y + 24}h84v17h-84Z`, "#edf2f4", "#8296a3", 0.7),
        label(x, y + 38, name, dark),
        active && (
          <g key="active" className={motion.pulse}>
            {oval(x + 34, y - 12, 3, 3, "#f2c578", "#745c3d", 0.8)}
          </g>
        ),
      ];
    }),
  ],
);
const attitude = naturalistPlate(["À plat", "Incliné à droite", "Nez relevé"], [], (s, id) => [
  surface(id, "M77 62l13-14h176l15 16v110H77Z", "iron", 1.65),
  stroke("M85 65l11-11h164m-175 114h186", "#a2b9c9", 1.35),
  ...[
    [90, 63],
    [269, 63],
    [90, 163],
    [269, 163],
  ].flatMap(([x, y]) => fastener(x!, y!, 3)),
  instrument(id, 179, 111, 55, 1, true, s),
  link(
    286,
    107,
    "Horizon",
    s === 1 ? "M273 110l-44-11" : s === 2 ? "M273 112l-43 13" : "M273 110l-44 1",
    cold,
  ),
  link(84, 185, "Avion témoin", "M131 181l35-62", dark),
]);
export const aerodynamicPlates = {
  boundary,
  sonicboom,
  glide: glider,
  transonic,
  turbulence,
  sixpack,
  attitude,
};
