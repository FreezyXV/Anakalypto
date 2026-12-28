import {
  amber,
  flow,
  graphite,
  leaf,
  line,
  motion,
  pair,
  point,
  rain,
  shift,
  specimen,
  trace,
  transfer,
  water,
} from "./Parts";

export function parcel(s: number) {
  if (s === 0)
    return (
      <>
        {specimen("parcelles", 65, 6, 230)}
        {point(53, 45, "Céréale", 122, 87)}
        {point(301, 160, "Légumes", 245, 113)}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("carottes", 20, 42, 128)}
        {transfer(148, 106, 210, 106, leaf)}
        {specimen("paille", 217, 40, 130)}
        {line(83, 190, "Année 1")}
        {line(282, 190, "Année 2")}
      </>
    );
  return (
    <>
      {specimen("parcelles", 10, 8, 198)}
      {specimen("haie", 176, 33, 178)}
      {point(293, 34, "Haie", 253, 74)}
      {line(103, 220, "Parcelle")}
    </>
  );
}

export function chains(s: number) {
  if (s === 0)
    return (
      <>
        {pair("ferme", "Ferme", "achat", "Acheteur")}
        {transfer(150, 110, 196, 110, leaf)}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("ferme", 4, 47, 94)}
        {specimen("boutique", 132, 49, 94)}
        {specimen("achat", 257, 47, 100)}
        {transfer(95, 99, 130, 99, leaf)}
        {transfer(227, 99, 257, 99, leaf)}
        {line(52, 163, "Ferme")}
        {line(180, 163, "Magasin")}
        {line(301, 163, "Client")}
      </>
    );
  return (
    <>
      {specimen("ferme", 10, 45, 91)}
      {specimen("usine", 105, 43, 78)}
      {specimen("boutique", 190, 43, 78)}
      {specimen("achat", 269, 45, 84)}
      {line(182, 153, "Deux intermédiaires")}
      {trace("M53 119v15H310V119", graphite)}
      {line(182, 192, "Distance et vente sont distinctes")}
    </>
  );
}

export function footprint(s: number) {
  if (!s)
    return (
      <>
        {specimen("racines", 73, 38, 195, 166)}
        {rain(150, 48, 5)}
        {flow("M137 111q14 15 38 39", water)}
        {flow("M193 158q-19-11-12-52", leaf)}
        {point(55, 66, "Pluie", 148, 54)}
        {point(299, 184, "Sol", 214, 165)}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("riviere", 10, 30, 235, 174)}
        {flow("M63 131V69H187V94")}
        {transfer(187, 69, 187, 94)}
        {line(285, 91, "Eau")}
        {line(284, 114, "prélevée")}
        {line(283, 158, "Irrigation")}
      </>
    );
  return (
    <>
      {specimen("becher", 14, 44, 124, 138)}
      {line(250, 61, "Pollution")}
      {line(250, 84, "à diluer")}
      {trace("M179 100H323", graphite)}
      {line(250, 120, "Écart de")}
      {line(250, 143, "concentration")}
      {line(180, 199, "Volume théorique")}
    </>
  );
}

export function emissions(s: number) {
  const units = ["ferme", "usine", "camion"];
  return (
    <>
      {units.map((name, i) => (
        <g key={name}>
          {specimen(name, 11 + 115 * i, 41, 108, 119)}
          {line(65 + 115 * i, 180, ["Ferme", "Usine", "Trajet"][i]!)}
          {i === s && (
            <rect
              x={9 + i * 115}
              y={38}
              width={112}
              height={156}
              rx={10}
              stroke={leaf}
              strokeWidth={2.2}
              fill="none"
            />
          )}
        </g>
      ))}
    </>
  );
}
export function season(s: number) {
  if (s === 0)
    return (
      <>
        {specimen("tomates", 54, 24, 202, 165)}
        <circle cx={66} cy={63} r={19} fill="#f3bf52" stroke="#995411" />
        {point(287, 148, "Plein air", 190, 136)}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("serre", 20, 36, 207, 149)}
        {[0, 1, 2].map((n) => (
          <g key={n} className={motion.rise}>
            {trace(`M${210 + n * 28} 138q-15-17 0-30t0-30`, amber, 3)}
          </g>
        ))}
        {line(278, 173, "Chauffage")}
      </>
    );
  return (
    <>
      {specimen("tomates", 7, 24, 152, 147)}
      {shift(specimen("camion", 190, 53, 153, 119), -47, 0)}
      {line(82, 192, "Autre région")}
      {line(270, 192, "Transport")}
    </>
  );
}

