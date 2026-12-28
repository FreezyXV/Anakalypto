import { flow, motion, shift, specimen, point, transfer } from "../atlas/Parts";
import { label } from "../../detail100/plate";
import { clip } from "../material";
import { cold, forest, heat, naturalistPlate } from "./plate";

import { liftScene, windtunnel, flaps, winglet } from "../atlas/Flight";
export { liftScene };
const lift = liftScene();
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
