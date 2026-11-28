import { Arrow, C, Label, StageRail, Title, type DiagramProps } from "./primitives";
import { MECHANISM_STAGES } from "@/lib/discovery/mechanisms";
function House({ x, y, lit }: { x: number; y: number; lit: boolean }) {
  return (
    <g>
      <path
        d={`M${x - 21} ${y} l21 -18 l21 18 v35 h-42 Z`}
        fill="var(--art-metal)"
        stroke={C.ink}
        strokeWidth="2"
      />
      <path
        d={`M${x + 21} ${y}l13-8v35l-13 8Z`}
        fill="var(--art-stone)"
        stroke="#738678"
        strokeWidth="1.15"
      />
      <path d={`M${x - 21} ${y} l21 -18 l21 18 Z`} fill="var(--art-clay)" stroke="#68839b" />
      <rect
        x={x - 7}
        y={y + 8}
        width="14"
        height="14"
        fill={lit ? C.yellow : "#d6dfe9"}
        stroke={C.ink}
      />
    </g>
  );
}
export function GridDiagram({ state }: DiagramProps) {
  const s = state.stage;
  if (state.scene === "balance")
    return (
      <>
        <Title>Maintenir l’équilibre à chaque instant</Title>
        <rect
          x="32"
          y="77"
          width="71"
          height="66"
          rx="7"
          fill="#fff"
          stroke={C.ink}
          strokeWidth="2"
        />
        <circle cx="68" cy="110" r="19" fill="#fff1ba" stroke={C.ink} />
        <path d="M56 110 q6 -20 12 0 t12 0" fill="none" stroke={C.blue} strokeWidth="2" />
        <House x={290} y={97} lit />
        <Arrow x={113} y={108} dx={46} dy={0} />
        <Arrow x={204} y={108} dx={47} dy={0} />
        <circle cx="181" cy="106" r="21" fill="#fff" stroke={C.ink} strokeWidth="2" />
        <path d="M169 99 H193 M169 113 H193" stroke={C.green} strokeWidth="4" />
        <Label x={68} y={171} size={13}>
          Production
        </Label>
        <Label x={287} y={171} size={13}>
          Consommation
        </Label>
        <Label x={180} y={199} size={12}>
          Les câbles ne sont pas une réserve
        </Label>
      </>
    );
  return (
    <>
      <Title>Changer la tension le long du réseau</Title>
      <g>
        <path
          d="M15 119 V76 H56 V119 Z M15 76 L35 61 L56 76"
          fill="var(--art-metal)"
          stroke={C.ink}
          strokeWidth="2"
        />
        <path
          d="M55 76l10-8v42l-9 9Z"
          fill="var(--art-stone)"
          stroke="#698375"
          strokeWidth="1.05"
        />
        <path d="M18 113h35m-31-24h26" stroke="#dfdab5" strokeWidth="1.1" />
        <circle cx="36" cy="99" r="12" fill="#fff" stroke="#8ca1b6" />
        <path d="M27 99 q4 -12 9 0 t9 0" fill="none" stroke={C.blue} strokeWidth="1.5" />
        <Label x={36} y={138} size={11}>
          Centrale
        </Label>
      </g>
      <g opacity={s >= 1 ? 1 : 0.6}>
        <rect x="78" y="89" width="31" height="31" rx="4" fill="var(--art-ivory)" stroke={C.ink} />
        <path
          d="M86 96 q7 2 0 5 q7 2 0 5 q7 2 0 5 M98 96 q-7 2 0 5 q-7 2 0 5 q-7 2 0 5"
          fill="none"
          stroke="#a97c32"
          strokeWidth="1.3"
        />
        <Label x={94} y={81} size={14} color={C.orange}>
          ↑ V
        </Label>
        <Label x={94} y={138} size={11}>
          Élever
        </Label>
      </g>
      <g opacity={s >= 2 ? 1 : 0.6}>
        <path
          d="M159 117 L179 43 L201 117 M159 117 L193 83 L168 82 L186 65"
          stroke="#8aa095"
          strokeWidth="1.3"
          fill="none"
        />
        <path
          d="M156 120 L176 46 L197 120 M163 91 H189 M157 69 H196 M151 55 H202 M156 120 L188 91 L163 91 L183 66"
          stroke={C.ink}
          strokeWidth="2"
          fill="none"
        />
        <Label x={177} y={138} size={11}>
          Transport
        </Label>
      </g>
      <g opacity={s >= 3 ? 1 : 0.6}>
        <rect x="233" y="89" width="31" height="31" rx="4" fill="var(--art-ivory)" stroke={C.ink} />
        <path
          d="M241 96 q7 2 0 5 q7 2 0 5 q7 2 0 5 M253 96 q-7 2 0 5 q-7 2 0 5 q-7 2 0 5"
          fill="none"
          stroke="#a97c32"
          strokeWidth="1.3"
        />
        <Label x={249} y={81} size={14} color={C.orange}>
          ↓ V
        </Label>
        <Label x={249} y={138} size={11}>
          Abaisser
        </Label>
      </g>
      <g opacity={s >= 4 ? 1 : 0.6}>
        <House x={316} y={85} lit={s >= 4} />
        <Label x={316} y={138} size={11}>
          230 V
        </Label>
      </g>
      <path
        d="M56 104 H78 M109 104 H151 M202 104 H233 M264 104 H294"
        stroke="#bac4d1"
        strokeWidth="3"
      />
      <path
        d={
          [
            "M56 104 H66",
            "M56 104 H78",
            "M56 104 H78 M109 104 H151",
            "M56 104 H78 M109 104 H151 M202 104 H233",
            "M56 104 H78 M109 104 H151 M202 104 H233 M264 104 H294",
          ][s]
        }
        stroke={C.blue}
        strokeWidth="3"
      />
      <StageRail stage={s} labels={MECHANISM_STAGES.grid} />
    </>
  );
}
