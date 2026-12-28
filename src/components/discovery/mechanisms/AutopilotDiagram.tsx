import { autopilot } from "../../lesson-visuals/refined/atlas/Navigation";
import type { DiagramProps } from "./primitives";

export function AutopilotDiagram({ state }: DiagramProps) {
  return autopilot(state.active, state.scene === "gust");
}
