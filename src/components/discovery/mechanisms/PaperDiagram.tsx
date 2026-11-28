import { C, Label, StageRail, Title, type DiagramProps } from "./primitives";
import { MECHANISM_STAGES } from "@/lib/discovery/mechanisms";
export function PaperDiagram({ state }: DiagramProps) {
  const s = state.stage;
  return (
    <>
      <Title>Retirer l’eau, garder les fibres</Title>
      <g opacity={s === 0 ? 1 : 0.65}>
        <path d="M17 54 V115 H63 V54" fill="var(--art-water)" stroke={C.ink} strokeWidth="2" />
        <ellipse
          cx="40"
          cy="54"
          rx="23"
          ry="6"
          fill="var(--art-ivory)"
          stroke="#809183"
          strokeWidth="1.2"
        />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${24 + i * 6} ${73 + (i % 2) * 16} l16 7`}
            stroke="#987548"
            strokeWidth="2"
          />
        ))}
        <Label x={40} y={42} size={12}>
          Pâte
        </Label>
      </g>
      <g opacity={s >= 1 ? 1 : 0.6}>
        <path
          d="M74 105l14-8h43l-4 14H77Z"
          fill="var(--art-stone)"
          stroke="#789182"
          strokeWidth="1.1"
        />
        <path d="M78 108 H128 M78 115 H128" stroke={C.ink} strokeWidth="2" />
        {[80, 89, 98, 107, 116, 125].map((x) => (
          <path key={x} d={`M${x} 108 V115`} stroke={C.ink} />
        ))}
        <path d="M84 124 V140 M103 123 V145 M122 124 V136" stroke={C.blue} strokeWidth="2" />
        <Label x={103} y={64} size={12}>
          Toile
        </Label>
        <Label x={103} y={148} size={11} color={C.blue}>
          Eau ↓
        </Label>
      </g>
      <g opacity={s >= 2 ? 1 : 0.6}>
        <path
          d="M170 69h16q12 4 12 15t-13 15h-16Zm0 35h15q14 2 14 15t-12 15h-17Z"
          fill="var(--art-stone)"
          stroke="#6b837c"
          strokeWidth="1"
        />
        <circle cx="173" cy="84" r="15" fill="var(--art-metal)" stroke="#617a91" strokeWidth="2" />
        <circle cx="173" cy="119" r="15" fill="var(--art-metal)" stroke="#617a91" strokeWidth="2" />
        <circle cx="173" cy="84" r="4" fill="#8f9faf" />
        <circle cx="173" cy="119" r="4" fill="#8f9faf" />
        <path d="M170 140 V150 M181 140 V148" stroke={C.blue} strokeWidth="2" />
        <Label x={173} y={64} size={12}>
          Presses
        </Label>
      </g>
      <g opacity={s >= 3 ? 1 : 0.6}>
        <path
          d="M242 76h13q15 9 15 22t-12 23h-17Z"
          fill="var(--art-clay)"
          stroke="#8f7956"
          strokeWidth="1"
        />
        <circle cx="241" cy="99" r="23" fill="var(--art-gold)" stroke={C.orange} strokeWidth="2" />
        <circle cx="241" cy="99" r="7" fill="#fff3c3" stroke={C.orange} />
        <path
          d="M226 67 q-5 -7 0 -13 M241 67 q-5 -7 0 -13 M256 67 q-5 -7 0 -13"
          fill="none"
          stroke={C.orange}
          strokeWidth="2"
        />
        <Label x={241} y={145} size={12}>
          Chaleur
        </Label>
      </g>
      <g opacity={s >= 4 ? 1 : 0.6}>
        <circle cx="317" cy="101" r="21" fill="var(--art-metal)" stroke={C.ink} strokeWidth="2" />
        <path
          d="M317 98 q-12 -12 -13 4 q2 17 19 9 q14 -8 3 -23"
          fill="none"
          stroke={C.orange}
          strokeWidth="2"
        />
        <Label x={317} y={145} size={12}>
          Bobine
        </Label>
      </g>
      <path
        d="M62 101 H157 M187 101 H218 Q221 72 241 72 Q265 75 267 101 H296"
        fill="none"
        stroke="#d6c1a1"
        strokeWidth="4"
      />
      <path
        d={
          [
            "M62 101 H72",
            "M62 101 H151",
            "M62 101 H157 M187 101 H205",
            "M62 101 H157 M187 101 H218 Q221 72 241 72 Q265 75 267 101 H284",
            "M62 101 H157 M187 101 H218 Q221 72 241 72 Q265 75 267 101 H296",
          ][s]
        }
        fill="none"
        stroke={C.orange}
        strokeWidth="3"
      />
      <StageRail stage={s} labels={MECHANISM_STAGES.paper} />
    </>
  );
}
