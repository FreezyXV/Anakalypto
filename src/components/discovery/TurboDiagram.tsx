import { specimen, line, transfer, motion } from "../lesson-visuals/refined/atlas/Parts";
const warm = "#a9481c";
export function TurboDiagram({ value }: { value: number }) {
  const speed = Math.max(0, Math.min(value, 100));
  const running = speed > 0;
  return (
    <g>
      <rect width="360" height="210" fill="white" />
      {line(180, 20, "Arbre commun")}
      {line(296, 20, `Débit ${speed} %`)}
      <rect x="22" y="152" width="316" height="6" rx="3" fill="#dbe5ed" />
      {running && <rect x="22" y="152" width={3.16 * speed} height="6" rx="3" fill="#096589" />}
      <g transform="translate(360 0) scale(-1 1)">{specimen("turbo-coupe", 44, 27, 272, 137)}</g>
      <path d="M180 25V93" stroke="#152430" strokeWidth="1.75" />
      <path d="M133 98H227" stroke="#394a54" strokeWidth={7} />
      <path d="M133 97H227" stroke="#bcc6cd" strokeWidth={2} />
      {[true, false].map((exhaust) => (
        <g key={String(exhaust)} transform={`translate(${exhaust ? 133 : 227} 98)`}>
          <g
            className={running ? motion.rotor : undefined}
            style={{
              animationDuration: 4 - speed * 0.033 + "s",
              animationIterationCount: 3,
              transformBox: "fill-box",
              transformOrigin: "center",
              transform: "rotate(" + speed * 2.7 + "deg)",
            }}
          >
            {specimen(exhaust ? "rouet-chaud" : "rouet-froid", -31, -31, 62)}
          </g>
        </g>
      ))}
      {running && (
        <>
          {transfer(9, 65, 104, 65, warm)}
          {transfer(104, 130, 9, 130, warm)}
          {transfer(351, 130, 256, 130)}
          {transfer(256, 65, 351, 65)}
        </>
      )}
      {line(92, 181, "Turbine")}
      {line(265, 181, "Compresseur")}
      {line(90, 202, "Gaz brûlés")}
      {line(270, 202, "Air frais")}
    </g>
  );
}
