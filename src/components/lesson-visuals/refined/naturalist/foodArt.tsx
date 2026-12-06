import { fillPath, layers, moved, oval, stroke } from "../../detail100/plate";
import { clip, gradient, position, textureCoordinate } from "../material";
import { grounding, paint, surface } from "../transport/plate";

function leaves(id: string, x: number, y: number) {
  return moved(
    x,
    y,
    [
      ...[
        [0, 2, -40],
        [13, 3, 36],
        [-11, 4, -72],
        [7, -5, 18],
      ].map(([u, v, a], i) => (
        <g key={i} transform={`translate(${u} ${v}) rotate(${a})`}>
          {fillPath(
            "M0 13q-19-9-13-22 5-9 13-11 13 3 14 13Q13 4 0 13Z",
            `url(#${id}-a2-olive)`,
            "#365d46",
            0.9,
          )}
          {stroke("M0 14v-26m0 16-8-6m8 2 7-7m-6-2-5-7m5 5 5-4", "#b5cc96", 0.86)}
        </g>
      )),
    ],
    0.87,
  );
}

function grains(id: string, x: number, y: number, style: "rice" | "beans" | "oats") {
  return moved(x, y, [
    fillPath(
      "M-18 12q-10-12 1-24 11-11 32-1 14 6 8 18-10 15-41 7Z",
      style === "rice" ? "#d1a96b" : style === "beans" ? "#92624b" : "#b98e64",
      "#795f49",
      0.86,
    ),
    ...Array.from({ length: 25 }, (_, i) => {
      const a = i * 2.39996;
      const r = Math.sqrt(i / 24);
      const xx = Math.cos(a) * 21 * r;
      const yy = Math.sin(a) * 13 * r;
      return (
        <g key={i} transform={`rotate(${i * 35} ${xx} ${yy})`}>
          {oval(
            xx,
            yy,
            style === "beans" ? 3.6 : 3,
            style === "rice" ? 1.5 : 2.05,
            paint(id, style === "beans" ? "ember" : i % 3 ? "cream" : "copper"),
            style === "beans" ? "#775545" : "#a48960",
            0.61,
          )}
          {stroke(
            `M${xx - 1.6} ${yy}q1.7-1 3.1 0`,
            style === "beans" ? "#f2be93" : "#f5e4ad",
            0.57,
          )}
        </g>
      );
    }),
  ]);
}

function slicedVegetables(id: string, x: number, y: number) {
  return moved(x, y, [
    ...[
      [-12, 8],
      [6, 10],
      [14, -3],
      [-3, -7],
      [-12, -1],
    ].map(([u, v], i) => [
      oval(u!, v!, 10, 6.8, paint(id, "ember"), "#b1643f", 1),
      oval(u!, v!, 5.5, 3.8, "#eab16e", "#c98451", 0.7),
      ...[0, 1, 2, 3, 4].map((t) => {
        const a = t * Math.PI * 0.4 + i / 5;
        return oval(
          u! + 6.6 * Math.cos(a),
          v! + 4.4 * Math.sin(a),
          0.8,
          0.85,
          "#efcc8e",
          "#c28155",
          0.55,
        );
      }),
    ]),
  ]);
}

function fishFillet(id: string) {
  return moved(
    15,
    9,
    [
      surface(id, "M-25 0l11-12q12-7 32-2l9 15-10 13-33 4-12-10Z", "ember", 1.3),
      fillPath("M-26 8l17 4 35-6-8 9-35 3Z", "#795346", "#694536", 0.82),
      stroke(
        "M-17-5q1 7 11 14m-1-20q2 8 13 14m-1-17q5 9 14 12m-5-13 9 11m-34 7 28-6",
        "#f0bf9f",
        1.12,
      ),
    ],
    0.82,
  );
}

function egg() {
  return moved(16, 6, [
    fillPath("M-16 7q-6-12 8-20 15-8 24 2 9 13-8 19-16 5-24-1Z", "#fff8e4", "#b6a98a", 0.9),
    oval(4, -4, 8.7, 6.3, "#dfad4c", "#bf8341", 1),
    stroke("M-1-8q6-3 10 0", "#f6d280", 1),
    oval(2, -5, 1.25, 1.1, "#e8c16c", "#dbad58", 0.65),
  ]);
}

export type Meal = "plant" | "grain" | "varied" | "vegetarian" | "morning";

