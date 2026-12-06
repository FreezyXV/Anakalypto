import { enginePlates } from "./refined/transport/aircraft";
import { airflowPlates } from "./refined/transport/airflow";
import { aerodynamicPlates } from "./refined/naturalist/aerodynamics";
import type { LessonDiagramKind } from "@/lib/lesson-visuals/registry";
import type { Plate } from "./detail100/plate";

const plates: Readonly<Partial<Record<LessonDiagramKind, Plate>>> = {
  ...aerodynamicPlates,
  windtunnel: airflowPlates.windtunnel,
  flaps: airflowPlates.flaps,
  winglet: airflowPlates.winglet,
  icing: airflowPlates.icing,
  drag: airflowPlates.drag,
  helicopter: airflowPlates.helicopter,
  turboprop: enginePlates.turboprop,
};

export function AeronauticsDrawing({
  kind,
  step,
  id,
}: {
  kind: LessonDiagramKind;
  step: number;
  id: string;
}) {
  return plates[kind]?.(step, id) ?? null;
}
