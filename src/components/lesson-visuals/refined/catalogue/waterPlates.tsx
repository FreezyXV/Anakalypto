import { whiteLabel, whiteLink } from "../transport/plate";
import {
  fillPath,
  grounding,
  moved,
  oval,
  paint,
  stroke,
  surface,
  type Study,
} from "../editorial/art";
import { gradient } from "../material";

const fresh = "#226a83";
const drain = "#87553c";

function watershedPaint(id: string) {
  return (
    <defs key="watershed-paints">
      {gradient(
        id + "-pasture",
        [
          [0, "#b0b898"],
          [0.54, "#8a9a73"],
          [1, "#6e866b"],
        ],
        true,
      )}
      {gradient(
        id + "-earth",
        [
          [0, "#c1a36f"],
          [0.36, "#aa8860"],
          [1, "#75563e"],
        ],
        true,
      )}
      {gradient(
        id + "-aqueous",
        [
          [0, "#9bd0ce"],
          [0.52, "#5a9ca5"],
          [1, "#3e798b"],
        ],
        true,
      )}
      {gradient(
        id + "-terra-roof",
        [
          [0, "#c88b60"],
          [0.48, "#ae6e50"],
          [1, "#784a3a"],
        ],
        true,
      )}
      {gradient(
        id + "-plaster",
        [
          [0, "#ead7a6"],
          [0.54, "#d3b68b"],
          [1, "#a38461"],
        ],
        true,
      )}
      {gradient(
        id + "-treatment",
        [
          [0, "#d1d4b8"],
          [0.54, "#9faf98"],
          [1, "#728975"],
        ],
        true,
      )}
    </defs>
  );
}

function farmhouse(id: string, x: number, y: number, scale = 1) {
  return moved(
    x,
    y,
    [
      grounding(id, 3, 37, 59),
      fillPath("M-44-2 6 3v34l-50-9Z", `url(#${id}-plaster)`, "#7c6b56"),
      fillPath("M6 3 50-17v36L6 37Z", "#9a8b69", "#7b745b"),
      fillPath("M-49 0-22-28l52 7 27 2L7 8Z", `url(#${id}-terra-roof)`, "#765846", 1.15),
      fillPath("M-22-28 24-46 56-20 7 8Z", "#985d46", "#755442", 1.15),
      stroke(
        "M-21-27l28 34m-34-28 27 28m-35-22L-9 6m-29-15 20 14m-26-8 14 7M24-45l25 25m-34-20L41-16M7-36l27 25m-35-21 26 25",
        "#d5a174",
        0.65,
      ),
      fillPath("M-14 8 1 11v25l-15-3Z", "#5e614f", "#6b624a"),
      fillPath("M-38 6-24 8v12l-14-2ZM19 7l14-6v12l-14 6Z", "#758d83", "#756c57"),
      stroke("M-38 11l14 2m-7-7v13m50-7 14-6m-7-3v13", "#d3c5a0", 0.95),
      fillPath("M32-33v-12l9-4 6 5v18Z", "#a47b5c", "#76654f"),
      fillPath("M30-45l10-5 8 5-11 5Z", "#d19b6f", "#765f49"),
      stroke("M-44 22l26 6m45 0 11-5", "#c0a17c", 0.7),
    ],
    scale,
  );
}

function pipe(d: string, color: string, head: string, highlight: string, labelled = false) {
  return [
    stroke(d, head, 7),
    stroke(d, color, 4.8, labelled ? "6 3" : undefined),
    stroke(d, highlight, 1.15, labelled ? "6 3" : undefined),
  ];
}

function well(id: string, x: number, y: number, scale = 1) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 14, 31),
      fillPath("M-18-1q18 9 36 0v15q-19 12-36 0Z", "#9c9278", "#766e59"),
      oval(0, -2, 19.5, 8.9, paint(id, "cream"), "#796f56"),
      oval(0, -2, 13, 5.1, fresh, "#4b726f"),
      stroke("M-16 7q16 8 32 0m-26-2v7m8-6v8m9-8v7", "#d3b894", 1),
    ],
    scale,
  );
}

function contourGround(id: string) {
  return [
    grounding(id, 179, 173, 153),
    fillPath("M32 121l65-69 170-9 60 58-27 63-172 15Z", `url(#${id}-pasture)`, "#687b65", 1.4),
    fillPath("M32 121l96 58 172-15v12l-172 17-96-59Z", `url(#${id}-earth)`, "#735b48", 1),
    fillPath("M300 164l27-63v15l-27 60Z", "#846747", "#735b48"),
    stroke(
      "M61 111q50-47 74-42 28 6 49-1t72-7m-176 40q48-28 70-23t70-7m-129 63q29 9 53 13 38 5 65-11t67-6m-183 8q53 27 86 18 39-14 93-15m-219-35q29-34 57-40",
      "#d7cfa5",
      1.1,
    ),
    stroke("M62 131q32-5 72-31t99-17q36 10 75 12", "rgba(230,214,174,.8)", 8.6),
    stroke("M62 131q32-5 72-31t99-17q36 10 75 12", "#a48f66", 0.95),
    ...Array.from({ length: 30 }, (_, i) => {
      const x = 82 + ((i * 29) % 205),
        y = 80 + ((i * 13) % 59);
      return stroke(`M${x} ${y}l4 -2m-4 2 1 -4`, i % 2 ? "#81906b" : "#c2c59e", 0.8);
    }),
  ];
}

