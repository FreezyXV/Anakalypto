import { pistonState } from "@/lib/discovery/visual-state";
import { specimen, line, transfer } from "../lesson-visuals/refined/atlas/Parts";

const gases = ["#c6e6f4", "#f7e0af", "#ffba6e", "#d5d0c4"];

export function PistonDiagram({ value, phase }: { value: number; phase?: number }) {
  const state = pistonState(value, phase);
  const { crankX, crankY, pistonY } = state;
  const pinY = pistonY + 7;
  const angle = (Math.atan2(180 - crankX, crankY - pinY) * 180) / Math.PI;
  const end = state.cycleComplete;
  return (
    <g>
      <rect width="360" height="210" fill="white" />
      {line(180, 19, end ? "Cycle terminé" : state.phase + 1 + " · " + state.name)}
      <g transform="translate(0 9) scale(1 .85)">
        <rect
          x={150}
          y={38}
          width={60}
          height={pinY - 38 - 26}
          fill={gases[state.phase]}
          opacity={0.88}
        />
        {specimen("chemise-atlas", 131, 34, 98, 137)}
        <g transform={`translate(180 181) rotate(${state.crankAngle})`}>
          {specimen("volant-inertie", -40, -40, 80)}
        </g>
        <g transform={`translate(180 ${pinY}) rotate(${angle})`}>
          {specimen("bielle-usinee", -52.5, -17.5, 105, 105)}
        </g>
        <g data-phase={state.phase} style={{ transform: `translateY(${pistonY}px)` }}>
          {specimen("piston-alu", 125, -48, 110, 110)}
        </g>
        {[state.intakeOpen, state.exhaustOpen].map((open, n) => (
          <g key={n} transform={`translate(${n ? 197 : 163} ${open ? 36 : 29})`}>
            <path d="M0 -4V16" stroke="#45505a" strokeWidth="4" />
            <path d="M-8 16h16" stroke="#5b6673" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
        {state.intakeOpen && transfer(94, 40, 158, 56)}
        {state.exhaustOpen && transfer(202, 56, 267, 39, "#ae4517")}
        {state.spark && (
          <path d="M184 41L175 53L182 52L177 63L189 49H182Z" fill="#fff7a4" stroke="#9e4715" />
        )}
        {state.downward ? transfer(245, 63, 245, 114, "#9d461f") : transfer(245, 114, 245, 63)}
        {line(63, 45, "Admission")}
        {line(293, 45, "Échappement")}
        {line(57, 97, "Piston")}
        {transfer(91, 91, 152, pistonY + 6)}
        {line(51, 157, "Bielle")}
        {transfer(86, 151, (180 + crankX) / 2, (pinY + crankY) / 2)}
        {line(298, 182, "Vilebrequin")}
        <path d={`M248 176L${crankX} ${crankY}`} stroke="#315675" strokeWidth="1.5" />
      </g>
    </g>
  );
}
