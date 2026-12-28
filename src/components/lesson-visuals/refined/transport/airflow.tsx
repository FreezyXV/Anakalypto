import { flow, motion, shift, specimen, point, transfer } from "../atlas/Parts";
import { arrow, label, layers, oval, stroke } from "../../detail100/plate";
import { clip } from "../material";
import {
  cold,
  dark,
  fastener,
  forest,
  gold,
  grounding,
  heat,
  link,
  paint,
  rotor,
  stream,
  surface,
  naturalistPlate,
} from "./plate";

const sectionOutline =
  "M97 130C123 104 151 99 180 106Q219 114 276 135Q224 136 193 142Q132 146 97 130Z";
function airfoil(id: string, angle: number, marker = false) {
  return [
    <path
      key="profile-shell"
      data-airfoil={marker ? "lift" : undefined}
      d={sectionOutline}
      transform={`rotate(${angle} 180 125)`}
      fill={paint(id, "steel")}
      stroke={dark}
      strokeWidth="1.45"
    />,
    <g key="profile-cut" transform={`rotate(${angle} 180 125)`}>
      {surface(id, "M102 129q24-18 50-17h39q30 6 76 21-55 1-87 5-49 3-78-9Z", "cream", 0.82)}
      {stroke("M110 128q32-4 64-5t82 10m-91-25v31m16-31v31m-24-31-8 29", "#7e8d7f", 1.01)}
      {layers(
        [122, 137, 154, 168, 181, 203, 222, 239].map((x, i) =>
          oval(x, 129 + (i % 3) * 1.25, 2.1, 1.08, "#b3aa8e", "#7c8475"),
        ),
      )}
      {stroke("M101 127q35-25 76-19l59 17", "#fff5db", 1.35)}
      {stroke("M121 135q76 9 134-1M155 114q6 12 0 23m15-25v24m12-21v21m6-19v18", "#566c77", 0.86)}
      {stroke("M166 119h18m-18 7h17", "#ac845d", 1.4)}
      {layers(
        [111, 130, 151, 196, 218, 241].map((x, i) =>
          oval(x, 132 + Math.min(i, 2), 1.15, 0.8, "#e5eced", "#627886"),
        ),
      )}
    </g>,
  ];
}

export const liftScene = (focus: "portance" | "decrochage" = "portance") =>
  naturalistPlate(
    ["Écoulement attaché", "Incidence accrue", "Décrochage"],
    ["Air dévié vers le bas", "L’effort aérodynamique change", "L’air se sépare du profil"],
    (s, id) => [
      ...[
        `M23 63h71q96 ${-38 - s * 2} 236 30`,
        s === 2
          ? "M22 100h54q46-1 81-43t97 27l75 16"
          : `M22 101h55q39 -1 64 ${-16 - s * 10}t78 ${21 + s * 10}q43 31 109 40`,
        `M23 157h61q106 37 248 ${9 + s * 1.6}`,
      ].map((d, i) => flow(d, cold, i === 1 ? 2.45 : 1.55)),
      ...airfoil(id, s * 7, true),
      s === 2 && [
        stroke(
          "M207 74c11-10 39 7 28 17-11 11-27-4-16-9m24 13c18-12 36 7 24 16-11 7-21-5-13-9m17 18c13-8 33 0 25 6",
          cold,
          1.55,
        ),
        link(280, 54, "Décollement", "M283 61l-51 26", cold),
      ],
      arrow(24, 101, 64, 101, cold),
      arrow(181, 101, 181, [62, 52, 84][s]!, forest),
      s !== 2 && label(183, 54, "Portance", forest),
      focus === "decrochage" && s === 0 && link(256, 169, "Air attaché", "M248 157l-36-17", cold),
      focus === "decrochage" &&
        s === 1 &&
        link(257, 164, "Plus d’incidence", "M246 152l-37-15", heat),
      focus === "decrochage" &&
        s === 2 &&
        stroke("M220 88q17 8 25 0m-24 13q17 9 31-4m-18 17q18 5 31-5", "#b9815d", 1.65),
      arrow(303, 166, 337, 174, cold),
    ],
  );

const lift = liftScene();