function crossSection(id: string) {
  return [
    grounding(id, 178, 176, 151),
    fillPath("M30 105 88 65l183-6 60 35-47 33-200 5Z", `url(#${id}-pasture)`, "#6d7c60", 1.35),
    fillPath("M30 105l54 27 200-5v42l-198 8-56-29Z", `url(#${id}-earth)`, "#735941", 1.35),
    fillPath("M284 127l47-33v43l-47 32Z", "#947652", "#705940"),
    fillPath("M33 130q25 12 54 17l195-6v12l-194 12-55-21Z", `url(#${id}-aqueous)`, "#4a7881", 1.05),
    fillPath("M285 142l44-36v12l-45 37Z", "#609099", "#4e6e71", 0.8),
    stroke("M38 126l48 23 190-9m-238 5 46 26 196-11", "#c3a979", 1.1),
    stroke(
      "M49 104l52-31m-40 35 52-31m-33 37 56-34m67 39 69-43m-55 43 65-41m-50 41 60-39",
      "#c7c298",
      1.05,
    ),
    ...Array.from({ length: 25 }, (_, i) => {
      const a = 89 + ((i * 29) % 191),
        b = i % 2 === 0 ? 138 + ((i * 7) % 8) : 160 + ((i * 11) % 8);
      return oval(a, b, 1.4 + (i % 3) * 0.4, 0.65, i % 3 ? "#a99370" : "#79654f", "none");
    }),
    farmhouse(id, 105, 77, 0.58),
    fillPath("M77 116l24-1 13 10-24 2Z", "#8e6b4d", "#75624d"),
    ...pipe("M89 115q15 11 23 28l16 8", "#a66a4b", "#604d41", "#d0a078", true),
    stroke("M118 148q37 7 67 1t43-4", "#9a6a51", 4.8, "4 4"),
    ...pipe("M239 149V101h-12", "#528ca0", "#456c6e", "#a9ced1"),
    well(id, 238, 101, 0.85),
    whiteLink(96, 56, "Eaux usées", "M99 62l-9 43"),
    whiteLink(260, 66, "Puits", "M254 70l-13 18"),
    whiteLabel(180, 190, "Nappe d’eau"),
  ];
}

function settlement(id: string, separated: boolean) {
  return [
    contourGround(id),
    separated
      ? [
          ...pipe("M63 137l60 19 45-8 86-38h40", "#6c9fb1", fresh, "#cee4dc"),
          ...pipe("M78 158l47 13 48-10 87-28h32", "#c89262", drain, "#ecd0a3", true),
          ...pipe("M128 156v-33L100 99m88 42 13-14v-19m45 5 9-12V81", "#6c9fb1", fresh, "#cee4dc"),
          ...pipe(
            "M142 167v-31l-25-18m89 35 14-16v-14m52 9 7-14V95",
            "#ba825a",
            drain,
            "#dbcaa2",
            true,
          ),
          surface(id, "M273 99h42v18h-42Z", "steel"),
          surface(id, "M275 131h40v18h-40Z", "copper"),
          oval(288, 105, 6, 4.2, paint(id, "glass"), fresh),
          oval(302, 105, 6, 4.2, paint(id, "glass"), fresh),
          oval(289, 137, 6, 4.2, paint(id, "ember"), drain),
          oval(303, 138, 6, 4.2, paint(id, "ember"), drain),
        ]
      : [
          stroke("M85 122l45 4 37-15m5 0 41-14 54 7m-94 11 26 18 22-1", "#e9d9b1", 4.1),
          stroke("M85 122l45 4 37-15m5 0 41-14 54 7m-94 11 26 18 22-1", "#577768", 2.16, "5 4"),
          stroke("M145 117l8 1-3 6m45-23-5 5 7 1m-9 24-2-7 7 2", "#4f6a5e", 1.9),
          well(id, 170, 110, 1.02),
        ],
    farmhouse(id, 83, 106, 0.65),
    farmhouse(id, 242, 73, 0.63),
    farmhouse(id, 211, 119, 0.64),
    separated
      ? [
          whiteLink(72, 60, "Eau sûre", "M75 66l-18 43 9 26"),
          whiteLink(255, 192, "Eaux usées", "M255 175l-6-28"),
        ]
      : [whiteLink(154, 50, "Point d’eau", "M156 57l14 41")],
  ];
}

export const choleraWaterRoute: Study = {
  whiteBackground: true,
  foot: [
    "Une pollution peut atteindre le puits",
    "Les foyers partagent la même eau",
    "Les deux réseaux restent distincts",
  ],
  draw: (step, id) => [
    watershedPaint(id),
    step === 0 ? crossSection(id) : settlement(id, step === 2),
  ],
};
