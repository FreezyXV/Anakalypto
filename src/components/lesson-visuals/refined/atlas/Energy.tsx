import { specimen, line, transfer, motion } from "./Parts";
import css from "./Energy.module.css";
import type { LessonDiagramSpec } from "@/lib/lesson-visuals/registry";
import type { CSSProperties } from "react";
type Panel = [string, string] | [string, string, string, string, boolean];
const views: Record<string, Panel[]> = {
  cogeneration: [
    ["a154-turbine", "Vapeur", "a154-alternateur", "Électricité", true],
    ["a154-echangeur", "Échangeur", "a154-conduites", "Chaleur", true],
    ["a154-cogeneration", "Courant et chaleur utile"],
  ],
  glazing: [
    ["a154-simple", "Vitre simple"],
    ["a154-double", "Lame de gaz"],
    ["a154-vitrage", "Couche isolante"],
  ],
  led: [
    ["a154-jonctionled", "Jonction"],
    ["a154-bleue", "Lumière bleue"],
    ["a154-phosphore", "Phosphore", "a154-diode", "Blanc", true],
  ],
  heatpump: [
    ["a154-air", "Air extérieur", "a154-pompe", "Captage", true],
    ["a154-compresseur", "Compression"],
    ["a154-echangeur", "Échangeur", "a154-radiateur", "Chauffage", true],
  ],
  rebound: [
    ["a154-filament", "60 W · 1 h"],
    ["a154-led", "10 W · 1 h"],
    ["a154-led", "10 W · 3 h"],
  ],
  insulation: [
    ["a154-thermique", "Fuites de chaleur"],
    ["a154-laine", "Isolant", "a154-isolation", "Paroi", false],
    ["a154-pont", "Pont thermique"],
  ],
  thermalmass: [
    ["a154-soleil", "Soleil", "a154-beton", "Masse", true],
    ["a154-mur", "Mur", "a154-radiateur", "Chaleur", true],
    ["a154-frais", "Ventilation"],
  ],
  firewood: [
    ["a154-humide", "Bois humide"],
    ["a154-sec", "Bois sec"],
    ["a154-poele", "Poêle adapté"],
  ],
  detailFrenchGridFlows: [
    ["a154-centrale", "Production", "a154-pylone", "Réseau", true],
    ["a154-reseau", "Distribution", "a154-compteur", "Consommation", true],
    ["a154-france", "France", "a154-monde", "Échanges", false],
  ],
  energychain: [
    ["a154-lignite", "100 unités"],
    ["a154-centrale", "35 unités", "a154-reseau", "28 unités", true],
    ["a154-filament", "7 unités utiles"],
  ],
  isolatedHome: [
    ["a154-passive", "Maison isolée"],
    ["a154-kitpv", "Production", "a154-stockage", "Stockage", true],
    ["a154-recuperation", "Eau de pluie"],
  ],
  householdEnergy: [
    ["a154-chaufferie", "Chaudière", "a154-radiateur", "Pièce", true],
    ["a154-ballon", "Ballon d’eau chaude"],
    ["a154-bouilloire", "Bouilloire", "a154-tv", "Téléviseur", false],
  ],
  standby: [
    ["a154-tv", "En marche"],
    ["a154-eteinte", "Veille", "a154-compteur", "Consommation", false],
    ["a154-multiprise", "Coupure"],
  ],
  pyrolysis: [
    ["a154-plaquettes", "Bois"],
    ["a154-pyrolyse", "Sans oxygène"],
    ["a154-charbon", "Charbon de bois"],
  ],
  detailCoalSteam: [
    ["a154-charbonfour", "Foyer", "a154-chaudiere", "Vapeur", true],
    ["a154-turbine", "Turbine"],
    ["a154-alternateur", "Alternateur", "a154-reseau", "Réseau", true],
  ],
  biogasdigester: [
    ["a154-biomasse", "Intrants", "a154-digesteur", "Cuve", true],
    ["a154-dome", "Fermentation"],
    ["a154-digesteur", "Biogaz", "a154-bruleur", "Chaleur", true],
  ],
  detailFossilInputs: [
    ["a154-pompe", "Carburant"],
    ["a154-bruleur", "Combustion"],
    ["a154-reformeur", "Usine", "a154-plastique", "Plastique", true],
  ],
  petroleumMaterials: [
    ["a154-colonne", "Distillation"],
    ["a154-ethylene", "Éthylène"],
    ["a154-polymere", "Polymère"],
  ],
  refinery: [
    ["a154-colonne", "Colonne"],
    ["a154-fioles", "Fractions"],
    ["a154-reformeur", "Craquage", "a154-ethylene", "Molécules", true],
  ],
  fission: [
    ["a154-neutron", "Neutron", "a154-fissile", "Noyau", true],
    ["a154-fragments", "Fragments"],
    ["a154-generateur", "Vapeur", "a154-turbine", "Turbine", true],
  ],
  nuclearwaste: [
    ["a154-mesure", "Activité", "a154-geiger", "Détection", false],
    ["a154-noyau", "Demi-vie"],
    ["a154-cylindre", "Colis", "a154-confinement", "Barrières", false],
  ],
  detailReactorFleet: [
    ["a154-cuve", "Réacteur", "a154-generateur", "Vapeur", true],
    ["a154-turbine", "Turbine", "a154-alternateur", "Courant", true],
    ["a154-poste", "Haute tension", "a154-pylone", "Réseau", true],
  ],
  fusion: [
    ["a154-noyau", "Deutérium et tritium"],
    ["a154-plasma", "Fusion"],
    ["a154-tokamak", "Confinement magnétique"],
  ],
  backgroundrad: [
    ["a154-monde", "Rayonnement cosmique"],
    ["a154-granite", "Granite", "a154-cave", "Radon", false],
    ["a154-mesure", "Rayonnement du corps"],
  ],
  energyServices: [
    ["a154-soleil", "Rayonnement"],
    ["a154-panneau", "Panneau", "a154-regulateur", "Régulateur", true],
    ["a154-stockage", "Batterie", "a154-lampe", "Éclairage", true],
  ],
  wind: [
    ["a154-aurore", "Rotor"],
    ["a154-nacelle", "Transmission"],
    ["a154-induit", "Génératrice", "a154-pylone", "Réseau", true],
  ],
  detailRotorInduction: [
    ["a154-aurore", "Pales"],
    ["a154-aimants", "Aimants", "a154-bobines", "Bobines", false],
    ["a154-induit", "Génératrice", "a154-lampe", "Lumière", true],
  ],
  windmill: [
    ["a154-moulin", "Ailes"],
    ["a154-couple", "Renvoi d’angle"],
    ["a154-meules", "Meules", "a154-sacgrain", "Farine", true],
  ],
  "/energie/energies-renouvelables/eolien/record-mondial-installations-eoliennes-2024": [
    ["a154-parc", "Parc éolien"],
    ["a154-rotor", "Arbre du rotor"],
    ["a154-alternateur", "Génératrice", "a154-poste2", "Poste", true],
  ],
  geoloop: [
    ["a154-boucle", "Capteurs enterrés"],
    ["a154-doublet", "Doublet", "a154-quartier", "Quartier", true],
    ["a154-geothermie", "Forage", "a154-turbine", "Turbine", true],
  ],
  hydro: [
    ["a154-retenue", "Retenue"],
    ["a154-conduite", "Chute", "a154-francis", "Turbine", true],
    ["a154-induit", "Alternateur", "a154-poste", "Réseau", true],
  ],
  tidalturbine: [
    ["a154-maree", "Courant marin"],
    ["a154-hydraulienne", "Hydrolienne"],
    ["a154-cable", "Câble", "a154-poste2", "Réseau", true],
  ],
  "/energie/energies-renouvelables/hydraulique/microcentrale-hydroelectrique": [
    ["a154-seuil", "Seuil"],
    ["a154-bief", "Canal", "a154-francis", "Turbine", true],
    ["a154-micro", "Microcentrale", "a154-transformateur", "Tension", true],
  ],
  watermill: [
    ["a154-roue-aubes", "Roue à eau"],
    ["a154-engrenage", "Transmission"],
    ["a154-grain", "Grain", "a154-meules", "Meules", true],
  ],
  solar: [
    ["a154-soleil", "Soleil", "a154-cellule", "Cellule", true],
    ["a154-puce", "Jonction"],
    ["a154-panneau", "Panneau", "a154-lampe", "Éclairage", true],
  ],
};
function wheel(name: string, x: number, y: number, n: number, reverse = false) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={motion.rotor} style={{ animationDirection: reverse ? "reverse" : "normal" }}>
        {specimen("a154-" + name, -n / 2, -n / 2, n)}
      </g>
    </g>
  );
}
function steam(frame: number) {
  const phase = [0.06, 0.39, 0.79][frame]!;
  const angle = Math.PI * (1 + 2 * phase);
  const rise = 2.6 * Math.sin(angle);
  const crank = 15.42 + 2.6 * Math.cos(angle);
  const pin = crank - Math.sqrt(9.9 ** 2 - rise ** 2);
  const state = {
    "--atlas-angle": 180 + 360 * phase + "deg",
    animationDelay: -4 * phase + "s",
  } as CSSProperties;
  return (
    <>
      <g transform="translate(82 91) scale(13)" className={css.engine} style={state}>
        <g transform="translate(15.42 0)">
          <g className={css.fly}>
            {specimen("a154-volant", -5.65, -5.65, 11.3)}
            <path d="M0 0H2.6" stroke="#67472f" strokeWidth=".88" strokeLinecap="round" />
            <path d="M0 0H2.6" stroke="#d4aa70" strokeWidth=".53" />
            <circle r=".36" fill="#586877" />
          </g>
        </g>
        {specimen("a154-chemise", -7.5, -3.158, 15, 6.316)}
        <rect x="-4.95" y="-1.26" width="9.9" height="2.52" fill="#cfe5ef" />
        <g className={css.slider}>{specimen("a154-coulisse", -7.5, -3.158, 15, 6.316)}</g>
        <g
          className={css.rod}
          transform={`translate(${pin} 0) rotate(${(Math.asin(rise / 9.9) * 180) / Math.PI})`}
        >
          <g transform="scale(.942857 1)">{specimen("a154-bielle", -2.25, -3.158, 15, 6.316)}</g>
        </g>
      </g>
      {frame === 2 ? transfer(142, 39, 47, 39) : transfer(27, 39, 116, 39)}
      {line(180, 190, ["Admission de vapeur", "Course du piston", "Course de retour"][frame]!)}
    </>
  );
}
function storage(f: number) {
  const high = [25, 65, 35][f]!;

  return (
    <>
      {specimen("a154-bassins", 3, 16, 162, 125)}
      {[high, 90 - high].map((volume, i) => (
        <g key={i} data-volume={volume} transform={`translate(${12 + i * 82} 148)`}>
          <rect width="58" height="9" rx="3" fill="#dbe8ed" />
          <rect width={(58 * volume) / 90} height="9" rx="3" fill="#08799f" />
        </g>
      ))}
      {f === 1
        ? specimen("a154-reversible", 204, 6, 150, 150)
        : wheel("francis", 273, 81, 135, f === 0)}
      {f !== 1 && (
        <g transform={f === 0 ? "translate(360 0) scale(-1 1)" : undefined}>
          <path
            d="M151 52L205 108"
            stroke="#14698b"
            strokeWidth="5"
            strokeDasharray="12 8"
            className={css.stream}
          />
          <path d="M208 111l-17 -6 11 -11Z" fill="#14698b" />
        </g>
      )}
      {line(82, 188, `Haut ${high} · Bas ${90 - high}`)}
      {line(273, 188, ["Pompage", "À l’arrêt", "Turbinage"][f]!)}
    </>
  );
}
export function energyPlate(spec: LessonDiagramSpec, frame: number, path?: string) {
  const id = path && Object.hasOwn(views, path) ? path : spec.id;
  const panel = Object.hasOwn(views, id) ? views[id]?.[frame] : undefined;
  const y = ((spec.canvasHeight ?? 210) - 210) / 2;
  if (id === "steamengine" || id === "pumpedstorage")
    return (
      <g key={id + frame} transform={`translate(0 ${y})`}>
        {id === "steamengine" ? steam(frame) : storage(frame)}
      </g>
    );
  if (!panel) return null;
  const [a, label, b, caption, send] = panel;
  function subject(key: string, x: number) {
    const name = key.slice(5);
    if (["aurore", "induit", "francis", "maree", "moulin", "roue-aubes"].includes(name))
      return wheel(name, x, 81, 144);
    return specimen(key, x - (b ? 74 : 159), 6, b ? 148 : 318, 148);
  }
  return (
    <g key={id + frame} transform={`translate(0 ${y})`}>
      {subject(a, b ? 81 : 180)}
      {b && subject(b, 279)}
      {send && transfer(158, 82, 201, 82)}
      {line(b ? 81 : 180, 188, label)}
      {caption && line(279, 188, caption)}
    </g>
  );
}