const windtunnel = naturalistPlate(
  ["Faire circuler l’air", "Mesurer des efforts", "Observer l’écoulement"],
  ["Le montage reste fixe", "Le support transmet les efforts", "Les traceurs suivent l’air"],
  (s, id) => [
    grounding(id, 179, 174, 151),
    surface(id, "M21 68h60l36 21h130l37-21h40v74h-42l-37-15H118l-35 15H21Z", "steel"),
    surface(id, "M21 68l17-14h57l34 19h123l36-19h49l-13 14h-40l-37 21H117L81 68Z", "cream", 0.95),
    surface(id, "M324 68l13-14v74l-13 14Z", "iron"),
    surface(id, "M31 80h47l36 19h137l37-19h26v51h-25l-39-15H113l-36 15H31Z", "glass", 1),
    ...[42, 50, 59, 68].map((x) => stroke(`M${x} 82v48`, "#608378", 1.12)),
    ...[42, 50, 59, 68].map((x) => stroke(`M${x + 1} 82v48`, "#ccdace", 0.71)),
    stroke("M27 68h51m12 6 29 16m6-1h117m51-14h28m-288 61h49m209-2h27", "#f0f7f9", 1.25),
    stroke("M110 82v53m8-47v45m121-46v43m8-46v44", "#678592", 1.25),
    stroke("M161 159h25m-24 7h22m-15-51v34m13-34v34", "#91a4af", 1.04),
    <g key="fan" className={motion.rotor}>
      {rotor(id, 291, 106, 22, "steel", s * 12)}
    </g>,
    surface(id, "M146 105q24-17 63-4l-17 7q-25 8-46-3Z", "steel"),
    surface(id, "M172 110h6v43h-6Z", "iron"),
    surface(id, "M156 150h38v20h-38Z", "steel"),
    stroke("M161 159h25l-7 4h-13", "#748276", 1.05),
    ...[38, 66, 100, 132, 215, 253, 313].flatMap((x) => fastener(x, 73, 1.85)),
    s === 0 && [stream(41, 106, 83, 106), link(277, 57, "Ventilateur", "M278 60l9 23", gold)],
    s === 1 && [
      stream(175, 144, 175, 116, heat),
      link(233, 169, "Balance", "M205 167l-17-7", heat),
    ],
    s === 2 && [
      ...[91, 99, 110, 117].map((y, i) =>
        stroke(
          `M36 ${y}Q86 ${97 + i * 6} 121 ${99 + i * 5}Q171 ${79 + i * 13} 211 ${95 + i * 7}L252 ${103 + i * 4}`,
          cold,
          1.36,
        ),
      ),
      link(90, 57, "Traceurs", "M92 62l-16 29", cold),
    ],
  ],
);

function skinSection(id: string, d: string) {
  return [
    surface(id, d, "steel", 1.2),
    clip(
      id + "-panel-" + d.length,
      d,
      layers([
        ...[106, 127, 148, 169, 190, 211, 232].map((x) =>
          stroke(`M${x} 83q-17 29-8 78`, "#748b7d", 1.05),
        ),
        stroke("M65 120q104-48 200 1m-190 24 156 7", "#e8e5c7", 1.15),
      ]),
    ),
  ];
}

