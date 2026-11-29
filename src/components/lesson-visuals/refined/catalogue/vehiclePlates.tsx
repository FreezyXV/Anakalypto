import { whiteLabel, whiteLink } from "../transport/plate";
import {
  block,
  cold,
  dark,
  fillPath,
  grounding,
  moved,
  oval,
  paint,
  stream,
  stroke,
  surface,
  type Study,
} from "../editorial/art";
import { gradient } from "../material";

const chassis =
  "M31 120q4-14 23-23l35-13 31-28q16-14 57-12 38 0 58 18l25 23 42 11q16 5 24 23l-3 16-10 6h-42q-8-25-25-24-21-1-28 24H117q-6-26-25-26-22 1-27 26H42l-13-8Z";
const socketMetal = "#798c83";
const networkBlue = "#4b98ac";

function vehiclePaint(id: string) {
  return (
    <defs key="vehicle-paints">
      {gradient(
        id + "-carmetal",
        [
          [0, "#e4deb6"],
          [0.24, "#98aaa0"],
          [0.49, "#8b9f99"],
          [0.76, "#516967"],
          [1, "#324945"],
        ],
        true,
      )}
      {gradient(
        id + "-carglass",
        [
          [0, "#b6c7b9"],
          [0.34, "#89a9a1"],
          [0.71, "#456567"],
          [1, "#334f53"],
        ],
        true,
      )}
      {gradient(
        id + "-carlamp",
        [
          [0, "#f5e5ab"],
          [0.52, "#f4ebca"],
          [1, "#b7ad7a"],
        ],
        true,
      )}
      {gradient(
        id + "-carrubber",
        [
          [0, "#394745"],
          [0.57, "#465653"],
          [1, "#1e2c2e"],
        ],
        true,
      )}
      {gradient(
        id + "-carrim",
        [
          [0, "#f2ecd2"],
          [0.56, "#9ca89a"],
          [1, "#4d6664"],
        ],
        true,
      )}
    </defs>
  );
}

function wheel(id: string, x: number, y: number, scale: number) {
  return moved(
    x,
    y,
    [
      oval(0, 0, 24, 22, `url(#${id}-carrubber)`, "#273534"),
      oval(0, 0, 20, 18, "none", "#536664"),
      oval(0, 0, 16.3, 15.3, `url(#${id}-carrim)`, "#a5afa0"),
      oval(0, 0, 13.4, 12.7, "#526461", "#657c72"),
      ...Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          {fillPath("M-2-2-3-11 0-14l3 3 1 9Z", "#a7b3a2", "#56665e", 0.6)}
          {stroke("M-5-20l3 2", "#85927e", 0.65)}
        </g>
      )),
      oval(0, 0, 4, 3.6, "#d2c6a0", "#5f6d64"),
      stroke("M-14 9q8 13 21 8", "#c3c2ab", 0.7),
    ],
    scale,
  );
}

function module(
  id: string,
  x: number,
  y: number,
  scheme: "connectivity" | "safety" | "bridge",
  scale: number,
) {
  const base = scheme === "connectivity" ? "glass" : scheme === "safety" ? "copper" : "steel";
  const pins = scheme === "bridge" ? [4, 11, 18] : [5, 13, 21, 27];
  return moved(
    x,
    y,
    [
      grounding(id, 0, 13, 26),
      ...pins.map((p) => stroke(`M${p - 16} -14v6m0 20v5`, "#dbc397", 1.8)),
      surface(id, "M-22-5l6-7h31l7 6v17l-7 5h-33l-4-4Z", "soot", 1),
      surface(id, "M-15-6h30v16h-30Z", base, 0.7),
      stroke("M-12-2h24m-24 5h24m-20 4h16", "#dcdcc2", 0.85),
      oval(-18, 1, 1.1, 1.1, "#ddd1ad", dark),
      oval(18, 1, 1.1, 1.1, "#ddd1ad", dark),
    ],
    scale,
  );
}

