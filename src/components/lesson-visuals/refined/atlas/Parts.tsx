import { layers } from "../../detail100/plate";
import type { CSSProperties, ReactNode } from "react";
import { arrow } from "../../detail100/plate";
import { whiteLabel, whiteLink } from "../transport/plate";
import motion from "./Motion.module.css";

export { motion };
export const water = "#116e9b",
  amber = "#aa4a1f",
  leaf = "#226852",
  graphite = "#243c50";
export function specimen(name: string, x: number, y: number, w: number, h = w) {
  return (
    <image
      href={`/atlas/${name}.webp`}
      x={x}
      y={y}
      width={w}
      height={h}
      preserveAspectRatio="xMidYMid meet"
      className={motion.specimen}
    />
  );
}
export function line(x: number, y: number, text: string) {
  return whiteLabel(x, y, text);
}
export function point(x: number, y: number, text: string, px: number, py: number) {
  return (
    <g>
      {layers(whiteLink(x, y, text, `M${x} ${y + (py > y ? 5 : -14)}L${px} ${py}`))}
      <circle cx={px} cy={py} r={2.8} fill={graphite} stroke="#fff" strokeWidth={1.2} />
    </g>
  );
}
export function flow(d: string, color = water, width = 2.65) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="white" strokeWidth={width + 2.6} opacity=".82" />
      <path
        d={d}
        stroke={color}
        strokeWidth={width}
        strokeDasharray="9 9"
        className={motion.current}
      />
    </g>
  );
}
export function trace(d: string, color = water, width = 2) {
  return (
    <path
      d={d}
      stroke={color}
      fill="none"
      pathLength={100}
      strokeWidth={width}
      strokeLinecap="round"
      className={motion.trace}
    />
  );
}
export function transfer(x: number, y: number, u: number, v: number, tone = water) {
  return (
    <g>
      {arrow(x, y, u, v, tone)}
      <path
        d={`M${x} ${y}L${u} ${v}`}
        fill="none"
        stroke="#fff"
        opacity=".8"
        strokeWidth="1.45"
        strokeDasharray="2 16"
        className={motion.current}
      />
    </g>
  );
}
export function shift(node: ReactNode, x: number, y: number) {
  return (
    <g style={{ "--dx": x + "px", "--dy": y + "px" } as CSSProperties} className={motion.slide}>
      {node}
    </g>
  );
}
export function rain(x: number, y: number, columns = 5) {
  return (
    <g>
      {Array.from({ length: columns }, (_, i) => (
        <g key={i} transform={`translate(${x + i * 14} ${y + (i % 3) * 6})`}>
          <path
            className={motion.drop}
            style={{ animationDelay: i * 103 + "ms" }}
            d="M0-6Q-8 4 0 5Q8 4 0-6Z"
            fill="#287eae"
            stroke="white"
            strokeWidth={1.1}
          />
        </g>
      ))}
    </g>
  );
}
export function pair(first: string, left: string, second: string, right: string) {
  return (
    <>
      {specimen(first, 15, 37, 156, 136)}
      {specimen(second, 189, 37, 156, 136)}
      {line(93, 193, left)}
      {line(267, 193, right)}
    </>
  );
}
