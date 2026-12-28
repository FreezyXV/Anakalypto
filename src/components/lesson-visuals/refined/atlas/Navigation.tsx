import {
  specimen as art,
  graphite,
  water,
  leaf,
  amber,
  shift,
  flow,
  trace,
  transfer,
  point,
  line,
} from "./Parts";
import { naturalistPlate } from "../transport/plate";

function flight(x: number, y: number, heading: number, width = 79) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${heading})`}>
      {art("avion-zenith", -width / 2, -width / 2, width)}
    </g>
  );
}

export const certification = naturalistPlate(
  ["Définir les exigences", "Démontrer la conformité", "Décision de l’autorité"],
  [],
  (s) => [
    s === 0 && [
      art("consignes", 32, 38, 172, 140),
      art("profil", 211, 58, 139, 92),
      line(109, 196, "Plan d’essais"),
      line(272, 163, "Modèle"),
    ],
    s === 1 && [
      art("flexion", 72, 37, 206, 162),
      point(54, 77, "Charge", 157, 116),
      transfer(242, 119, 242, 65, leaf),
    ],
    s === 2 && [
      art("dossier", 14, 40, 130, 133),
      transfer(137, 105, 196, 105),
      art("certificat", 195, 41, 151, 131),
      line(83, 189, "Preuves"),
      line(271, 189, "Examen"),
    ],
  ],
);

export const investigation = naturalistPlate(
  ["Recueillir les indices", "Reconstituer la séquence", "Proposer des mesures"],
  [],
  (s) => [
    s === 0 && [
      art("donnees", 8, 53, 117, 112),
      art("aube-rompue", 133, 52, 84, 108),
      art("ecouteur", 234, 49, 116, 112),
      line(67, 186, "Données"),
      line(175, 186, "Pièce"),
      line(288, 186, "Entretiens"),
    ],
    s === 1 && [
      art("courbe", 13, 45, 128),
      art("signal", 216, 45, 128),
      flow("M142 109H216"),
      line(177, 196, "Synchroniser les deux sources"),
    ],
    s === 2 && [
      art("dossier", 29, 42, 128),
      art("consignes", 201, 45, 141, 127),
      transfer(150, 107, 202, 107, leaf),
      line(92, 191, "Constats"),
      line(263, 191, "Prévention"),
    ],
  ],
);

export const recorders = naturalistPlate(
  ["Sons du poste de pilotage", "Paramètres de vol", "Relire les mémoires"],
  [],
  (s) => [
    art(s === 0 ? "ecouteur" : s === 1 ? "courbe" : "memoire", 18, 46, 129, 130),
    art(s === 2 ? "calculateur" : "donnees", 213, 45, 130, 133),
    transfer(149, 113, 207, 113),
    line(80, 194, ["Audio", "Mesures", "Mémoire"][s]!),
    line(272, 194, ["CVR", "FDR", "Lecture"][s]!),
  ],
);

export const airrates = naturalistPlate(
  ["Compter les accidents", "Compter les départs", "Calculer un taux"],
  [],
  (s) => [
    s === 0 && [
      art("avion", 6, 67, 139, 97),
      line(243, 68, "95 accidents"),
      ...Array.from({ length: 95 }, (_, i) => (
        <circle
          key={i}
          cx={154 + (i % 19) * 10}
          cy={85 + Math.floor(i / 19) * 13}
          r={3.5}
          fill={i < 10 ? amber : water}
        />
      )),
      line(243, 175, "dont 10 mortels"),
    ],
    s === 1 && [
      art("piste", 10, 62, 165, 129),
      shift(art("avion", 31, 41, 108, 66), -8, 20),
      line(262, 109, "37,09 millions"),
      line(262, 134, "de départs"),
    ],
    s === 2 && [
      art("ligne", 74, 36, 212, 69),
      line(94, 117, "95 accidents"),
      trace("M18 129H176", graphite),
      line(94, 151, "37,09 millions"),
      line(264, 136, "≈ 2,56"),
      line(180, 190, "Accidents par million de départs"),
    ],
  ],
);

export const aircontrol = naturalistPlate(
  ["Autour de l’aérodrome", "Trafic en approche", "En croisière"],
  [],
  (s) => [
    art(["aerogare", "territoire", "montagnes"][s]!, 105, 42, 214, 155),
    art(["tour-approche", "antenne-radar", "tour-approche"][s]!, 12, 45, 91, 126),
    s === 0 && point(295, 51, "Piste", 269, 125),
    s === 1 && [shift(flight(214, 79, 207, 71), 43, -27), flow("M258 39L202 148")],
    s === 2 && [transfer(47, 186, 310, 186), shift(art("ligne", 173, 29, 149, 67), -37, 0)],
    line(57, 195, ["Tour", "Radar", "Centre"][s]!),
  ],
);

export const tcas = naturalistPlate(
  ["Interroger et recevoir", "Alerter sur le trafic", "Coordonner les avis"],
  [],
  (s) => [
    shift(art("ligne", 6, s === 2 ? 52 : 85, 128, 69), -16, 0),
    <g key="oppose" transform="translate(360 0) scale(-1 1)">
      {shift(art("ligne", 12, s === 2 ? 117 : 85, 139, 69), -16, 0)}
    </g>,
    s === 0 && [
      flow("M124 108H230M230 132H124"),
      line(180, 60, "Radio"),
      art("transpondeur", 139, 147, 86, 52),
    ],
    s === 1 && [
      art("poste", 131, 37, 98, 67),
      trace("M139 140L221 140", amber, 3),
      line(180, 172, "Risque de conflit"),
    ],
    s === 2 && [
      transfer(115, 84, 164, 45, leaf),
      transfer(244, 152, 195, 191, leaf),
      line(66, 49, "Monter"),
      line(287, 195, "Descendre"),
    ],
  ],
);

export const adsb = naturalistPlate(
  ["Calculer à bord", "Diffuser un message", "Afficher une trace"],
  [],
  (s) => [
    s === 0 && [
      art("gps", 16, 42, 130, 95),
      art("ligne", 159, 101, 179, 93),
      flow("M101 97L307 160"),
      line(240, 62, "Position calculée"),
    ],
    s === 1 && [
      art("transpondeur", 10, 62, 136, 104),
      art("antenne-radar", 238, 43, 113, 139),
      flow("M114 123L280 70"),
      line(86, 191, "Émission"),
      line(283, 197, "Réception"),
    ],
    s === 2 && [
      art("aerogare", 11, 62, 132, 108),
      art("poste", 190, 36, 148, 150),
      transfer(144, 100, 184, 100),
      flow("M246 101l9-10 12 4 17-11", "#44e3ed", 2.0),
      line(177, 201, "Positions reçues dans le temps"),
    ],
  ],
);

export const reckoning = naturalistPlate(
  ["Sans vent", "Avec un vent de travers", "Corriger le cap"],
  [],
  (s) => {
    // Keep the length of the airspeed vector constant. Resolve the drift before turning the aircraft.
    const wind = s === 0 ? 0 : 68;
    const dx = s === 2 ? -wind : 0;
    const dy = Math.sqrt(113 ** 2 - dx ** 2);
    const x = 139 + dx,
      y = 170 - dy;
    return [
      art("territoire", 13, 48, 302, 147),
      transfer(139, 170, x, y, water),
      s > 0 && [
        transfer(x, y, x + wind, y, amber),
        transfer(146, 170, x + wind + 7, y, leaf),
        line(x + 34, y - 8, "Vent"),
      ],
      point(62, 133, "Air", 139 + dx * 0.6, 170 - dy * 0.6),
      flight(139 + dx + wind, y, (Math.atan2(dx, dy) * 180) / Math.PI, 43),
      line(251, 187, s === 1 ? "Dérive" : "Route sol"),
    ];
  },
);
export const inertial = naturalistPlate(
  ["Mesurer à bord", "Accumuler une erreur", "Correction extérieure"],
  [],
  (s) => [
    s === 0 && [
      art("centrale", 71, 40, 216, 157),
      point(64, 55, "Capteurs", 163, 83),
      transfer(265, 156, 311, 127),
    ],
    s > 0 && [
      art("territoire", 8, 43, 337, 158),
      trace("M32 173L290 77", leaf, 3),
      flow("M32 173Q161 125 290 145", amber),
      flight(290, 78, 61, 53),
      s === 1 && [line(252, 185, "Estimation"), transfer(290, 107, 290, 142, amber)],
      s === 2 && [
        art("gps", 24, 40, 98, 60),
        flow("M102 78L290 77"),
        transfer(290, 145, 290, 85, leaf),
        line(245, 182, "Recalage"),
      ],
    ],
  ],
);

export function autopilot(active: boolean, gust: boolean) {
  return naturalistPlate([gust ? "Une rafale dévie l’avion" : "Tenir une consigne"], [], () => [
    art("horizontal", 9, 49, 72),
    art("calculateur", 134, 47, 94, 83),
    art("servocommande", 263, 46, 82, 72),
    line(44, 144, "Capteur"),
    line(177, 144, "Calculateur"),
    line(299, 144, "Servo"),
    transfer(86, 85, 131, 85),
    active ? transfer(228, 85, 262, 85, leaf) : line(245, 94, "×"),
    active && flow("M307 149V180H211", leaf),
    flow("M151 180H44V151"),
    flight(180, 177, gust ? -19 : 0, 59),
    gust && transfer(92, 166, 135, 166, amber),
    line(69, 200, "Mesure"),
    line(283, 200, active ? "Correction" : "Manuel"),
  ])(0, "consigne");
}
