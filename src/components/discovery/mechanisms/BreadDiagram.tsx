import { specimen, line, transfer, motion } from "../../lesson-visuals/refined/atlas/Parts";
import type { DiagramProps } from "./primitives";

export function BreadDiagram({ state }: DiagramProps) {
  const microbes = state.scene === "microbes";
  return (
    <g key={String(state.active) + String(microbes)}>
      <rect width="360" height="210" fill="white" />
      {microbes ? (
        <>
          {specimen("levures-bourgeon", 9, 6, 104, 89)}
          {transfer(116, 51, 170, 51)}
          {line(259, 45, "Levures")}
          {line(259, 72, "Surtout du CO₂")}
          {specimen("lactobacilles", 9, 110, 104, 90)}
          {transfer(116, 154, 170, 154)}
          {line(259, 149, "Bactéries")}
          {line(259, 176, "Surtout des acides")}
        </>
      ) : (
        <>
          {specimen("levain-pot", 6, 32, 115, 126)}
          {state.active && transfer(120, 98, 164, 98)}
          <g className={state.active ? motion.rise : undefined}>
            {specimen(state.active ? "mie-ouverte" : "pate-plate", 163, 9, 187, 154)}
          </g>
          {line(68, 191, state.active ? "Levain ajouté" : "Levain à part")}
          {line(252, 191, state.active ? "Bulles de CO₂" : "Pâte plate")}
        </>
      )}
    </g>
  );
}
