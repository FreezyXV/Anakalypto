import { operationsPlates } from "./refined/transport/operations";
import { airframePlates } from "./refined/transport/airframes";
import { navigationPlates } from "./refined/naturalist/navigation";
import type { LessonDiagramKind } from "@/lib/lesson-visuals/registry";
import type { Plate } from "./detail100/plate";

const plates: Readonly<Partial<Record<LessonDiagramKind, Plate>>> = {
  ...operationsPlates,
  adsb: airframePlates.adsb,
  recorders: airframePlates.recorders,
  ...navigationPlates,
};

export function FlightSystemsDrawing({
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
