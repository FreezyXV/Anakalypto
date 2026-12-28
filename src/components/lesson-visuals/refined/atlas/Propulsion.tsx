import kinetics from "./Crank.module.css";
import {
  specimen as art,
  water,
  leaf,
  amber,
  motion,
  shift,
  flow,
  trace,
  transfer,
  point,
  line,
} from "./Parts";
import { naturalistPlate } from "../transport/plate";

function fan(x: number, y: number, d: number) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={motion.rotor}>{art("pales", -d / 2, -d / 2, d)}</g>
    </g>
  );
}
export const saf = naturalistPlate(
  ["Huiles récupérées", "Résidus agricoles", "Carburant de synthèse"],
  [],
  (s) => [
    s === 2
      ? [art("electrolyseur", 6, 54, 104, 97), line(55, 171, "H₂ + CO₂")]
      : [art(s ? "paille" : "friture", 11, 54, 85, 112), line(57, 188, s ? "Paille" : "Huiles")],
    transfer(101, 108, 124, 108),
    art("raffinage", 126, 46, 99, 124),
    line(177, 190, "Raffinage"),
    transfer(226, 108, 250, 108, leaf),
    art("kerosene", 251, 44, 100, 124),
    line(299, 190, "Carburant"),
  ],
);
export const hydrogenair = naturalistPlate(
  ["Un réservoir isolé", "Brûler l’hydrogène", "Alimenter une pile"],
  [],
  (s) => [
    s === 0
      ? [
          art("cabine-h2", 16, 33, 324, 156),
          point(260, 61, "Réservoir", 240, 123),
          point(84, 186, "Cabine", 101, 111),
        ]
      : [
          art("cryostat", 6, 63, 100, 99),
          line(57, 178, "H₂ liquide"),
          transfer(103, 114, 127, 114),
          s === 1
            ? [
                art("axe", 128, 58, 217, 113),
                transfer(182, 45, 182, 89),
                line(133, 53, "Air"),
                point(222, 181, "Turbine", 277, 125),
                transfer(301, 108, 340, 108, amber),
              ]
            : [
                art("pile-combustible", 130, 66, 100, 97),
                line(181, 183, "Pile"),
                transfer(184, 40, 184, 68),
                line(145, 53, "O₂"),
                transfer(229, 115, 254, 115, leaf),
                art("stator", 253, 63, 102, 102),
                line(302, 183, "Moteur"),
              ],
        ],
  ],
);

export const electricair = naturalistPlate(
  ["De la batterie à l’hélice", "Utiliser l’énergie stockée", "Une architecture hybride"],
  [],
  (s) => [
    s === 0 && [
      art("accumulation", 11, 48, 121, 121),
      transfer(132, 113, 193, 113, leaf),
      art("propulsion-electrique", 194, 39, 154, 144),
      line(69, 188, "Batterie"),
      line(263, 194, "Moteur"),
    ],
    s === 1 && [
      art("accumulation", 27, 45, 178, 150),
      trace("M235 74H328", leaf, 6),
      trace("M235 145H254", amber, 6),
      line(281, 55, "Départ"),
      line(281, 126, "Arrivée"),
      line(277, 187, "Énergie"),
    ],
    s === 2 && [
      art("moteur", 11, 42, 89, 61),
      art("accumulation", 12, 116, 92, 67),
      art("convertisseur", 132, 56, 94, 121),
      art("propulsion-electrique", 255, 58, 99, 118),
      flow("M98 67L142 102M98 154L142 122", leaf),
      transfer(226, 112, 254, 112, leaf),
      line(58, 199, "Batterie"),
      line(299, 198, "Moteur"),
    ],
  ],
);

export const aeroengine = naturalistPlate(
  ["Cylindres opposés", "Du piston au vilebrequin", "L’hélice entraînée"],
  [],
  (s) => [
    s === 0 && [
      art("moteur", 66, 40, 211, 154),
      point(49, 62, "Cylindre", 99, 97),
      point(295, 174, "Carter", 193, 121),
    ],
    s === 1 && [
      <g key="mechanism" transform="translate(176 158)">
        <g className={kinetics.crank}>{art("volant-inertie", -49, -49, 98)}</g>
        <g className={kinetics.rod}>{art("bielle-usinee", -51, -17, 102)}</g>
        <g className={kinetics.piston}>{art("piston-alu", -49, -136, 98)}</g>
      </g>,
      point(48, 85, "Piston", 155, 78),
      point(282, 105, "Bielle", 176, 118),
      point(281, 191, "Vilebrequin", 192, 158),
      transfer(115, 60, 115, 98, amber),
    ],
    s === 2 && [
      art("moteur", 226, 63, 123, 103),
      transfer(218, 118, 166, 118, amber),
      fan(93, 117, 154),
      line(284, 186, "Moteur"),
    ],
  ],
);

