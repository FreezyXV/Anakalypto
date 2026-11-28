import { Arrow, C, Label, Stop, Title, type DiagramProps } from "./primitives";
export function PhotosynthesisDiagram({ state }: DiagramProps) {
  return (
    <>
      <Title>
        {state.active ? "Lumière : énergie pour la feuille" : "Sans nouvel apport de lumière"}
      </Title>
      <path
        d="M64 162q60 15 147-15 65-29 83-94"
        fill="none"
        stroke="#58775a"
        strokeWidth="4"
        opacity=".65"
      />
      <path
        d="M70 154 C55 76 126 43 292 54 C285 133 193 179 70 154 Z"
        fill="var(--art-leaf)"
        stroke={C.green}
        strokeWidth="2"
      />
      <path
        d="M62 166 L274 66 M103 145 L96 98 M161 116 L170 65 M211 94 L247 105"
        stroke="#72a77b"
        strokeWidth="1.5"
        fill="none"
        opacity="0.45"
      />
      <path
        d="M77 143q68-22 103-52 42-31 93-33M90 132q-4-26 5-42m18 36q5-20 10-33m41-3-3-26m30 18 13-19m29 4 31 11"
        stroke="#d5d7a0"
        fill="none"
        strokeWidth="1.25"
        opacity=".8"
      />
      <circle
        cx="35"
        cy="52"
        r="15"
        fill={state.active ? "var(--art-gold)" : "var(--art-stone)"}
        stroke={C.ink}
      />
      <path
        d="M35 30 V24 M35 74 V80 M13 52 H7 M57 52 H63 M19 36 L14 31 M51 68 L56 73"
        stroke={state.active ? C.orange : C.muted}
        strokeWidth="2"
      />
      <Arrow x={55} y={69} dx={39} dy={27} color={C.orange} dim={!state.active} />
      {!state.active && <Stop x={77} y={83} />}
      <rect x="86" y="101" width="83" height="46" rx="8" fill="var(--art-ivory)" stroke={C.blue} />
      <Label x={127} y={119} size={13}>
        Eau : H₂O
      </Label>
      <Label x={127} y={137} size={13}>
        {state.active ? "O₂ libéré" : "Disponible"}
      </Label>
      <Arrow x={127} y={99} dx={0} dy={-37} dim={!state.active} />
      <Label x={126} y={48} color={C.blue}>
        O₂
      </Label>
      <rect
        x="195"
        y="101"
        width="83"
        height="46"
        rx="8"
        fill={state.active ? "var(--art-gold)" : "var(--art-ivory)"}
        stroke={C.green}
      />
      <Label x={236} y={118} size={13}>
        Calvin
      </Label>
      <Label x={236} y={138} size={13}>
        {state.active ? "Sucre" : "ATP requis"}
      </Label>
      <Arrow x={310} y={122} dx={-30} dy={0} color={C.green} />
      <Label x={314} y={101} color={C.green}>
        CO₂
      </Label>
      <Arrow x={171} y={125} dx={22} dy={0} color={C.orange} dim={!state.active} />
      <Label x={185} y={79} size={12} color={C.orange}>
        ATP / NADPH
      </Label>
      <path d="M174 87 H195" stroke={C.orange} strokeWidth="2" />
      <Label x={180} y={175} size={12}>
        Vue symbolique à l’intérieur d’une feuille
      </Label>
      <Label x={180} y={201} size={13}>
        O₂ de l’eau · carbone du sucre du CO₂
      </Label>
    </>
  );
}