function vehicle(id: string, network: boolean) {
  return [
    grounding(id, 180, 171, 156),
    wheel(id, 106, 140, 0.74),
    wheel(id, 259, 143, 0.8),
    fillPath(chassis, `url(#${id}-carmetal)`, "#354e4a", 1.65),
    fillPath("M95 86l33-28q13-9 51-9 25 0 51 16l23 22Z", `url(#${id}-carglass)`, "#59716a", 1.3),
    fillPath("M106 85l23-21q8-6 32-7l-2 27Zm62-28q25-1 51 15l18 14-68-2Z", "#b4c5b7", "#557270", 1),
    stroke("M111 83l27-19q13-4 23-4m13 1q26 3 47 16m-63 8-2 6m9-36 1 33", "#e7e7c8", 1.25),
    stroke("M104 87l-13 18 20 25h73m-17-42-3 47m66-50 5 16-18 22m36-34 38 7 14 11", "#566f68", 1.3),
    surface(
      id,
      "M64 111q54-8 114-8 73-2 127 12l-3 14-31 3q-9-21-27-21t-28 22h-91q-15-22-35-22-16 1-26 21H42l6-12Z",
      "iron",
      0.9,
    ),
    stroke("M47 112q35-19 68-18 103-2 181 12m-175 24h81m56-37 29 7", "#d7d8b8", 1.6),
    fillPath("M299 102q14 2 21 12l-4 6-20-7Z", `url(#${id}-carlamp)`, "#9f9d73", 0.9),
    fillPath("M33 114l16-10 13-1-6 11-18 9Z", "#a96548", "#794d3e", 0.85),
    stroke("M302 126h17m-19 4h13M35 132h12m123-34h14m36 0h12", "#c6c6a6", 1.15),
    stroke("M281 121l24 5-2 13h-25M52 133h11", "#344b4b", 2.3),
    wheel(id, 91, 144, 1),
    wheel(id, 246, 144, 1.04),
    fillPath("M102 123l16-9 103-3-9 18h-88Z", "#829791", "#4b6863", 0.8),
    stroke("M119 123h88m-85-7 78-2M119 128l82 1", "#b8cbb4", 1.45),
    stroke("M136 104l9 13m49-13-7 15", "#c6b898", 1.4),
    stroke("M127 130h73m-69 5h67", "#516760", 1.7),
    network
      ? [
          stroke("M115 111h60m5 0h47m-91-1 8 15h27m30-14-9 15h-14", "#2c4646", 6.9),
          stroke("M115 111h58m-36 0 8 15h25", networkBlue, 3.4),
          stroke("M181 111h45m-26 1-10 14h-10", "#d09062", 3.4),
          module(id, 172, 112, "bridge", 0.74),
        ]
      : [
          fillPath("M112 103h30v17h-25Z", "#8daca4", "#6b8f87", 0.85),
          fillPath("M202 100h31l4 17h-38Z", "#b39471", "#8b7860", 0.85),
        ],
    module(id, 117, 108, "connectivity", 0.7),
    module(id, 220, 106, "safety", 0.72),
    whiteLink(69, 55, "Services", "M75 61l10 24 26 13"),
    whiteLink(275, 52, "Fonctions critiques", "M273 58l-16 18-32 17"),
    network && whiteLink(175, 181, "Passerelle", "M172 163v-33"),
  ];
}

function updateStation(id: string) {
  return [
    grounding(id, 177, 168, 145),
    surface(id, "M45 65l8-9h103l6 7v77H43Z", "soot", 1.3),
    surface(id, "M51 66h103v66H51Z", "steel"),
    fillPath("M57 71h92v54H57Z", `url(#${id}-carglass)`, "#597771", 0.8),
    stroke("M58 72h88m-83 8h38m-36 6h31m-30 24h74", "#abc4b3", 0.95),
    surface(id, "M44 139h117l17 16-8 8H27l-1-4Z", "steel"),
    stroke("M43 150h111m-104-7h96m-45-86h9", "#dfddbd", 1.25),
    stroke("M57 146h84", "rgba(58,81,75,.7)", 3.9, "4 2"),
    block(84, 88, 40, 27, paint(id, "cream"), "#a79973", 3),
    stroke("M84 91l20 14 20-14m-40 22 14-13m25 13-14-13", "#b29d71", 1),
    oval(107, 103, 4.1, 4.1, "#9f694a", "#74543d"),
    stroke("M176 116h17v-13h21", "#4b6a66", 5),
    stroke("M176 116h17v-13h21", "#b2c5ad", 1.35),
    stream(183, 116, 192, 116, cold),
    surface(id, "M213 95l20-16h60l19 10v46l-14 13h-73l-12-12Z", "soot"),
    surface(id, "M224 98l11-9h56l10 8v33l-10 8h-57l-10-7Z", "steel"),
    ...[239, 246, 253, 260, 267, 274, 281, 288].map((x) =>
      stroke(`M${x} 83v6m0 49v6`, socketMetal, 1.4),
    ),
    oval(263, 114, 14, 12, paint(id, "glass"), "#58766a"),
    stroke("M255 113l6 5 9-10", "#366254", 2.35),
    whiteLabel(91, 182, "Paquet signé"),
    whiteLabel(268, 182, "Vérification"),
  ];
}

export const vehicleSecurityZones: Study = {
  whiteBackground: true,
  foot: [
    "Les fonctions occupent des zones",
    "La passerelle filtre les échanges",
    "L’origine du paquet est contrôlée",
  ],
  draw: (step, id) => [vehiclePaint(id), step < 2 ? vehicle(id, step === 1) : updateStation(id)],
};