export function naturalistMeal(id: string, x: number, y: number, scale: number, kind: Meal) {
  const textureId = id + "-meal-" + x + "-" + y;
  const rim = "M-59 2q2-36 58-38 55 0 60 33-1 33-59 38-54-4-59-33Z";
  return moved(
    x,
    y,
    [
      <defs key="salad">
        {gradient(
          textureId + "-a2-olive",
          [
            [0, "#a8bd76"],
            [0.51, "#528253"],
            [1, "#264f3a"],
          ],
          true,
        )}
      </defs>,
      grounding(id, 1, 39, 66),
      oval(0, 4, 58, 35, paint(id, "steel"), "#839399", 1),
      fillPath(rim, "#f8f2e7", "#a9977d", 1.25),
      oval(0, 0, 45, 28, "#efe6d5", "#c3b39a", 0.91),
      stroke("M-53 9q20 25 61 24 29-1 49-18", "#e7d8c0", 1.4),
      clip(
        id + "-food-" + x + "-" + y,
        rim,
        layers([
          kind === "morning"
            ? [
                grains(id, -16, -2, "oats"),
                ...[
                  [10, 4],
                  [17, 0],
                  [22, 9],
                  [30, 4],
                  [33, -6],
                  [24, -10],
                  [17, -10],
                  [36, 9],
                ].map(([u, v], i) => [
                  oval(u!, v!, 4.2, 3.9, i % 2 ? "#74547b" : "#a64463", "#66384f", 0.7),
                  stroke(
                    `M${u! - 1.7} ${v! - 1}l1.5-1.2 1.8 1.2`,
                    i % 2 ? "#b198bf" : "#df98a6",
                    0.78,
                  ),
                ]),
              ]
            : [
                leaves(textureId, -27, -3),
                grains(id, 3, -13, kind === "grain" ? "rice" : "beans"),
                kind === "plant" || kind === "grain"
                  ? slicedVegetables(id, 21, 11)
                  : kind === "vegetarian"
                    ? egg()
                    : fishFillet(id),
              ],
        ]),
      ),
    ],
    scale,
  );
}

export function grainSection(id: string, x: number, y: number, scale = 1) {
  const hull = "M-48 5q19-39 49-42 26-3 44 14 5 13-6 28-22 26-48 29-24-1-39-29Z";
  return moved(
    x,
    y,
    [
      surface(id, hull, "copper", 1.5),
      fillPath(
        "M-40 4q13-20 29-31 34-12 51 9 3 12-10 24-19 18-41 20-18-1-29-22Z",
        "#e3bf84",
        "#aa7c48",
        1.2,
      ),
      fillPath("M-30 4q18-28 41-28 19-1 25 10-10 17-28 23-22 11-38-5Z", "#f4e3b8", "#b59b62", 1.08),
      fillPath("M-38 8q18 5 28 11-9 4-15 0-5-5-13-11Z", "#aa7048", "#946343", 1.05),
      stroke("M-45 3q21-30 44-34m-39 43q19 15 38 14m15-3q17-7 26-25", "#f0d7a3", 1.15),
      clip(
        id + "-grain-section-" + x,
        hull,
        layers(
          Array.from({ length: 37 }, (_, i) =>
            oval(
              textureCoordinate(-39 + position(i, 6) * 79),
              textureCoordinate(-29 + position(i, 4) * 62),
              0.84,
              0.69,
              i % 3 ? "#c79863" : "#f9e3b7",
              "none",
            ),
          ),
        ),
      ),
    ],
    scale,
  );
}

export function printedPackage(id: string, x: number, y: number, ink: string) {
  return moved(
    x,
    y,
    [
      grounding(id, 0, 47, 45),
      fillPath("M-41-43l14-10h64l10 11v81l-10 10h-78Z", "#c2b5a2", "#71767a", 1.35),
      fillPath("M-41-43h76v92h-76Z", "#f1e7d3", "#8f897c", 1.2),
      fillPath("M35-43l12 1v81l-12 10Z", "#b8a992", "#8f897c", 1),
      fillPath("M-39-27h72v21h-72Z", ink, "#617075", 0.8),
      stroke("M-36-41h67m-65 74h65m-65-31h63m-62 7h29m-28 5h47m-47 6h32", "#948773", 1.04),
      ...[-26, -23, -20, -16, -15, -12, -8, -7, -5, -2, 3, 5].map((n, i) =>
        stroke(`M${n} 31v10`, "#5a655d", i % 3 ? 0.8 : 1.55),
      ),
    ],
    0.87,
  );
}

export function appleSection(id: string, x: number, y: number) {
  const shape =
    "M-46-13q5-22 26-21 13-1 20 7 11-8 24-5 25 4 25 22 2 17-11 34-15 17-32 10-13 9-27 4-23-8-28-25-3-9 3-26Z";
  return moved(x, y, [
    grounding(id, 1, 39, 45),
    surface(id, shape, "ember", 1.3),
    fillPath(
      "M-43-13q5-19 24-18 12 0 18 7 12-7 24-5 22 3 22 20 0 17-12 30-12 15-27 9-13 9-26 4-21-7-25-23-3-8 2-23Z",
      "#f6e5bb",
      "#ba8763",
      1.02,
    ),
    clip(
      id + "-apple-flesh-" + x,
      shape,
      layers(
        Array.from({ length: 44 }, (_, i) =>
          oval(
            textureCoordinate(-39 + position(i, 2) * 78),
            textureCoordinate(-29 + position(i, 6) * 57),
            0.94,
            0.7,
            i % 3 ? "#e1c48b" : "#fff0ce",
            "none",
          ),
        ),
      ),
    ),
    stroke("M-17-23q4 13 14 15 13-3 16-14m-25 46q9-14 16-17 13 2 18 12", "#d0aa75", 1.17),
    ...[
      [-12, 0, -12],
      [4, 2, 20],
      [13, 7, 30],
    ].map(([u, v, rot], i) => (
      <g key={i} transform={`translate(${u} ${v}) rotate(${rot})`}>
        {fillPath("M-2-6q7 1 5 8-2 5-6 2-4-4 1-10Z", "#8d5c40", "#72472f", 0.9)}
        {stroke("M-1-3q3 2 3 5", "#d8a56e", 0.92)}
      </g>
    )),
    stroke("M-1-26q4-11 1-20l3-1", "#6a5a3f", 2.4),
  ]);
}
