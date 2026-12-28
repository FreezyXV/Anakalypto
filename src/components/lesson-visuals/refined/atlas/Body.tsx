import { specimen, motion, flow, trace, transfer, point, line, water, leaf, amber } from "./Parts";

export function thirst(s: number) {
  if (!s)
    return (
      <>
        {specimen("sang-rouge", 4, 45, 103, 127)}
        {specimen("osmose", 125, 31, 224, 145)}
        {transfer(118, 100, 150, 100)}
        {line(55, 191, "Sang")}
        {line(239, 193, "Volume égal")}
        {line(239, 215, "Plus de solutés à droite")}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("cerveau", 83, 10, 199, 192)}
        {point(64, 46, "Cerveau", 144, 69)}
        {point(74, 187, "Régulation", 163, 107)}
        {flow("M138 102Q162 144 202 103", amber)}
      </>
    );
  return (
    <>
      {specimen("eau", 12, 42, 90, 120)}
      {transfer(94, 117, 131, 117)}
      {specimen("gorge", 135, 10, 193, 184)}
      {flow("M160 95Q243 72 253 165")}
      {point(89, 190, "Bouche", 166, 101)}
    </>
  );
}

export function drinking(s: number) {
  if (!s)
    return (
      <>
        {specimen("trouble", 12, 37, 135, 130)}
        {transfer(145, 104, 197, 104)}
        {specimen("decantee", 199, 36, 142, 132)}
        {point(219, 192, "Dépôt", 263, 150)}
        {line(83, 190, "En suspension")}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("bouillons", 40, 43, 234, 133)}
        {[141, 181, 212].map((x) => (
          <g key={x} className={motion.rise}>
            {flow(`M${x} 79q-9-10 0-19t0-19`, water, 1.8)}
          </g>
        ))}
        {point(292, 60, "Vapeur", 201, 68)}
      </>
    );
  return (
    <>
      {specimen("chimique", 8, 41, 134, 121)}
      {specimen("labo", 222, 35, 129, 130)}
      {trace("M154 81L204 134M154 134L204 81", amber, 5)}
      {line(78, 187, "Pollution")}
      {line(275, 187, "Autre source")}
    </>
  );
}

export function fibre(s: number) {
  if (!s)
    return (
      <>
        {specimen("fibres", 12, 27, 138, 135)}
        {specimen("digestion-fibre", 204, 32, 143, 141)}
        {transfer(147, 93, 207, 93)}
        {line(80, 192, "Fibres")}
        {line(274, 192, "Intestin")}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("colon", 7, 33, 138, 142)}
        {line(78, 191, "Côlon")}
        {transfer(143, 102, 180, 102)}
        {specimen("flore", 184, 32, 150, 144)}
        {line(258, 193, "Microbiote")}
      </>
    );
  return (
    <>
      {specimen("flore", 11, 44, 118, 116)}
      {specimen("muqueuse", 199, 35, 144, 138)}
      {flow("M118 117Q158 67 220 95", leaf)}
      {transfer(195, 86, 219, 94, leaf)}
      {line(170, 58, "Acides gras")}
      {line(265, 196, "Cellules")}
    </>
  );
}