export function cover(s: number) {
  return (
    <>
      {specimen("racines", 60, 7, 230, 224)}
      {s === 0 && (
        <>
          {rain(92, 30, 9)}
          {point(297, 45, "Feuillage", 202, 75)}
        </>
      )}
      {s === 1 && (
        <>
          {point(52, 98, "Racines", 140, 133)}
          {point(296, 211, "Sol", 208, 181)}
          {trace("M172 99q-5 25-32 31l-4 40", amber, 2.1)}
        </>
      )}
      {s === 2 && (
        <>
          {rain(97, 33, 9)}
          {[137, 186, 225].map((x, i) => (
            <g key={x}>
              {flow(`M${x} 85q-13 25 0 42t-4 ${i === 1 ? 57 : 39}`)}
              {transfer(x - 1, i === 1 ? 168 : 150, x - 5, i === 1 ? 187 : 168)}
            </g>
          ))}
          {line(63, 191, "Infiltration")}
        </>
      )}
    </>
  );
}

export function housing(s: number) {
  if (s === 0)
    return (
      <>
        {specimen("abreuvoir", 49, 14, 252, 205)}
        <circle cx={83} cy={174} r={13} fill="none" stroke="#fff" strokeWidth={3} />
        <circle
          cx={83}
          cy={174}
          r={13}
          fill="none"
          stroke={water}
          strokeWidth={1.6}
          className={motion.pulse}
        />
        {point(76, 45, "Eau", 77, 175)}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("litiere", 52, 12, 248, 205)}
        {point(261, 214, "Paille", 202, 167)}
      </>
    );
  return (
    <>
      {specimen("troupeau", 17, 6, 326, 204)}
      {line(180, 205, "Espace et contacts")}
    </>
  );
}
export function waste(s: number) {
  if (s === 0)
    return (
      <>
        {specimen("ferme", 5, 48, 144, 122)}
        {specimen("carottes", 200, 37, 141, 129)}
        {transfer(143, 102, 200, 102, leaf)}
        {line(82, 193, "Ressources")}
        {line(272, 193, "Récolte")}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("cagette", 58, 28, 215, 166)}
        {point(278, 193, "Chocs", 187, 172)}
      </>
    );
  return (
    <>
      {specimen("restes", 42, 30, 242, 173)}
      {point(47, 64, "Restes", 143, 104)}
      {point(307, 186, "Pain", 220, 78)}
    </>
  );
}

export function dryer(s: number) {
  return (
    <>
      {specimen("solaire", 64, 34, 205, 170)}
      {s === 0 && (
        <>
          <circle cx={59} cy={63} r={19} fill="#f2bc3c" stroke="#a76420" />
          {[0, 1, 2].map((i) => (
            <g key={i}>{transfer(45 + i * 13, 91, 92 + i * 14, 139 - i * 11, amber)}</g>
          ))}
          {point(281, 77, "Capteur", 129, 149)}
        </>
      )}
      {s > 0 && (
        <>
          {flow("M48 173L142 122L163 164H208V68", amber, 3.8)}
          {transfer(208, 93, 208, 69, amber)}
          {s === 1 ? (
            <>
              {line(59, 201, "Entrée")}
              {point(302, 146, "Claies", 222, 135)}
            </>
          ) : (
            <>
              {flow("M208 68V40Q240 27 288 44")}
              {transfer(269, 40, 289, 44)}
              {line(288, 70, "Vapeur")}
              {point(66, 78, "Tranches", 182, 122)}
            </>
          )}
        </>
      )}
    </>
  );
}