const flaps = naturalistPlate(
  ["Profil rentré", "Volet arrière sorti", "Bec et volet déployés"],
  [
    "Les deux pièces suivent le profil",
    "Le volet recule et s’abaisse",
    "Une fente guide l’écoulement",
  ],
  (s, id) => [
    grounding(id, 192, 166, 148),
    ...skinSection(id, "M89 119q24-38 83-24 47 10 70 27-66 18-153-3Z"),
    surface(id, "M112 117q29-21 77-6l31 9q-52 10-108-3Z", "cream", 0.95),
    stroke("M119 118q39-8 84 2m-65-19v24m22-27v27m21-23v24", "#7e8d7f", 0.9),
    shift(
      surface(
        id,
        s === 2 ? "M47 135q11-24 36-25l-7 11-25 19Z" : "M84 118q7-13 26-21l-7 17-14 10Z",
        "copper",
      ),
      s ? -23 : 0,
      s ? -13 : 0,
    ),
    shift(
      surface(
        id,
        s === 0 ? "M209 122q32-4 62 8l33 12q-48-2-82-9Z" : "M234 130q22 0 49 18l31 17q-50-8-74-22Z",
        "copper",
      ),
      s === 2 ? 37 : 0,
      s === 2 ? -17 : 0,
    ),
    stroke(s === 0 ? "M217 130l33 6m-157-17 11-6" : "M209 128l38 14m-25-10 44 14", "#526776", 2.3),
    stroke("M148 110l-3 15m24-14 3 14m13-11 5 10", "#a68157", 1.15),
    ...[212, s === 0 ? 240 : 247].map((x, i) =>
      oval(x, 130 + (s === 0 ? i * 4 : i * 12), 3.2, 2.8, "#e0e8ec", "#43586a"),
    ),
    s === 2 && stroke("M50 132l10-15 17-5", "#ffe4b6", 1.3),
    s === 0 && [
      link(91, 74, "Bec", "M94 81l5 22", gold),
      link(263, 81, "Volet", "M260 87l-7 39", gold),
    ],
    s === 1 && [
      stream(244, 111, 284, 141, heat),
      link(255, 73, "Glissière", "M248 80l-22 52", heat),
    ],
    s === 2 && [
      flow("M29 152q35 1 54-22t47-33q37-15 94 12t92 43", cold, 2.3),
      stream(56, 145, 78, 130),
      link(66, 78, "Fente", "M67 86l19 43", cold),
      link(266, 76, "Volet", "M263 82l14 65", gold),
    ],
  ],
);

const wingLower = "M46 151q74-17 126-44l103-59 31 31-114 62q-60 31-139 34Z";
function finiteWing(id: string, flared: boolean) {
  return [
    surface(id, "M47 149q41-20 100-42l133-66 34 31-126 77q-58 20-137 24Z", "iron"),
    surface(id, wingLower, "steel", 1.35),
    ...[0, 1, 2, 3, 4, 5].map((i) =>
      stroke(`M${67 + i * 31} ${150 - i * 12}l9 16`, "#798e80", 0.82),
    ),
    stroke("M58 157q69-16 127-47l107-50m-83 58q49-28 79-49", "#f2f7f9", 1.3),
    stroke("M55 150q70-17 136-46l83-49m-181 99q64-19 112-48l70-38", "#576f7f", 0.93),
    ...[0, 1, 2, 3, 4, 5].map((i) =>
      oval(70 + 32 * i, 150 - i * 11.6, 1.1, 0.9, "#f5f8f9", "#637a8a"),
    ),
    flared && [
      surface(id, "M275 52l12-17 11 2 17 20-9 24Z", "steel"),
      stroke("M287 37l12 16 6 18", "#d7dabf", 1.05),
    ],
  ];
}
const winglet = naturalistPlate(
  ["Une aile finie", "L’extrémité se relève", "Comparer les sillages"],
  ["L’air s’enroule au saumon", "Le winglet déplace le sillage", "Le tourbillon reste présent"],
  (s, id) => [
    grounding(id, 176, 168, 135),
    ...(s === 1 ? [specimen("winglet", 31, 41, 261, 148)] : finiteWing(id, s > 0)),
    flow(
      s === 0
        ? "M299 81q-32 19 2 34 27 3 28-17 0-17-14-14-14 4-6 14 8 7 13-1"
        : s === 1
          ? "M231 74q35 -28 71 -10c39 19 18 58 -12 47s-11 -39 7 -27q9 7 -2 13"
          : "M304 78q-17 12-1 29c16 9 37-6 29-16-7-8-21-5-20 3",
      cold,
      2.55,
    ),
    s === 0 && link(270, 150, "Tourbillon", "M270 139l31-26", cold),
    s === 1 && point(129, 59, "Winglet", 218, 82),
    s === 2 && [
      flow(
        "M67 82q42-23 84-3 15 13 0 23-19 4-23-4m-63 7q40-23 83-4 15 11 2 20-19 4-24-5",
        cold,
        1.55,
      ),
      label(112, 60, "Sillage", cold),
    ],
  ],
);

