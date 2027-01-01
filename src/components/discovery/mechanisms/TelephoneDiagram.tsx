import { specimen, line, motion } from "../../lesson-visuals/refined/atlas/Parts";
import type { DiagramProps } from "./primitives";

export function TelephoneDiagram({ state }: DiagramProps) {
  const voice = state.active;
  return (
    <g>
      <rect width="360" height="210" fill="#fff" />
      {specimen("a153-microtel", 5, 15, 104, 108)}
      {specimen("cuivre-fil", 120, 29, 120, 88)}
      {specimen("a153-ecouteur", 251, 15, 104, 108)}
      {[56, 180, 304].map((x, i) => (
        <g key={x} transform={`translate(${x - 46} 142)`}>
          <path d="M0 0H92" stroke="#90a5b6" strokeWidth="1.5" />
          <path
            d={
              voice
                ? "M0 0Q5 -30 10 0T20 0Q25 -15 30 0T40 0Q46 -37 52 0T64 0Q71 -16 78 0T92 0"
                : "M0 0H92"
            }
            stroke={i === 1 ? "#a34219" : "#006487"}
            strokeWidth={2.8}
            fill="none"
          />
          {voice && (
            <path
              d="M0 0H92"
              stroke="white"
              strokeDasharray="3 14"
              strokeWidth="2"
              className={motion.current}
            />
          )}
        </g>
      ))}
      {line(56, 183, "Voix")}
      {line(180, 183, "Courant")}
      {line(304, 183, "Écouteur")}
    </g>
  );
}