export function chilling(s: number) {
  if (s === 0)
    return (
      <>
        {specimen("frigo", 24, 26, 140, 177)}
        {specimen("sonde", 165, 56, 180, 92)}
        {transfer(168, 102, 106, 102)}
        {line(245, 165, "Thermomètre")}
        {line(181, 205, "Zone indiquée par la notice")}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("frigo", 9, 25, 142, 181)}
        {specimen("legumes", 191, 21, 128, 81)}
        {specimen("volaille", 189, 112, 131, 75)}
        {trace("M174 108H336", graphite, 1.4)}
        {line(259, 203, "Boîte fermée")}
        {transfer(182, 65, 136, 65, leaf)}
        {transfer(182, 146, 136, 146, water)}
      </>
    );
  return (
    <>
      {specimen("frigo", 12, 40, 128, 142)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${160 + i * 49} 125)`}>
          {Array.from({ length: 1 << i }, (_, k) => (
            <g key={k}>
              <rect
                x={(k % 2) * 17 - 11}
                y={-Math.floor(k / 2) * 15 - 11}
                width="12"
                height="7"
                rx="3.5"
                transform={`rotate(${(k % 2) * 30 - 15} ${(k % 2) * 17 - 5} ${-Math.floor(k / 2) * 15 - 8})`}
                fill="#397e72"
                stroke="#154843"
              />
            </g>
          ))}
        </g>
      ))}
      {transfer(151, 139, 337, 139)}
      {line(239, 164, "Temps")}
      {line(180, 201, "Croissance possible au froid")}
    </>
  );
}

export function selection(s: number, id: string) {
  const fish = (name: string, x: number, y: number, size: number) => (
    <g transform={`translate(${x} ${y})`}>{specimen(name, -size / 2, -size / 2, size)}</g>
  );
  return (
    <>
      <defs>
        <linearGradient y1="0" x1="0" x2="0" y2="1" id={id + "-sea"}>
          <stop stopColor="#edf9fc" />
          <stop offset="1" stopColor="#bbdfea" />
        </linearGradient>
        <pattern id={id + "-net"} patternUnits="userSpaceOnUse" width="17" height="20">
          <path d="M0 10 8.5 0 17 10 8.5 20Z" fill="none" stroke="#765129" strokeWidth="1.15" />
        </pattern>
      </defs>
      <rect x={12} y={42} width={336} height={153} rx={13} fill={`url(#${id}-sea)`} />
      {fish("cabillaud", 234, 126, 133)}
      {fish("maquereau", 91, 81, 98)}
      {fish("juvenile", 78, 158, 76)}
      {s === 0 && (
        <>
          {line(239, 70, "Plusieurs tailles")}
          {line(180, 185, "Même milieu")}
        </>
      )}
      {s > 0 && (
        <>
          <path
            d="M48 55Q134 70 196 80L311 97Q335 130 310 158L152 169L47 182"
            stroke="#735127"
            strokeWidth="2"
            fill={`url(#${id}-net)`}
          />
          {s === 1 ? (
            <>
              {line(244, 66, "Prises mêlées")}
              {fish("juvenile", 150, 124, 64)}
            </>
          ) : (
            <>
              <path
                d="M110 57L181 63L173 88L113 81Z"
                stroke="#0a695c"
                strokeWidth="2"
                fill="#d7eff2"
              />
              <g className={motion.outlet}>{fish("juvenile", 54, 56, 60)}</g>
              {transfer(137, 88, 102, 59, leaf)}
              {line(254, 66, "Sortie")}
              {line(239, 187, "Poisson retenu")}
            </>
          )}
        </>
      )}
    </>
  );
}

export function dates(s: number) {
  return (
    <>
      {specimen(["yaourt", "conserve", "ouvert"][s]!, 9, 42, 140, 136)}
      {s === 0 ? (
        <>
          {line(246, 76, "À consommer")}
          {line(246, 101, "jusqu’au…")}
          {trace("M175 112h142", amber, 2.8)}
          {line(246, 151, "Sécurité")}
        </>
      ) : s === 1 ? (
        <>
          {line(245, 68, "À consommer")}
          {line(245, 93, "de préférence")}
          {line(245, 118, "avant…")}
          {trace("M170 129h148", leaf, 2.8)}
          {line(245, 165, "Qualité")}
        </>
      ) : (
        <>
          {line(246, 75, "Une fois ouvert")}
          {trace("M179 89H313", graphite)}
          {line(246, 125, "Lire la consigne")}
          {line(246, 149, "de conservation")}
        </>
      )}
    </>
  );
}

export function waterBalance(s: number) {
  if (!s)
    return (
      <>
        {specimen("eau", 36, 14, 113, 173)}
        {specimen("fruits", 164, 19, 186, 168)}
        {line(94, 206, "Boissons")}
        {line(257, 206, "Aliments")}
      </>
    );
  return (
    <>
      {specimen("course", 91, 8, 171, 210)}
      {point(282, 53, "Souffle", 200, 45)}
      {point(54, 85, "Sueur", 166, 63)}
      {point(291, 187, "Urine", 176, 115)}
      {flow("M205 45Q235 36 246 49")}
      {rain(131, 101, 2)}
    </>
  );
}
