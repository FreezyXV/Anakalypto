import { fillPath, layers, moved, oval, stroke } from "../../detail100/plate";
import { dark, fastener, paint, surface } from "../transport/plate";

type AircraftGeometry = "airliner" | "glider" | "light";

export function aircraft(
  id: string,
  x: number,
  y: number,
  scale = 1,
  angle = 0,
  geometry: AircraftGeometry = "airliner",
) {
  const glider = geometry === "glider";
  const airliner = geometry === "airliner";
  const body = glider
    ? "M-71 6l12-5-7-28h7l16 27 44-1q31-12 47-8 21 5 26 13-7 11-35 12l-87-6-21 2Z"
    : "M-70 9l8-6-5-27h9l22 24h74q25 0 34 8 9 10-17 13h-93l-27-7Z";
  const wing = glider ? "M-12 10l29 1-56 34-28 3 21-12Z" : "M-12 15l34 1-31 31-20 1 4-9Z";
  return moved(
    x,
    y,
    [
      <g key="airframe" transform={`rotate(${angle})`}>
        {surface(
          id,
          glider ? "M-1 0l32-2 42-32-14-1-42 23Z" : "M-8 0l34 1 26-28-14 3-17 9Z",
          "steel",
          1.15,
        )}
        {surface(id, body, "steel", 1.3)}
        {fillPath(
          glider ? "M23-4q12-7 23-5 11 2 17 7l-40 1Z" : "M53 4l12 1 4 5-16-2Z",
          "#38596e",
          "#304658",
          0.9,
        )}
        {stroke(
          glider ? "M-58 5l91 5 28-2m-19-14v6" : "M-62 7l28 3h83m-82 6h85m-42-9v12m38-14v13",
          "#8397a3",
          1.1,
        )}
        {stroke(glider ? "M-57-23l7 22m-10 5 13-2" : "M-59-20l18 22m-17 2 16-2", "#e7f0f3", 1.25)}
        {airliner &&
          layers(
            [-32, -21, -10, 1, 12, 23, 34, 45].map((a) =>
              oval(a, 8.5, 2.1, 1.8, "#3d5a6e", "#9db0bf"),
            ),
          )}
        {surface(id, wing, "steel", 1.15)}
        {stroke(
          glider ? "M-54 42l54-30m-25 16 19-4" : "M-24 43l36-25m-21 10 15-2m-3 5-16 13",
          "#698494",
          1.05,
        )}
        {airliner && surface(id, "M-4 22h23q7 1 8 8-3 9-12 10H-4Z", "iron", 1)}
        {airliner && oval(22, 31, 3.8, 6.2, paint(id, "soot"), dark)}
        {geometry === "light" && stroke("M76 -6v33m-6-17h11", "#496473", 2)}
        {layers(fastener(-14, 23, 1.2))}
      </g>,
    ],
    scale,
  );
}

export function aircraftTop(
  id: string,
  x: number,
  y: number,
  scale = 1,
  angle = 0,
  active = false,
) {
  return moved(
    x,
    y,
    [
      <g key="airframe-top" transform={`rotate(${angle})`}>
        {surface(
          id,
          "M0-51q7 4 8 25v8l47 31 9 10-11-3L8 4 6 34l17 10v5L4 44l-4 8-4-8-19 5v-5l17-10-2-30-45 16-11 3 9-10 47-31v-8q1-21 8-25Z",
          "steel",
          1.3,
        )}
        {surface(id, "M-36 13l16-15h8v23h-9l-3-7Zm72 0-16-15h-8v23h9l3-7Z", "iron", 1)}
        {stroke("M0-32v64m-52-15 43-16m60 16L10 1M-19 43L-4 39m23 4L4 39", "#6b8394", 1.25)}
        {fillPath("M-4-38q4-6 8 0v5h-8Z", "#2b4a63", "#638497", 0.9)}
        {stroke("M-46 17l19-7m72 7-19-7", active ? "#218374" : "#b3c5ce", active ? 3 : 1.55)}
        {oval(0, 29, 1.4, 1.4, "#d4e5e9", dark)}
      </g>,
    ],
    scale,
  );
}
