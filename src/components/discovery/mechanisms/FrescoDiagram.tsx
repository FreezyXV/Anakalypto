import { specimen, line, transfer } from "../../lesson-visuals/refined/atlas/Parts";
import { StageRail, type DiagramProps } from "./primitives";
import { MECHANISM_STAGES } from "@/lib/discovery/mechanisms";
export function FrescoDiagram({ state }: DiagramProps) {
  const stage = state.stage;
  const repair = state.scene === "retouch";
  const image = repair
    ? "chaux-retouche"
    : ["chaux-fraiche", "chaux-poudre", "chaux-poudre", "chaux-prise", "chaux-prise"][stage]!;
  return (
    <g key={String(repair) + stage}>
      <rect width="360" height="210" fill="white" />
      {specimen(image, 8, 7, 160, 137)}
      {specimen(
        repair
          ? "fresque-ecaillee"
          : stage === 0
            ? "bols-pigments"
            : stage === 1
              ? "molette-bleue"
              : stage === 2
                ? "cristaux"
                : "fresque-strates",
        200,
        8,
        151,
        135,
      )}
      {stage === 2 && !repair && (
        <>
          {transfer(64, 2, 64, 61)}
          {transfer(109, 2, 109, 66)}
        </>
      )}
      {line(282, 31, stage === 2 && !repair ? "CO₂ de l’air" : "")}
      <StageRail
        stage={stage}
        labels={MECHANISM_STAGES.fresco}
        currentLabel={repair ? "Retouche en surface" : undefined}
      />
    </g>
  );
}
