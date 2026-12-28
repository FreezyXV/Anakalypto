import { trace } from "../../lesson-visuals/refined/atlas/Parts";
import { useId } from "react";
import { Arrow, Stop, type DiagramProps } from "./primitives";
import { block, fillPath, label, oval, stroke } from "../../lesson-visuals/detail100/plate";
import {
  cold,
  dark,
  fastener,
  forest,
  heat,
  link,
  naturalistPlate,
  paint,
  surface,
} from "../../lesson-visuals/refined/transport/plate";
import { aircraftTop } from "../../lesson-visuals/refined/naturalist/aircraft";

function Control({
  id,
  x,
  kind,
}: {
  id: string;
  x: number;
  kind: "sensor" | "computer" | "servo";
}) {
  const title = { sensor: "Capteurs", computer: "Calculateur", servo: "Servomoteurs" }[kind];
  return (
    <g transform={`translate(${x} 125)`}>
      <path
        d="M0 5l8-5h83l8 6v36l-7 5H0Z"
        fill={paint(id, "steel")}
        stroke="#485e6d"
        strokeWidth="1.25"
      />
      <path
        d="M5 8h88v23H5Z"
        fill={kind === "computer" ? "#4d6f5c" : "#203b4f"}
        stroke="#435c6a"
        strokeWidth="1"
      />
      {kind === "sensor" ? (
        <path
          d="M13 21h7l4-7 6 13 6-10 5 4h10l6-6 6 11 5-6h15"
          stroke="#abd3e7"
          fill="none"
          strokeWidth="1.6"
        />
      ) : kind === "computer" ? (
        <>
          <path
            d="M14 14h65m-64 4h65m-66 6h64m-63 3h60m-54-16v19m22-19v19m18-19v19m16-19v19"
            stroke="#9ebfa1"
            strokeWidth="1"
          />
          <path
            d="M22 13h12v13H22Zm28 0h12v13H50Zm26 0h10v13H76Z"
            fill="#243d43"
            stroke="#c4b887"
            strokeWidth="1"
          />
        </>
      ) : (
        <>
          <path d="M12 15h34l9 5-9 5H12Z" fill={paint(id, "steel")} stroke="#8ba9b9" />
          <path d="M51 18h23l12 4-12 4H51Z" fill={paint(id, "copper")} stroke="#ac8e68" />
          <path d="M20 17v6m6-6v6m6-6v6m6-6v6" stroke="#5d7d91" strokeWidth=".9" />
        </>
      )}
      <circle cx="7" cy="39" r="1.5" fill="#5a7282" />
      <circle cx="91" cy="39" r="1.5" fill="#5a7282" />
      {label(49, 44, title, dark)}
    </g>
  );
}

export function AutopilotDiagram({ state }: DiagramProps) {
  const id = `autopilot-${useId().replace(/:/g, "")}`;
  const gust = state.scene === "gust";
  return naturalistPlate([gust ? "Une rafale écarte l’avion" : "Tenir une consigne"], [], () => [
    surface(id, "M24 49l7-7h110l10 7v40H24Z", "iron", 1.2),
    block(31, 50, 112, 29, "#dbe6e7", "#587987", 3),
    ...fastener(30, 84, 1.45),
    ...fastener(144, 84, 1.45),
    stroke("M40 55h89", cold, 1.45, "4 4"),
    oval(63, 55, 2.4, 2.4, cold, "#eef1ef"),
    label(84, 74, "Consigne", dark),
    stroke("M88 89v17h92v13", heat, 1.5, "4 4"),
    aircraftTop(id, 281, 71, 0.87, gust ? -12 : 0, state.active),
    link(207, 48, "Gouvernes", "M212 53l91 15", forest),
    gust && <Arrow key="gust" x={196} y={65} dx={40} dy={-8} color={cold} />,
    state.active && <Arrow key="command" x={295} y={81} dx={14} dy={-8} color={forest} />,
    <Control key="sensor" id={id} x={12} kind="sensor" />,
    <Control key="computer" id={id} x={130} kind="computer" />,
    <Control key="servo" id={id} x={248} kind="servo" />,
    <Arrow key="sensing" x={113} y={142} dx={14} dy={0} color={cold} />,
    <Arrow key="control" x={230} y={142} dx={14} dy={0} color={forest} dim={!state.active} />,
    state.active
      ? trace("M298 125h43V95h-32", forest, 2.05)
      : stroke("M298 125h43V95h-32", "#96a6a7", 2.05, "4 4"),
    !state.active && <Stop key="stop" x={341} y={110} />,
    stroke("M256 97H62v25", cold, 2.1),
    <Arrow key="feedback" x={62} y={116} dx={0} dy={6} color={cold} />,
    fillPath("M51 177h258v19H51Z", "#f1f5f4", "none"),
    label(180, 191, state.active ? "Mesure → calcul → correction" : "Commande manuelle", dark),
  ])(0, id);
}
