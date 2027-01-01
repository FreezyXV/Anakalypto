import { specimen, line, transfer, motion, trace, shift } from "./Parts";
import type { LessonDiagramSpec } from "@/lib/lesson-visuals/registry";

type View = [string, string] | [string, string, string, string, boolean];
const plates: Record<string, View[]> = {
  novelReaders: [
    ["parchemin-ouvert", "Récit continu", "romans-relies", "Chapitres", true],
    ["lectrice-roman", "Point de vue"],
    ["charte-roulee", "Lettre", "roman-ouvert", "Récit", false],
  ],
  manuscript: [
    ["regle-page", "Réglure"],
    ["moine-copiste", "Copie à la main"],
    ["livre-dore", "Enluminure"],
  ],
  papyrussheet: [
    ["tige-papyrus", "Tige"],
    ["bandes-papyrus", "Couches croisées"],
    ["bandes-papyrus", "Pressage", "feuille-papyrus", "Feuille sèche", true],
  ],
  inkTools: [
    ["encre-gomme", "Carbone et gomme"],
    ["encre-noix", "Noix de galle"],
    ["calame-roseau", "Calame", "plume-oie", "Plume", false],
  ],
  paperfibres: [
    ["fibres-feutre", "Fibres", "eau", "Suspension", false],
    ["forme-papier", "Égouttage"],
    ["forme-papier", "Pressage", "pile-fibres", "Feuilles sèches", true],
  ],
  printing: [
    ["compositeur-plomb", "Composition", "plombs", "Caractères", false],
    ["presse-gutenberg", "Presse à vis"],
    ["presse-gutenberg", "Impression", "roman-ouvert", "Tirage", true],
  ],
  vernacularHouse: [
    ["maison-terre", "Mur de terre"],
    ["maison-neige", "Toit en pente"],
    ["maison-pilotis", "Sur pilotis"],
  ],
  gothicvault: [
    ["ogive-detail", "Voûte nervurée"],
    ["arc-boutant", "Contre-poussée"],
    ["vitrail-ogive", "Ouverture"],
  ],
  towerWind: [
    ["burj-tour", "Pression du vent"],
    ["tour-plan", "Noyau en Y"],
    ["burj-tour", "Étages en retrait"],
  ],
  capitals: [
    ["ordre-dorique", "Dorique"],
    ["ordre-ionique", "Ionique"],
    ["ordre-corinthe", "Corinthien"],
  ],
  archivesClimate: [
    ["charte-roulee", "Abri de lumière"],
    ["thermo-musee", "Climat stable"],
    ["pupitre-manuscrit", "Livre soutenu"],
  ],
  artRestoration: [
    ["portrait-loupe", "Constat initial"],
    ["toile-test", "Essai local"],
    ["portrait-rayons", "Sous la surface", "portrait-loupe", "Intervention", false],
  ],
  preservation: [
    ["toile-test", "Sous la lumière"],
    ["toile-test", "Dose réduite"],
    ["boite-archives", "En réserve"],
  ],
  heritageListing: [
    ["cite-remparts", "Ensemble proposé", "dossier", "Étude du site", false],
    ["dossier", "Expertise", "cite-remparts", "Examen", true],
    ["cite-remparts", "Conservation", "thermo-musee", "Suivi", false],
  ],
  diglayers: [
    ["truelle-fouille", "Sondage", "sol-stratifie", "Coupe du terrain", true],
    ["fouille-strates", "Stratigraphie"],
    ["fragments-vase", "Vestiges", "dossier", "Documentation", false],
  ],
  curiosityCabinet: [
    ["cabinet-curieux", "Collection"],
    ["fragments-vase", "Objet", "dossier", "Inventaire", false],
    ["vitrine-objet", "Mise en vitrine"],
  ],
  livingHeritage: [
    ["mains-tambour", "Pratique commune"],
    ["transmission-violon", "Apprentissage"],
    ["mains-tambour", "Rythme", "metier-tapis", "Autres gestes", false],
  ],
  tapestryLoom: [
    ["metier-tapis", "Chaîne verticale"],
    ["fil-navette", "Fils de trame"],
    ["laine-teintee", "Couleurs", "panneau-tisse", "Motif", true],
  ],
  craftTransmission: [
    ["mains-bois", "Geste du maître"],
    ["bois-taille", "Bois et relief"],
    ["main-articulee", "Articulation", "mains-bois", "Geste acquis", false],
  ],
  autoInnovations: [
    ["ford-noire", "Premières autos", "auto-compacte", "Voiture moderne", true],
    ["conducteur-attentif", "Ceinture", "groupe-abs", "Freinage", false],
    ["volant-avant", "Direction", "amortisseur-ressort", "Suspension", false],
  ],
  detailOwnershipCosts: [
    ["contrat-auto", "Prix initial"],
    ["auto-compacte", "Prix payé", "parc-vente", "Revente", true],
    ["pompe-essence", "Énergie", "pont-atelier", "Entretien", false],
  ],
  detailSuvSpace: [
    ["berline-profil", "Berline", "auto-suv", "Assise haute", false],
    ["auto-suv", "Volume frontal", "suv-vent", "Traînée", false],
  ],
  detailLeaseReturn: [
    ["contrat-cle", "Durée convenue"],
    ["kilometrage-auto", "Kilométrage"],
    ["auto-compacte", "Fin de bail", "parc-vente", "Retour", true],
    ["contrat-cle", "Propriété", "pieces-budget", "Revente", true],
  ],
  detailCarMarket: [
    ["region-amerique", "Amérique du Nord"],
    ["region-europe", "Europe"],
    ["region-chine", "Chine"],
    ["globe-pacifique", "Autres marchés"],
  ],
  detailValueCurve: [
    ["auto-compacte", "Achat", "pieces-budget", "Décote", false],
    ["parc-vente", "Occasion", "mecanicien-tablette", "État réel", false],
  ],
  dragwake: [
    ["berline-profil", "Air incident"],
    ["berline-profil", "Sillage"],
    ["suv-vent", "Traînée × 4"],
  ],
  movingAssembly: [
    ["chassis-plat", "Châssis"],
    ["robots-soudure", "Poste de montage"],
    ["chaine-mobile", "Poste suivant"],
  ],
  carMaterials: [
    ["caisse-acier", "Cellule en acier"],
    ["metaux-masse", "Acier et alu"],
    ["habitacle-coupe", "Garniture"],
  ],
  carMaterialChain: [
    ["mine-lithium", "Extraction"],
    ["mine-lithium", "Minerai", "metaux-masse", "Métaux raffinés", true],
    ["metaux-masse", "Alliage", "caisse-acier", "Pièce finie", true],
  ],
  sharedPlatform: [
    ["chassis-plat", "Base commune"],
    ["chassis-plat", "Plateforme", "berline-profil", "Voiture basse", true],
    ["chassis-plat", "Plateforme", "auto-suv", "Voiture haute", true],
  ],
  carFactoryNetwork: [
    ["bateau-cargo", "Composants"],
    ["atelier-auto", "Assemblage"],
    ["camion-voitures", "Distribution"],
  ],
  carSoftware: [
    ["module-moteur", "Calculateur", "faisceau-cuivre", "Par fonction", false],
    ["puce-tranche", "Calcul central", "module-moteur", "Plusieurs tâches", false],
    ["baie-serveur", "Mise à jour", "module-moteur", "Véhicule", true],
  ],
  autoChipSupply: [
    ["puce-tranche", "Semi-conducteur"],
    ["puce-tranche", "Puce", "module-moteur", "Commande", true],
    ["puce-tranche", "Pièce manquante", "atelier-auto", "Ligne en attente", false],
  ],
  detailInspectionBench: [
    ["pont-atelier", "Soubassement"],
    ["rouleaux-controle", "Banc de frein"],
    ["lecteur-obd", "Diagnostic", "mecanicien-tablette", "Compte rendu", false],
  ],
  editionEmissionsTest: [
    ["rouleaux-controle", "Cycle contrôlé"],
    ["sonde-gaz", "Gaz analysés"],
    ["sonde-gaz", "Résultat", "dossier", "Conformité", true],
  ],
  detailAbrasionSources: [
    ["pot-silence", "Échappement"],
    ["poussiere-frein", "Usure des freins"],
    ["pneu-sillons", "Pneu", "roue-asphalte", "Chaussée", false],
  ],
  recallTrace: [
    ["chaine-mobile", "Série produite"],
    ["scan-serie", "Identification"],
    ["contrat-cle", "Avis", "pont-atelier", "Intervention", true],
  ],
  editionRoadZone: [
    ["acces-ville", "Périmètre"],
    ["auto-compacte", "Catégorie"],
    ["acces-ville", "Règles locales", "dossier", "Dérogations", false],
  ],
  editionFuelOrigins: [
    ["colza-champ", "Biomasse"],
    ["raffinerie-carburant", "Synthèse"],
    ["colza-champ", "Matière", "pompe-essence", "Distribution", true],
  ],
  editionOilToFuel: [
    ["huile-usee", "Huile collectée"],
    ["huile-usee", "Prétraitement", "raffinerie-carburant", "Conversion", true],
    ["labo", "Contrôle", "pompe-essence", "Carburant", true],
  ],
  fuelcellcar: [
    ["reservoir-h2", "Hydrogène", "pile-hydrogene", "Anode", true],
    ["pile-hydrogene", "Membrane", "moteur-bobine", "Circuit externe", false],
    ["pile-hydrogene", "Cathode", "eau", "Eau formée", true],
  ],
  energyRange: [
    ["berline-profil", "110 km/h"],
    ["berline-profil", "130 km/h"],
    ["berline-profil", "Indice 1,00", "suv-vent", "Indice 1,40", false],
  ],
  battery: [
    ["cellule-coupe", "Décharge"],
    ["cellule-coupe", "Électrons", "moteur-bobine", "Moteur", true],
    ["prise-type2", "Charge", "cellule-coupe", "Stockage", true],
  ],
  detailHotCellPack: [
    ["voiture-pack", "Pack complet"],
    ["cellule-coupe", "Cellule chaude"],
    ["pack-surchauffe", "Propagation"],
    ["pack-refroidi", "Protection"],
  ],
  solidElectrolyte: [
    ["cellule-coupe", "Milieu liquide"],
    ["cellule-solide", "Milieu solide"],
    ["cellule-solide", "Interfaces"],
  ],
  motorMagnets: [
    ["moteur-bobine", "Stator bobiné"],
    ["rotor-aimants", "Rotor à aimants"],
    ["rotor-cage", "Cage conductrice"],
  ],
  dcfastcharge: [
    ["prise-type2", "Réseau AC", "onduleur-ev", "À bord", true],
    ["borne-rapide", "Conversion", "prise-combo", "Courant continu", true],
    ["pack-refroidi", "Limite du pack"],
  ],
  vehicleGrid: [
    ["borne-murale", "Réseau", "auto-branchee", "Recharge", true],
    ["auto-branchee", "Décharge", "pavillon-borne", "Maison", true],
    ["auto-branchee", "Restitution", "ligne-haute", "Réseau", true],
  ],
  vehicleCharging: [
    ["borne-rapide", "Début de charge"],
    ["borne-rapide", "Pic de puissance"],
    ["borne-rapide", "Fin de charge"],
  ],
  evPower: [
    ["voiture-pack", "Énergie stockée"],
    ["module-cobalt", "Batterie", "groupe-reducteur", "Traction", true],
    ["groupe-reducteur", "Freinage", "module-cobalt", "Récupération", true],
  ],
  regenbrake: [
    ["module-cobalt", "Accélération", "moteur-bobine", "Force motrice", true],
    ["moteur-bobine", "Génératrice", "module-cobalt", "Récupération", true],
    ["disque-rouge", "Frein à friction"],
  ],
  mildhybrid: [
    ["alterno-courroie", "Génératrice", "module-cobalt", "Recharge", true],
    ["alterno-courroie", "Assistance", "thermique-auto", "Vilebrequin", true],
    ["alterno-courroie", "Relance", "thermique-auto", "Redémarrage", true],
  ],
  hybridPower: [
    ["module-cobalt", "Voie électrique", "boite-hybride", "Transmission", true],
    ["thermique-auto", "Voie mécanique", "boite-hybride", "Transmission", true],
    ["boite-hybride", "Récupération", "module-cobalt", "Stockage", true],
  ],
  injectorjet: [
    ["pompe-essence-auto", "Pompe", "buse-injection", "Injecteur", true],
    ["module-moteur", "Impulsion", "buse-injection", "Ouverture", true],
    ["buse-injection", "Pulvérisation"],
  ],
  transferCase: [
    ["boite-transfert", "Un essieu"],
    ["boite-transfert", "Répartition", "essieu-coupe", "Deux essieux", true],
    ["boite-transfert", "Rapport court"],
  ],
  engineFeedback: [
    ["debitmetre", "Air mesuré", "module-moteur", "Calcul", true],
    ["module-moteur", "Durée", "buse-injection", "Débit injecté", true],
    ["sonde-lambda", "Échappement", "module-moteur", "Correction", true],
  ],
  dieselignition: [
    ["filtre-papier", "Air seul", "cylindre-diesel", "Cylindre", true],
    ["cylindre-diesel", "Compression"],
    ["buse-injection", "Gazole", "cylindre-diesel", "Inflammation", true],
  ],
  valveTiming: [
    ["arbre-cames", "Came", "ressort-soupape", "Ouverture", true],
    ["arbre-cames", "Déphasage"],
    ["turbo-coupe", "Pression d’air"],
  ],
  clutchplates: [
    ["embrayage-disque", "Disque lié", "volant-double", "Volant", false],
    ["embrayage-disque", "Disque libéré", "volant-double", "Volant", false],
    ["volant-double", "Deux masses"],
  ],
  exhaustclean: [
    ["sonde-gaz", "Gaz", "poussiere-frein", "Particules", false],
    ["pot-catalyseur", "Gaz traités"],
    ["filtre-ceramique", "Suies piégées"],
  ],
  gearboxpair: [
    ["boite-manuelle", "Réduction"],
    ["boite-manuelle", "Rapport long"],
    ["boite-manuelle", "Rapport engagé"],
  ],
  intercoolerair: [
    ["turbo-coupe", "Compression"],
    ["turbo-coupe", "Air chaud", "echangeur-air", "Refroidissement", true],
    ["echangeur-air", "Air densifié", "bloc-pistons", "Admission", true],
  ],
  automaticGearbox: [
    ["convertisseur-couple", "Convertisseur"],
    ["embrayages-doubles", "Double embrayage"],
    ["poulies-variables", "Rapport variable"],
  ],
  sparkCoil: [
    ["bobine-allumage", "Primaire"],
    ["bobine-allumage", "Coupure"],
    ["bougie-etincelle", "Étincelle"],
  ],
  detailDieselFilters: [
    ["pot-catalyseur", "Gaz", "filtre-ceramique", "Filtre", false],
    ["pot-catalyseur", "Oxydation"],
    ["filtre-ceramique", "Suies piégées"],
    ["injection-uree", "Injection", "pot-catalyseur", "Réduction NOₓ", true],
  ],
  detailCompressionIgnition: [
    ["filtre-papier", "Admission"],
    ["cylindre-diesel", "Air comprimé"],
    ["buse-injection", "Injection", "cylindre-diesel", "Combustion", true],
  ],
  enginePumps: [
    ["pompe-huile", "Lubrification"],
    ["pompe-eau", "Refroidissement"],
    ["pompe-essence-auto", "Carburant"],
  ],
  enginecoolant: [
    ["calorstat", "Petit circuit"],
    ["calorstat", "Ouverture", "ventilateur-auto", "Radiateur", true],
    ["ventilateur-auto", "Chaleur évacuée"],
  ],
  differentialturn: [
    ["essieu-coupe", "Vitesses égales"],
    ["route-courbe", "Roue intérieure"],
    ["pont-differentiel", "Rythmes distincts"],
  ],
  egrloop: [
    ["bloc-pistons", "Air neuf"],
    ["vanne-egr", "Gaz recyclés", "bloc-pistons", "Admission", true],
    ["vanne-egr", "Dilution"],
  ],
  detailThermalChain: [
    ["thermique-auto", "Combustion"],
    ["boite-manuelle", "Transmission"],
    ["roue-alliage", "Roue motrice"],
    ["pompe-eau", "Refroidissement", "alternateur-auto", "Électricité", false],
  ],
  driverSensors: [
    ["capteurs-avant", "Image optique"],
    ["capteurs-avant", "Radar"],
    ["lidar-toit", "Lidar"],
  ],
  abscontrol: [
    ["capteur-abs", "Vitesse de roue", "groupe-abs", "Régulation", true],
    ["groupe-abs", "Pression réduite", "piston-frein", "Desserrage", false],
    ["groupe-abs", "Pression accrue", "disque-rouge", "Freinage", true],
  ],
  yawControl: [
    ["volant-avant", "Intention", "citadine-dessus", "Direction", true],
    ["citadine-dessus", "Écart de lacet"],
    ["citadine-dessus", "Roue freinée"],
  ],
  emergencyBrake: [
    ["capteurs-avant", "Détection", "pieton-passage", "Obstacle", true],
    ["auto-compacte", "Distance", "pieton-passage", "Piéton", false],
    ["groupe-abs", "Demande", "disque-rouge", "Freinage", true],
  ],
  detailDrivingAssistScope: [
    ["voiture-lidar", "Champ observé"],
    ["auto-compacte", "Voiture", "disque-rouge", "Assistance", true],
    ["utilitaire-profil", "Masque", "pieton-passage", "Piéton caché", false],
  ],
  trafficMessages: [
    ["utilitaire-profil", "Obstacle masqué"],
    ["voiture-lidar", "Alerte", "auto-compacte", "Réception", true],
    ["feu-capteur", "Signal", "auto-compacte", "Message", true],
  ],
  detailDrivingRoles: [
    ["conducteur-attentif", "Conduite directe"],
    ["conducteur-attentif", "Supervision", "voiture-lidar", "Assistance", false],
    ["voiture-lidar", "Niveau 3", "conducteur-attentif", "Reprise", true],
    ["voiture-lidar", "Domaine limité"],
  ],
  editionRobotaxiZone: [
    ["ville-carrefour", "Zone autorisée"],
    ["ville-carrefour", "Limite", "voiture-lidar", "Véhicule", false],
    ["baie-serveur", "Suivi", "voiture-lidar", "Service", false],
  ],
  steeringAssist: [
    ["volant-avant", "Rotation", "cremaillere-auto", "Crémaillère", true],
    ["module-moteur", "Commande", "cremaillere-auto", "Assistance", true],
    ["cremaillere-auto", "Translation", "train-avant", "Braquage", true],
  ],
  editionCarDataRoute: [
    ["planche-bord", "Mesure"],
    ["antenne-nav", "Transfert", "baie-serveur", "Serveur", true],
    ["baie-serveur", "Traitement", "contrat-cle", "Accès", false],
  ],
  drivingFatigue: [
    ["conducteur-attentif", "Vigilance"],
    ["conducteur-assoupi", "Somnolence"],
    ["planche-bord", "Alerte", "conducteur-attentif", "Décision", false],
  ],
  tyregrip: [
    ["pneu-sillons", "Contact local"],
    ["pneu-pluie", "Eau évacuée"],
    ["pneu-pluie", "Film d’eau"],
  ],
  detailDeformingBodywork: [
    ["compacte-profil", "Approche"],
    ["compacte-impact", "Déformation"],
    ["cellule-bleue", "Habitacle"],
    ["mannequin-choc", "Retenue"],
  ],
  airbagsequence: [
    ["declencheur-sac", "Déclencheur"],
    ["coussin-ouvert", "Sac déployé"],
    ["sangle-boucle", "Ceinture", "coussin-ouvert", "Amortissement", false],
  ],
  beltreel: [
    ["sangle-boucle", "Déroulement"],
    ["enrouleur-sangle", "Inertie"],
    ["enrouleur-sangle", "Sangle bloquée"],
  ],
  detailCrashLab: [
    ["mannequin-choc", "Choc défini"],
    ["mannequin-choc", "Mesures", "lecteur-obd", "Signaux", true],
    ["dossier", "Résultats", "contrat-cle", "Évaluation", false],
  ],
  crumplefront: [
    ["compacte-profil", "Avant le choc"],
    ["compacte-impact", "Zone comprimée"],
    ["cage-impact", "Cellule protégée"],
  ],
  detailRoadUsers: [
    ["compacte-profil", "Approche", "pieton-passage", "Piéton", false],
    ["capteurs-avant", "Détection", "cycliste-rouge", "Cycliste", false],
    ["pieton-passage", "Traversée", "cycliste-rouge", "Mobilité", false],
  ],
  shocks: [
    ["amortisseur-ressort", "Au repos"],
    ["roue-bosse", "Compression"],
    ["amortisseur-ressort", "Retour amorti"],
  ],
  vehicleSecurityZones: [
    ["module-moteur", "Commande", "baie-serveur", "Services", false],
    ["module-moteur", "Filtrage", "antenne-nav", "Échanges", true],
    ["baie-serveur", "Paquet signé", "module-moteur", "Vérification", true],
  ],
  trafficNoise: [
    ["thermique-auto", "Moteur", "pot-silence", "Échappement", false],
    ["roue-asphalte", "Contact", "pneu-sillons", "Roulement", false],
    ["carottes-route", "Revêtements"],
  ],
  carCooling: [
    ["resistance-ptc", "Effet Joule"],
    ["compresseur-clim", "Compression", "echangeur-froid", "Échange", true],
    ["auto-branchee", "Préchauffage"],
  ],
  anticipationEnergy: [
    ["compteur-vitesse", "Vitesse"],
    ["panneau-courbe", "Approche", "disque-rouge", "Décélération", true],
    ["conducteur-attentif", "Anticipation", "compacte-profil", "Freinage réduit", true],
  ],
  vehicleLifeCycle: [
    ["robots-soudure", "Fabrication"],
    ["pompe-essence", "Usage"],
    ["recyclage-pack", "Fin de vie"],
  ],
  vehicleMass: [
    ["berline-profil", "Même taille", "auto-compacte", "Autre masse", false],
    ["metaux-masse", "Masse", "roue-alliage", "Accélération", true],
    ["panneau-courbe", "Trajet", "compacte-profil", "Masse embarquée", false],
  ],
  startingCircuit: [
    ["batterie-plomb", "Réserve"],
    ["batterie-plomb", "Courant", "demarreur-auto", "Lancement", true],
    ["alternateur-auto", "Production", "batterie-plomb", "Recharge", true],
  ],
  discbrake: [
    ["rotor-ventile", "Disque libre"],
    ["piston-frein", "Pression", "disque-face", "Serrage", true],
    ["disque-rouge", "Chaleur dissipée"],
  ],
};