export const magnetos = naturalistPlate(
  ["Deux allumages actifs", "Voie A hors service", "Voie B hors service"],
  [],
  (s) => [
    art("culasse", 121, 46, 119, 150),
    ...[0, 1].map((i) => {
      const on = s !== i + 1;
      const x = i === 0 ? 9 : 260;
      const d = i === 0 ? "M98 114Q105 52 159 88" : "M262 114Q255 52 201 88";
      return (
        <g key={i}>
          <g opacity={on ? 1 : 0.38}>{art("allumage", x, 69, 90, 90)}</g>
          {on ? (
            flow(d, i ? amber : water)
          ) : (
            <path d={d} fill="none" stroke="#647588" strokeWidth="2" strokeDasharray="3 5" />
          )}
          {on && (
            <g className={motion.flash}>
              {trace(i ? "M200 86l-6 7h6l-7 9" : "M159 86l6 7h-6l7 9", amber, 3)}
            </g>
          )}
          {line(x + 44, 183, i ? "Voie B" : "Voie A")}
          {!on && line(x + 44, 57, "Coupée")}
        </g>
      );
    }),
  ],
);
export const turboprop = naturalistPlate(
  ["Énergie des gaz", "Arbre et réducteur", "Accélération de l’air"],
  [],
  (s) => [
    s === 0 && [
      art("turbopropulseur", 22, 51, 309, 151),
      flow("M111 126H196"),
      flow("M196 126H342", amber),
      point(237, 51, "Combustion", 228, 121),
    ],
    s === 1 && [
      art("reducteur", 11, 53, 144, 122),
      art("axe", 175, 60, 173, 104),
      transfer(258, 109, 145, 109, amber),
      line(75, 195, "Réducteur"),
      line(261, 185, "Arbre"),
    ],
    s === 2 && [
      fan(95, 117, 157),
      art("turbopropulseur", 192, 54, 156, 111),
      ...[80, 164].map((y) => flow(`M9 ${y}Q80 ${y} 118 ${y - 13}L315 ${y - 13}`)),
      transfer(230, 136, 331, 136),
      line(259, 193, "Air accéléré"),
    ],
  ],
);

export const landingbrakes = naturalistPlate(
  ["Freins des roues", "Aérofreins levés", "Inversion de poussée"],
  [],
  (s) => [
    s === 0 && [
      art("train", 81, 36, 184, 166),
      point(48, 154, "Pneu", 130, 158),
      point(290, 106, "Frein", 196, 142),
      <circle
        key="wheel"
        cx={196}
        cy={142}
        r={20}
        fill="none"
        stroke={amber}
        strokeWidth={2.2}
        strokeDasharray="30 8"
        className={motion.rotor}
      />,
    ],
    s === 1 && [
      art("spoilers", 50, 47, 256, 146),
      point(65, 49, "Panneaux", 168, 94),
      flow("M27 137Q89 92 110 64T240 46"),
      transfer(217, 45, 241, 46),
    ],
    s === 2 && [
      art("frein-flux", 64, 42, 197, 153),
      transfer(16, 123, 75, 123),
      flow("M218 93L176 48L90 38", amber),
      flow("M218 146L176 184L90 188", amber),
      transfer(124, 42, 88, 38, amber),
      transfer(124, 186, 88, 188, amber),
      point(302, 69, "Grille", 212, 78),
    ],
  ],
);

function cutaway(s: number, ratio: boolean) {
  return [
    s === 0 && ratio
      ? [
          <g key="fan" className={motion.rotor}>
            {art("soufflante", 104, 43, 145)}
          </g>,
          point(63, 73, "Entrée", 130, 92),
        ]
      : [
          art("double-flux", 34, 47, 285, 150),
          s !== 1 || ratio
            ? [
                flow("M9 78Q45 57 138 61T347 75M9 156Q47 179 143 175L346 158"),
                flow("M12 112H178"),
                flow("M178 112H344", amber),
                transfer(310, 158, 345, 158),
                transfer(310, 112, 345, 112, amber),
              ]
            : [
                flow("M38 115H172"),
                flow("M176 115H324", amber),
                point(72, 52, "Compression", 128, 113),
                point(290, 51, "Turbine", 243, 110),
                point(188, 197, "Combustion", 197, 111),
              ],
          s === 0 && point(75, 47, "Soufflante", 76, 96),
          ratio &&
            s === 1 && [point(247, 46, "Dérivation", 258, 70), point(158, 196, "Cœur", 157, 116)],
          s === 2 &&
            (ratio
              ? [point(192, 48, "Flux froid", 270, 73), point(255, 195, "Flux chaud", 326, 112)]
              : [transfer(116, 196, 18, 196, leaf), line(65, 185, "Poussée")]),
        ],
  ];
}
export const jet = naturalistPlate(
  ["Entrée et dérivation", "Compression et combustion", "Deux flux accélérés"],
  [],
  (s) => cutaway(s, false),
);
export const dilutionJet = naturalistPlate(
  ["Admission d’air", "Deux chemins pour l’air", "Deux flux à la sortie"],
  [],
  (s) => cutaway(s, true),
);

export const scooper = naturalistPlate(
  ["La coque effleure l’eau", "Ouverture des écopes", "Remplissage des soutes"],
  [],
  (s) => [
    s !== 1 && [
      shift(art("canadair", 42, s === 0 ? 71 : 39, 275, 116), -24, s === 0 ? -5 : 13),
      flow(s === 0 ? "M12 170Q92 162 188 165T349 166" : "M12 190Q92 181 188 185T349 186"),
      s === 0 ? point(281, 192, "Coque", 215, 158) : point(183, 54, "Soute", 193, 128),
    ],
    s === 1 && [
      art("entree-eau", 54, 39, 249, 150),
      flow("M9 184H187L198 159"),
      point(309, 178, "Écope", 184, 160),
      transfer(169, 184, 193, 158),
    ],
  ],
);

export const zeroe = naturalistPlate(
  ["Concept à turbosoufflantes", "Concept à turbopropulseurs", "Aile intégrée"],
  [],
  (s) => [
    shift(
      art(["zero-jet", "zero-helice", "zero-aile"][s]!, 39, 39, 274, 151),
      s === 2 ? 0 : -14,
      s === 2 ? 10 : 0,
    ),
    s === 0 && point(63, 173, "Réservoir", 142, 124),
    s === 1 && point(273, 51, "Hélice", 232, 94),
    s === 2 && point(65, 162, "Cabine", 171, 142),
  ],
);