// Keep the camera and crop fixed so the ice is the only change in the wing.
const icing = naturalistPlate(
  ["Gouttes surfondues", "Glace accumulée", "Écoulement perturbé"],
  [],
  (step) => [
    specimen(step === 0 ? "profil-sec" : "profil-givre", 72, 70, 273, 120),
    step === 0 && [
      point(218, 59, "Bord d’attaque", 90, 130),
      ...[
        [17, 104],
        [42, 119],
        [23, 141],
        [60, 91],
        [49, 153],
      ].map(([x, y]) =>
        shift(
          <g transform={`translate(${x} ${y})`}>
            <ellipse rx={4.5} ry={3.7} fill="#89cfe7" stroke="#226b8e" strokeWidth={1} />
            <ellipse cx="-1" cy="-1" rx="1.8" ry="1.25" fill="white" />
          </g>,
          -14,
          0,
        ),
      ),
      transfer(14, 72, 65, 72),
    ],
    step === 1 && [point(81, 58, "Givre", 105, 118), point(293, 192, "Métal", 249, 119)],
    step === 2 && [
      flow("M10 123C59 123 61 95 92 87S139 43 190 54S264 80 345 67"),
      flow("M12 133C55 133 65 193 105 196S242 174 344 147"),
      flow("M119 76c34-32 58 2 32 6s-6-21 2-8M185 66c38-12 52 21 24 17q-16-5 0-10"),
      point(282, 48, "Décollement", 139, 70),
    ],
  ],
);

const drag = naturalistPlate(
  ["Frottement sur la paroi", "Forme et sillage", "Portance et traînée"],
  [],
  (step) => [
    step === 0 && [
      specimen("cockpit", 63, 58, 248, 137),
      flow("M11 132C57 132 44 87 126 62Q154 48 199 49"),
      flow("M11 147Q45 143 70 173T329 192"),
      transfer(168, 83, 242, 83, heat),
      point(274, 50, "Frottement", 220, 83),
    ],
    step === 1 && [
      specimen("train", 67, 31, 158, 158),
      flow("M11 102Q53 102 81 80T131 73M179 74Q250 44 342 58"),
      flow("M11 135Q72 135 87 167T182 198T341 185"),
      ...[207, 253, 301].map((x, i) =>
        flow(`M${x} ${i === 1 ? 138 : 99}c27 -22 48 13 22 22s-24-18-9-13`, cold, 2.1),
      ),
      label(269, 89, "Sillage", cold),
    ],
    step === 2 && [
      specimen("voilure", 65, 38, 235, 152),
      transfer(142, 141, 142, 60, forest),
      label(137, 53, "Portance", forest),
      transfer(170, 148, 267, 148, heat),
      label(282, 170, "Traînée", heat),
      flow("M291 66c50 0 59 47 24 48s-23-32-5-21q9 7 0 11"),
    ],
  ],
);

// Two independent transforms: first turn the blades in their own plane,
// then project that plane into the side view and tilt it about the mast.
function mainRotor(inclined: boolean) {
  return (
    <g transform={`translate(155 83) rotate(${inclined ? -12 : 0}) scale(1 .21)`}>
      <g className={motion.rotor}>{specimen("rotor", -145, -13.05, 290, 26.1)}</g>
    </g>
  );
}

const helicopter = naturalistPlate(
  ["Pales en mouvement", "Le pas collectif", "Un disque incliné"],
  [],
  (step, id) => [
    step === 1
      ? [
          specimen("plateau-cyclique", 57, 55, 230, 141),
          point(69, 49, "Pale", 85, 94),
          point(303, 148, "Biellette", 219, 121),
          transfer(142, 146, 142, 116, heat),
          transfer(187, 151, 187, 121, heat),
        ]
      : [
          clip(
            id + "-cellule",
            "M21 98H131V87H146V83H162V87H298V71H340V201H21Z",
            specimen("giravion", 21, 72, 317, 125),
          ),
          mainRotor(step === 2),
          step === 0 && [
            point(53, 49, "Pale", 78, 83),
            flow("M50 75C84 43 245 48 273 75"),
            transfer(224, 57, 259, 66),
          ],
          step === 2 && [
            <g key="inclinaison" transform="rotate(-12 155 83)">
              <ellipse
                cx="155"
                cy="83"
                rx="136"
                ry="17"
                fill="#00759a"
                fillOpacity=".15"
                stroke={cold}
                strokeWidth="1.7"
                strokeDasharray="5 3"
              />
            </g>,
            transfer(155, 83, 145, 35, forest),
            transfer(155, 83, 111, 83, heat),
            label(251, 43, "Effort incliné", forest),
          ],
        ],
  ],
);

export const airflowPlates = { lift, windtunnel, flaps, winglet, icing, drag, helicopter };