const copper = "#a84919",
  cold = "#126a93";
function turn(name: string, x: number, y: number, side: number, speed = 1) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        className={motion.rotor}
        style={{
          animationDuration: Math.abs(4 / speed) + "s",
          animationDirection: speed > 0 ? "normal" : "reverse",
        }}
      >
        {specimen(name, -side / 2, -side / 2, side)}
      </g>
    </g>
  );
}
function Airflow({ frame }: { frame: number }) {
  return (
    <>
      {specimen("berline-profil", 63, 24, 235, 130)}
      {[0, 1, 2].map((n) => (
        <g key={n}>
          {trace(
            `M3 ${88 - n * 13}Q50 ${87 - n * 13} 102 ${68 - n * 15}T216 ${52 - n * 14}Q285 ${53 - n * 10} 355 ${65 - n * 13}`,
            cold,
            1.9,
          )}
        </g>
      ))}
      {frame > 0 &&
        [0, 1, 2].map((n) => (
          <g key={n}>{trace(`M${285 + 22 * n} 103c14 0 16 -18 3 -18s-9 13 -2 9`, copper)}</g>
        ))}
      {frame === 2 && (
        <>
          {transfer(275, 137, 342, 137, copper)}
          {line(183, 167, "Vitesse × 2")}
        </>
      )}
    </>
  );
}
function Differential({ frame }: { frame: number }) {
  return (
    <>
      {specimen("route-courbe", 12, 8, 161, 156)}
      {trace("M58 157V98Q58 54 100 54H162", cold, 2.1)}
      {trace("M94 157V98Q94 90 100 90H162", copper)}
      {frame === 2
        ? specimen("pont-differentiel", 195, 7, 158, 150)
        : specimen("essieu-coupe", 194, 18, 159, 137)}
      {line(90, 190, ["Entrée du virage", "Deux rayons", "Arc extérieur"][frame]!)}
      {line(269, 190, ["Même vitesse", "Vitesses inégales", "Différentiel"][frame]!)}
    </>
  );
}
function selectedArt(key: string, frame: number, source: string) {
  switch (key) {
    case "dragwake":
      return <Airflow frame={frame} />;
    case "differentialturn":
      return <Differential frame={frame} />;
    case "valveTiming":
      return (
        <>
          {specimen("arbre-cames", 10, 16, 145, 145)}
          {frame === 0
            ? shift(specimen("ressort-soupape", 205, 17, 142, 136), 0, -20)
            : frame === 1
              ? specimen("ressort-soupape", 205, 38, 142, 136)
              : specimen("turbo-coupe", 205, 14, 142, 144)}
          {frame === 0 && transfer(196, 45, 196, 104)}
          {frame === 1 && trace("M21 142Q56 24 98 142M51 142Q86 24 128 142", copper)}
          {line(82, 191, ["Came", "Profil décalé", "Distribution"][frame]!)}
          {line(276, 191, ["Ouverture", "Même soupape", "Compression"][frame]!)}
        </>
      );
    case "gearboxpair":
      return (
        <>
          <g data-teeth="12">{turn("roue-12", frame === 1 ? 246 : 117, 85, 116, 2)}</g>
          <g data-teeth="18">{turn("roue-18", frame === 1 ? 117 : 246, 85, 166, -4 / 3)}</g>
          {frame === 2 && transfer(76, 144, 148, 144)}
        </>
      );
    case "vehicleCharging":
      return (
        <>
          {specimen(source, 2, 8, 121, 147)}
          <path d="M136 14V151H347" fill="none" stroke="#718693" strokeWidth="1.5" />
          {trace("M137 131 Q159 39 186 34 H232 Q254 34 266 68 T344 139")}
          <circle
            cx={[148, 206, 310][frame]}
            cy={[92, 34, 124][frame]}
            r="6"
            fill={copper}
            stroke="white"
            className={motion.pulse}
          />
          {line(233, 20, "Puissance")}
          {line(250, 170, "Charge du pack")}
        </>
      );
    case "yawControl":
      return (
        <>
          <path
            d="M38 169Q178 155 276 12"
            fill="none"
            stroke="#bdcbd3"
            strokeWidth={4}
            strokeDasharray="9 7"
          />
          <g transform={`rotate(${[32, 62, 43][frame]} 176 91)`}>
            {specimen("citadine-dessus", 125, 8, 102, 159)}
            {frame === 2 && (
              <circle cx="142" cy="50" r="13" stroke={copper} strokeWidth="3" fill="none" />
            )}
          </g>
          {frame > 0 && trace("M166 99Q260 98 322 53", copper)}
          {line(180, 193, ["Direction visée", "Écart de lacet", "Freinage ciblé"][frame]!)}
        </>
      );
    case "discbrake":
      return (
        <>
          <g className={frame === 0 ? motion.rotor : undefined}>
            {specimen("rotor-ventile", 85, 0, 170, 170)}
          </g>
          {specimen("etrier-rouge", 203, 52, 101, 64)}
          {frame === 1 && (
            <>
              {transfer(325, 110, 254, 110, copper)}
              {transfer(137, 110, 225, 110, copper)}
            </>
          )}
          {frame === 2 &&
            [119, 159, 199].map((x) => (
              <g key={x}>{trace(`M${x} 60q-10 -12 0 -24t0 -26`, copper)}</g>
            ))}
        </>
      );
    default:
      return null;
  }
}
function indicators(key: string, frame: number) {
  switch (key) {
    case "papyrussheet":
      return frame === 1 ? (
        <>
          {transfer(47, 113, 47, 45)}
          {transfer(74, 79, 141, 79)}
        </>
      ) : null;
    case "gothicvault":
      return frame === 0 ? (
        <>
          {transfer(169, 30, 133, 141)}
          {transfer(190, 30, 226, 141)}
        </>
      ) : frame === 1 ? (
        <>
          {transfer(220, 43, 119, 107)}
          {transfer(119, 107, 119, 158)}
        </>
      ) : null;
    case "towerWind":
      return frame === 0 ? (
        <>
          {trace("M12 61H144Q151 61 151 37T122 35")}
          {trace("M7 101H144Q156 101 153 126T126 118")}
        </>
      ) : frame === 2 ? (
        <>
          {transfer(105, 119, 168, 17)}
          {transfer(249, 125, 194, 17)}
        </>
      ) : null;
    case "preservation":
      return frame === 2 ? (
        <rect x={96} y={7} width="168" height="156" fill="#121013" opacity=".8" />
      ) : frame === 1 ? (
        <rect x={96} y={7} width="168" height="156" fill="#322a19" opacity=".23" />
      ) : null;
    case "diglayers":
      return frame === 1 ? (
        <>
          {[54, 92, 139].map((y) => (
            <path key={y} d={`M93 ${y}h171`} stroke="white" strokeDasharray="3 5" strokeWidth={2} />
          ))}
        </>
      ) : null;
    case "tapestryLoom":
      return frame === 0 ? (
        <>
          {transfer(127, 101, 127, 11)}
          {transfer(246, 76, 246, 165)}
        </>
      ) : frame === 1 ? (
        transfer(86, 96, 272, 96)
      ) : null;
    case "detailCarMarket":
      return null;
    case "detailValueCurve":
      return frame === 0 ? transfer(155, 44, 205, 85, copper) : null;
    case "movingAssembly":
      return frame === 1 ? transfer(180, 20, 180, 83, copper) : null;
    case "energyRange":
      return frame < 2 ? (
        <>
          {trace("M27 32h" + (frame ? 273 : 195))}
          {trace("M27 42h" + (frame ? 273 : 195))}
        </>
      ) : null;
    case "detailHotCellPack":
      return frame === 0 ? null : (
        <g className={motion.pulse}>
          <ellipse
            cx={frame === 2 ? 187 : 177}
            cy="91"
            rx={frame === 2 ? 81 : 32}
            ry="29"
            opacity=".27"
            fill={frame === 3 ? cold : "#de4822"}
          />
        </g>
      );
    case "motorMagnets":
      return frame === 0 ? trace("M135 50Q224 4 264 75T156 140") : null;
    case "injectorjet":
      return frame === 2 ? (
        <>
          {[55, 83, 111].map((y) => (
            <g key={y}>{trace(`M208 109L319 ${y + 43}`, cold, 1.5)}</g>
          ))}
        </>
      ) : null;
    case "dieselignition":
    case "detailCompressionIgnition":
      return frame === 1 ? transfer(135, 148, 135, 60, copper) : null;
    case "clutchplates":
      return transfer(134, 88, frame === 0 ? 211 : 75, 88, copper);
    case "intercoolerair":
      return frame === 2 ? transfer(65, 136, 65, 58) : null;
    case "sparkCoil":
      return frame === 2 ? (
        <g className={motion.pulse}>{trace("M170 27l5 8 -6 3 6 6", cold, 3)}</g>
      ) : null;
    case "enginecoolant":
      return frame === 2 ? (
        <>
          {transfer(127, 33, 127, 6, copper)}
          {transfer(222, 33, 222, 6, copper)}
        </>
      ) : null;
    case "driverSensors":
      return frame === 0 ? null : (
        <g>
          {[0, 1, 2].map((i) => (
            <path
              className={motion.trace}
              pathLength="100"
              key={i}
              d={`M${18 + 14 * i} 43 q-17 42 0 84`}
              fill="none"
              stroke={frame === 1 ? cold : copper}
              strokeWidth="2"
            />
          ))}
        </g>
      );
    case "abscontrol":
      return frame === 1 ? transfer(289, 80, 209, 80, copper) : null;
    case "emergencyBrake":
      return frame === 1 ? trace("M15 157H320", copper, 3) : null;
    case "tyregrip":
      return frame === 0 ? (
        <path d="M126 162H234" stroke={copper} strokeWidth="4" />
      ) : frame === 1 ? (
        <>
          {transfer(174, 118, 69, 145)}
          {transfer(203, 118, 294, 145)}
        </>
      ) : (
        <path d="M101 155H259" stroke={cold} strokeWidth="8" opacity=".68" />
      );
    case "airbagsequence":
      return frame === 1 ? <g className={motion.rise}>{line(291, 153, "Gaz")}</g> : null;
    case "beltreel":
      return frame === 1
        ? transfer(107, 83, 170, 83)
        : frame === 2
          ? transfer(251, 126, 207, 106, copper)
          : null;
    case "crumplefront":
      return frame === 1 ? transfer(61, 74, 130, 86, copper) : null;
    case "shocks":
      return frame === 1
        ? transfer(108, 150, 108, 52)
        : frame === 2
          ? transfer(95, 40, 95, 121)
          : null;
    case "startingCircuit":
      return frame === 1 ? trace("M63 150 Q176 168 270 128", copper) : null;
    default:
      return null;
  }
}
export function mobilityPlate(spec: LessonDiagramSpec, frame: number, lessonPath?: string) {
  const key = spec.id;
  const view = Object.hasOwn(plates, key) ? plates[key]?.[frame] : undefined;
  if (!view) return null;
  const [first, caption, second, caption2, link] = view;
  const chemistry =
    key === "battery" && lessonPath?.endsWith("/chimies-batteries-lithium-ion-automobile");
  const top = ((spec.canvasHeight ?? 210) - 210) / 2;
  const overlay = selectedArt(key, frame, first);

  const move =
    key === "movingAssembly" ||
    (key === "shocks" && frame === 2) ||
    (key === "editionEmissionsTest" && frame === 0) ||
    (key === "valveTiming" && frame === 2) ||
    (key === "enginecoolant" && frame === 1);
  const suffix =
    key === "gearboxpair" ? ["Réduction", "Rapport long", "Sélection"][frame] : caption;
  return (
    <g key={key + frame} transform={`translate(0 ${top})`}>
      {overlay ?? (
        <>
          <g className={move ? motion.arrive : undefined}>
            <g>
              {specimen(
                first,
                key === "mildhybrid" && frame === 2 ? 18 : second ? 7 : 24,
                9,
                second ? 149 : 312,
                152,
              )}
            </g>
          </g>
          {second && specimen(second, 204, 9, 149, 152)}
          {link && transfer(158, 90, 201, 90)}
          {indicators(key, frame)}
        </>
      )}
      {!["differentialturn", "valveTiming", "yawControl"].includes(key) &&
        line(
          second ? 82 : 180,
          192,
          chemistry ? ["Décharge Li-ion", "Circuit externe", "Recharge"][frame]! : suffix!,
        )}
      {caption2 && !["valveTiming", "yawControl"].includes(key) && line(278, 192, caption2)}
    </g>
  );
}
