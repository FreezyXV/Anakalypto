import {
  amber,
  flow,
  graphite,
  leaf,
  line,
  motion,
  point,
  rain,
  shift,
  specimen,
  trace,
  transfer,
  water,
} from "./Parts";

export function parcel(s: number) {
  if (!s)
    return (
      <>
        {specimen("bandes", 57, 9, 242, 219)}
        {point(46, 66, "Maïs", 94, 106)}
        {point(304, 204, "Choux", 251, 111)}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("rotation", 9, 25, 137, 156)}
        {transfer(146, 109, 206, 109, leaf)}
        {specimen("ble", 211, 29, 137, 149)}
        {line(80, 205, "Année 1")}
        {line(280, 205, "Année 2")}
      </>
    );
  return (
    <>
      {specimen("parcelle-haie", 53, 9, 253, 213)}
      {point(48, 58, "Haie", 102, 87)}
      {point(305, 203, "Culture", 270, 127)}
    </>
  );
}

export function chains(s: number) {
  if (s === 0)
    return (
      <>
        {specimen("vente-directe", 35, 26, 290, 145)}
        {line(82, 193, "Ferme")}
        {line(277, 193, "Acheteur")}
        {transfer(142, 165, 219, 165, leaf)}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("prairie-ferme", 4, 41, 96, 109)}
        {specimen("boutique", 121, 34, 115, 112)}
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
      {specimen("laiterie", 106, 34, 78, 94)}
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
        {specimen("irrigation", 10, 32, 235, 164)}
        {flow("M67 149V83H182V100")}
        {transfer(182, 83, 182, 100)}
        {line(285, 91, "Eau")}
        {line(284, 114, "prélevée")}
        {line(283, 158, "Irrigation")}
      </>
    );
  return (
    <>
      {specimen("labo", 14, 44, 124, 138)}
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
  const stages = [
    ["prairie-ferme", "Élevage", "Aliments et élevage"],
    ["centrale-lait", "Usine", "Énergie de transformation"],
    ["camion", "Camion", "Mode de transport"],
  ] as const;
  return (
    <>
      {stages.map(([name, caption], i) => (
        <g key={name}>
          {specimen(
            name,
            6 + 116 * i,
            36 + (i === s ? 0 : 26),
            i === s ? 120 : 103,
            i === s ? 119 : 80,
          )}
          {line(62 + i * 116, 171, caption)}
          {i === s && trace(`M${18 + 116 * i} 180h89`, leaf, 3)}
        </g>
      ))}
      {line(180, 206, stages[s]![2])}
    </>
  );
}

export function season(s: number) {
  if (s === 0)
    return (
      <>
        {specimen("plant-tomate", 69, 18, 188, 171)}
        {specimen("soleil-detail", 19, 35, 55)}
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
      {specimen("plant-tomate", 7, 26, 152, 147)}
      {shift(specimen("camion", 190, 48, 148, 129), -47, 0)}
      {line(82, 192, "Autre région")}
      {line(270, 192, "Transport")}
    </>
  );
}

export function cover(s: number) {
  return (
    <>
      {specimen(["couvert-rase", "sol-racinaire", "drainage"][s]!, 63, 8, 226, 216)}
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
        {specimen("abreuvoir", 28, 12, 294, 209)}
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
        {specimen("litiere", 48, 16, 252, 183)}
        {point(261, 214, "Paille", 202, 167)}
      </>
    );
  return (
    <>
      {specimen("paturage", 26, 6, 312, 178)}
      {line(180, 210, "Espace et contacts")}
    </>
  );
}
export function waste(s: number) {
  if (s === 0)
    return (
      <>
        {specimen("prairie-ferme", 8, 42, 133, 129)}
        {specimen("carottes", 200, 27, 149, 144)}
        {transfer(143, 102, 200, 102, leaf)}
        {line(82, 193, "Ressources")}
        {line(272, 193, "Récolte")}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("cageot", 58, 28, 215, 166)}
        {point(277, 191, "Chocs", 209, 99)}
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
      {specimen("deshydrateur", 60, 27, 207, 165)}
      {s === 0 && (
        <>
          {specimen("soleil-detail", 17, 35, 59)}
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
              {line(55, 199, "Entrée")}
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
        {specimen("froid-sonde", 47, 35, 229, 146)}
        {point(281, 64, "Sonde", 154, 114)}
        {line(180, 204, "Emplacement selon la notice")}
      </>
    );
  if (s === 1)
    return (
      <>
        {specimen("frigo", 5, 26, 132, 162)}
        {specimen("frais", 164, 27, 90, 67)}
        {specimen("boite-viande", 166, 109, 105, 73)}
        {trace("M154 99H346", graphite, 1.4)}
        {line(300, 65, "Prêt")}
        {line(306, 135, "Cru")}
        {line(231, 202, "Récipient fermé")}
        {transfer(156, 62, 124, 62, leaf)}
        {transfer(156, 147, 124, 147)}
      </>
    );
  return (
    <>
      {specimen("frigo", 5, 33, 124, 135)}
      {shift(specimen("germes", 151, 34, 170, 114), -16, 0)}
      {transfer(137, 157, 327, 157)}
      {line(241, 183, "Temps")}
      {line(169, 207, "Croissance possible au froid")}
    </>
  );
}

export function selection(s: number) {
  if (!s)
    return (
      <>
        {specimen("biotope", 45, 26, 267, 155)}
        {point(51, 48, "Petits", 119, 127)}
        {point(299, 174, "Grands", 224, 115)}
        {line(180, 204, "Même milieu")}
      </>
    );
  if (s === 1)
    return (
      <>
        {shift(specimen("filet-plein", 47, 36, 272, 141), 22, 0)}
        {point(264, 56, "Capture", 271, 101)}
        {line(180, 204, "Plusieurs tailles retenues")}
      </>
    );
  return (
    <>
      {specimen("echappement", 49, 17, 267, 166)}
      {point(90, 56, "Sortie", 166, 80)}
      {point(248, 191, "Retenu", 263, 127)}
      {flow("M161 112L176 70L233 23")}
      {transfer(203, 48, 233, 23)}
    </>
  );
}

export function dates(s: number) {
  return (
    <>
      {specimen(["yaourt", "conserve", "ouvert"][s]!, 4, 33, 161, 147)}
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
        {specimen("verre", 25, 14, 124, 177)}
        {specimen("fruits", 164, 25, 182, 154)}
        {line(88, 208, "Boissons")}
        {line(256, 208, "Aliments")}
      </>
    );
  return (
    <>
      {specimen("course", 91, 8, 159, 208)}
      {specimen("sueur", 3, 59, 80, 81)}
      {specimen("poumons", 265, 25, 83, 82)}
      {specimen("rein", 249, 129, 91, 78)}
      {line(43, 163, "Sueur")}
      {line(304, 125, "Souffle")}
      {line(291, 225, "Urine")}
      {transfer(123, 86, 83, 94)}
      {flow("M189 47Q238 25 269 64")}
      {transfer(171, 126, 259, 155)}
    </>
  );
}
