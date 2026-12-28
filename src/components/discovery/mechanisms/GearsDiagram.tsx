import { gearsModel } from "@/lib/discovery/models";
import { Label, Title, type DiagramProps } from "./primitives";

// Orthographic Blender renders use the same module. Pitch diameters are 90 and 135.
function Gear({ x, angle, large = false }: { x: number; angle: number; large?: boolean }) {
  const half = large ? 78.75 : 56.25;
  const marker = large ? 54 : 31;
  return (
    <g transform={`translate(${x} 109) rotate(${angle})`}>
      <image
        transform={large ? "rotate(10)" : undefined}
        href={large ? "/atlas/roue-18.webp" : "/atlas/roue-12.webp"}
        x={-half}
        y={-half}
        width={2 * half}
        height={2 * half}
      />
      <path d={`M13 0H${marker}`} stroke="#fff" strokeWidth="5.8" strokeLinecap="round" />
      <path
        d={`M13 0H${marker}`}
        stroke={large ? "#0b4675" : "#8e360e"}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx={marker}
        r="5.4"
        fill={large ? "#0b4675" : "#8e360e"}
        stroke="#fff"
        strokeWidth="1.8"
      />
    </g>
  );
}
export function GearsDiagram({ state }: DiagramProps) {
  const m = gearsModel(state.amount);
  return (
    <g>
      <rect x="1" y="1" width="358" height="208" rx="20" fill="#fff" />
      <Title>12 dents entraînent 18 dents</Title>

      <g fill="#e1e9ed" stroke="#5b6d7f" strokeWidth="1.5">
        <circle cx="111.5" cy="109" r="8.5" />
        <circle cx="224" cy="109" r="8.5" />
      </g>
      <Gear x={111.5} angle={m.driverAngle} />
      <Gear x={224} angle={m.drivenAngle} large />

      <Label x={93} y={204} size={16} color="#863d0d">
        Entrée · {Math.round(m.driverAngle)}° ↻
      </Label>
      <Label x={241} y={204} size={16} color="#164f75">
        Sortie · {Math.round(Math.abs(m.drivenAngle))}° ↺
      </Label>
    </g>
  );
}
