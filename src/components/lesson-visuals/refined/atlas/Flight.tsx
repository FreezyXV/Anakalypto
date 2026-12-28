import { clip } from "../material";
import {
  specimen as art,
  graphite,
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

function at(name: string, x: number, y: number, width: number, height: number, angle = 0) {
  return (
    <g transform={`rotate(${angle} ${x} ${y})`}>
      {art(name, x - width / 2, y - height / 2, width, height)}
    </g>
  );
}

function currents(ys: number[], d: string) {
  return ys.map((y) => (
    <g key={y} transform={`translate(0 ${y})`}>
      {flow(d, water, 1.95)}
    </g>
  ));
}

export const windtunnel = naturalistPlate(
  ["Faire circuler l’air", "Mesurer les efforts", "Observer l’écoulement"],
  [],
  (s) => [
    s === 0 && [
      art("soufflerie", 43, 35, 268, 168),
      flow("M38 129L115 118L306 96"),
      transfer(305, 96, 342, 92),
      point(72, 52, "Ventilateur", 87, 127),
    ],
    s === 1 && [
      art("balance", 86, 45, 187, 154),
      point(46, 65, "Jauge", 144, 96),
      transfer(272, 112, 272, 54, leaf),
      transfer(272, 112, 326, 112, amber),
      line(286, 170, "Forces"),
    ],
    s === 2 && [
      art("veine", 31, 54, 299, 145),
      ...currents([-8, 1, 10], "M86 113H112Q142 96 186 114T246 119"),
      point(280, 54, "Traceurs", 214, 118),
    ],
  ],
);

export const boundary = naturalistPlate(
  ["Au contact de la paroi", "Couches ordonnées", "Fluctuations et mélange"],
  [],
  (s, id) => [
    clip(id + "-paroi", "M16 141H344V203H16Z", art("tole", 17, 109, 326, 213)),
    ...[0, 1, 2, 3].map((i) =>
      transfer(34, 132 - i * 22, 34 + [9, 47, 105, 154][i]!, 132 - i * 22),
    ),
    s === 0
      ? [
          point(251, 77, "Paroi", 227, 143),
          line(207, 122, "Vitesse nulle"),
          <circle key="contact" cx={34} cy={141} r={3.5} fill={amber} />,
        ]
      : s === 1
        ? currents([66, 88, 110, 132], "M202 0H330")
        : [
            ...[71, 102, 127].map((y, i) =>
              flow(`M${[195, 155, 117][i]} ${y}q26 -21 48 0t45 -1t65 0t62 -1`, water, 2.1),
            ),
            flow(
              "M192 103c-42-10-19-40 1-28s-2 26-10 13M278 105c-24 13-9 37 10 24s0-24-5-13",
              amber,
              2,
            ),
          ],
  ],
);

export const sonicboom = naturalistPlate(["Mach 0,5", "Mach 1", "Mach 2"], [], (s) => {
  const speed = [0.5, 1, 2][s]!,
    nose = [185, 214, 309][s]!;
  return [
    ...[1, 2, 3, 4, 5].map((age) => (
      <g key={age} transform={`translate(${nose - age * speed * 15} 119)`}>
        <circle
          cx={0}
          cy={0}
          r={age * 15}
          fill="none"
          stroke="#347892"
          strokeWidth={1.5}
          className={motion.wave}
        />
      </g>
    )),
    at("concorde", nose - 58, 118, 117, 43),
    s === 1 && [trace("M214 42V193", amber), point(286, 60, "Front", 214, 78)],
    s === 2 && [trace("M171 39L309 119L171 199", amber), point(85, 160, "Cône de Mach", 218, 172)],
    s === 0 && point(280, 66, "Ondes", 211, 106),
    transfer(nose + 4, 119, nose + 42, 119, leaf),
  ];
});

export const glideScene = (airliner = false) =>
  naturalistPlate(
    ["Trajectoire descendante", "Équilibre des forces", "Distance et hauteur"],
    [],
    (s) => [
      art("montagnes", 5, 130, 103, 71),
      flow("M44 69L320 161"),
      <g key="descent" className={s === 0 ? motion.arrive : undefined}>
        {at(airliner ? "ligne" : "planeur-detail", 181, 112, airliner ? 191 : 209, 80, 18.43)}
      </g>,
      s === 0 && [
        line(238, 59, airliner ? "Moteurs coupés" : "Sans moteur"),
        transfer(258, 140, 325, 163),
      ],
      s === 1 && [
        transfer(181, 112, 201, 52, leaf),
        line(245, 53, "Portance"),
        transfer(181, 112, 116, 90, amber),
        line(97, 117, "Traînée"),
        transfer(181, 112, 181, 179, graphite),
        line(213, 195, "Poids"),
      ],
      s === 2 && [
        trace("M44 69H320V161M310 69V79H320", graphite),
        line(167, 59, "Distance : 3"),
        line(308, 119, "1"),
      ],
    ],
  );

export const transonic = naturalistPlate(
  ["Sous Mach 1", "Poche supersonique", "Choc et séparation"],
  [],
  (s) => [
    art("profil", 52, 86, 252, 95),
    ...currents(
      [-17, -6, 5],
      s === 2
        ? "M10 125C50 125 55 82 128 82H206Q245 45 344 86"
        : "M10 125C50 125 55 82 128 82Q193 82 344 129",
    ),
    flow("M14 143C72 144 88 184 238 149T340 141"),
    s > 0 && [trace("M207 60V98", amber, 3), point(275, 56, "Choc", 207, 77)],
    s === 1 && [transfer(103, 64, 186, 64), line(134, 53, "Mach > 1")],
    s === 2 && [
      flow("M224 97q13-20 27-9t-6 10m41 4q23-16 29-2t-13 8", amber),
      line(253, 187, "Air décollé"),
    ],
  ],
);

export const liftScene = (focus: "portance" | "decrochage" = "portance") =>
  naturalistPlate(
    focus === "portance"
      ? ["L’air suit le profil", "Incidence accrue", "Perte de portance"]
      : ["Écoulement attaché", "Incidence accrue", "Décrochage"],
    [],
    (s) => {
      const stalled = s === 2;
      return [
        <g key="airfoil" data-airfoil="lift" transform={`rotate(${[3, 9, 17][s]} 179 126)`}>
          {art("profil", 64, 82, 230, 88)}
        </g>,
        ...currents(
          [-11, 0],
          [
            "M10 125C48 125 49 80 134 84S253 117 346 148",
            "M10 111C60 109 52 68 141 75S260 121 346 161",
            "M10 95C46 97 55 52 126 60Q202 70 345 54",
          ][s]!,
        ),
        flow(
          [
            "M12 136Q78 179 186 151T346 155",
            "M12 122Q62 155 139 155L342 170",
            "M12 105Q55 111 75 132T331 181",
          ][s]!,
          water,
          1.85,
        ),
        stalled && [
          flow("M132 84c28-22 60 18 29 22q-23-1-8-13m59 15c37-45 72-4 35 6q-18-1-3-13", amber),
          point(284, 50, "Séparation", 122, 71),
        ],
        transfer(168, 129, 168, [79, 52, 100][s]!, leaf),
        !stalled && line(225, 53, focus === "portance" ? "Portance" : "Air attaché"),
        line(
          167,
          198,
          stalled ? "Portance réduite" : s ? "Incidence accrue" : "Air dévié vers le bas",
        ),
      ];
    },
  );

export const flaps = naturalistPlate(
  ["Profil rentré", "Volet arrière sorti", "Bec et volet déployés"],
  [],
  (s) => [
    art(["profil", "volet", "hypersustentation"][s]!, 39, 57, 282, 137),
    point(67, 52, "Bec", s === 2 ? 54 : 69, s === 2 ? 129 : 114),
    point(278, 54, "Volet", s === 0 ? 275 : 270, s ? 128 : 121),
    s === 1 && transfer(286, 113, 313, 173, amber),
    s === 2 && [flow("M18 146Q56 142 77 103T162 65"), point(136, 190, "Fente", 71, 112)],
  ],
);

export const winglet = naturalistPlate(
  ["Une aile finie", "L’extrémité se relève", "Comparer les sillages"],
  [],
  (s) => [
    s === 2
      ? [
          art("aile-finie", 8, 59, 141, 121),
          art("bord-releve", 186, 59, 143, 121),
          line(87, 197, "Sans winglet"),
          line(267, 197, "Avec winglet"),
        ]
      : [
          art(s ? "bord-releve" : "aile-finie", 26, 40, 238, 156),
          point(103, 60, s ? "Winglet" : "Saumon", s ? 216 : 245, s ? 56 : 55),
        ],
    s === 2
      ? [flow("M143 86c46 7 28 59 7 33q-8-17 8-11"), flow("M307 69c43 0 42 40 20 34q-16-9 1-14")]
      : flow(
          s
            ? "M225 58c75-22 127 36 83 63s-73-12-47-34q32-20 38 11"
            : "M245 55c101-5 118 91 47 93s-46-72-9-56q28 10 8 28",
        ),
  ],
);

export const turbulence = naturalistPlate(
  ["Sol chauffé", "Relief et obstacles", "Cisaillement"],
  [],
  (s) => [
    s === 0 && [
      art("campagne", 57, 97, 246, 107),
      ...[119, 174, 225].map((x) => flow(`M${x} 135q-16-33 0-51t0-47`, amber)),
      line(269, 63, "Air chaud"),
    ],
    s === 1 && [
      art("montagnes", 17, 66, 182, 128),
      flow("M13 84Q104 -1 177 78T271 88T349 103"),
      flow("M190 125c46-69 99-2 55 10q-33 8-23-18"),
      line(282, 170, "Sous le vent"),
    ],
    s === 2 && [
      art("cumulus", 9, 44, 139, 145),
      transfer(141, 67, 326, 67),
      transfer(246, 148, 142, 148, amber),
      shift(art("ligne", 180, 83, 147, 60), -21, 6),
      line(227, 190, "Vents différents"),
    ],
  ],
);

export const attitude = naturalistPlate(["À plat", "Incliné à droite", "Nez relevé"], [], (s) => [
  art(["horizontal", "banque", "assiette-haute"][s]!, 107, 40, 146, 146),
  s === 0 && point(53, 99, "Horizon", 136, 110),
  s === 1 && point(58, 68, "Horizon", 136, 130),
  s === 2 && point(302, 96, "Repère", 201, 111),
  s > 0 && trace(s === 1 ? "M78 155L282 69" : "M79 143H281", water, 1.9),
]);
export const sixpack = naturalistPlate(
  ["Pressions de l’air", "Références gyroscopiques", "Croiser les informations"],
  [],
  (s) => [
    ...["anemo", "horizontal", "alti", "virage", "direction", "vario"].map((n, i) => {
      const x = 75 + (i % 3) * 105,
        y = i < 3 ? 64 : 150,
        active = s === 2 || (s === 0) === [0, 2, 5].includes(i);
      return (
        <g key={n} opacity={active ? 1 : 0.42}>
          {art(n, x - 32, y - 32, 64)}
          {line(x, y + 47, ["Vitesse", "Assiette", "Altitude", "Virage", "Cap", "Var. alt."][i]!)}
        </g>
      );
    }),
    s < 2 &&
      [0, 1, 2, 3, 4, 5]
        .filter((i) => (s === 0) === [0, 2, 5].includes(i))
        .map((i) => {
          const x = 75 + (i % 3) * 105,
            y = i < 3 ? 64 : 150;
          return <g key={i}>{trace(`M${x - 39} ${y - 26}v52`, s === 0 ? water : amber, 3)}</g>;
        }),
  ],
);
