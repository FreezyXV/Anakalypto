import { energyPlate } from "./Energy";
import { civilPlate } from "./CivilLaw";
import { specimen, line, transfer, motion, flow, trace, point } from "./Parts";
import type { LessonDiagramSpec } from "@/lib/lesson-visuals/registry";

type Study = [string, string] | [string, string, string, string, boolean];
// The article path takes priority when two articles use the same underlying mechanism.
const studies: Record<string, Study[]> = {
  antibodyfit: [
    ["a154-0", "Anticorps", "a154-1", "Virus", false],
    ["a154-0", "Fixation", "a154-1", "Motif", false],
    ["a154-3", "Accès bloqué"],
  ],
  editionImmuneTimeline: [
    ["a154-4", "Phagocyte"],
    ["a154-5", "Lymphocyte", "a154-1", "Antigène", false],
    ["a154-6", "Cellule mémoire", "a154-7", "Réactivation", false],
  ],
  lowGradeInflammation: [
    ["a154-8", "Lésion", "a154-9", "Réponse", true],
    ["a154-10", "Faible activité"],
    ["a154-11", "Prélèvement", "a154-43", "Analyse", false],
  ],
  antibioticsGutCommunity: [
    ["a154-13", "Diversité"],
    ["a153-gelules", "Antibiotique", "a154-14", "Perturbation", false],
    ["a154-15", "Évolution variable"],
  ],
  infantGutCommunity: [
    ["a154-16", "Environnement"],
    ["a154-17", "Apport lacté"],
    ["a154-18", "Diversification", "a154-19", "Côlon", false],
  ],
  gutEcosystem: [
    ["a154-19", "Côlon", "a154-13", "Communauté", false],
    ["a154-20", "Fibres", "a154-15", "Fermentation", true],
    ["a154-12", "Mucus et épithélium"],
  ],
  bodyclock: [
    ["a154-36", "Lumière", "a154-21", "Rétine", true],
    ["a154-39", "Obscurité", "a154-23", "Rythme interne", false],
    ["a154-22", "Horloge", "a154-19", "Organes", false],
  ],
  sleepnight: [
    ["a154-25", "Un cycle de sommeil"],
    ["a154-25", "Sommeil profond"],
    ["a154-25", "Sommeil paradoxal"],
  ],
  detailSleepStart: [
    ["a154-26", "Endormissement"],
    ["a154-27", "Sursaut"],
    ["a154-28", "Sensation de chute"],
  ],
  editionSleepDefenses: [
    ["a154-30", "Temps de repos"],
    ["a154-25", "Sommeil", "a154-5", "Immunité", false],
    ["a154-39", "Plusieurs nuits"],
  ],
  screeningJourney: [
    ["a154-63", "Invitation"],
    ["a154-41", "Test"],
    ["a154-42", "Analyse", "a154-43", "Consultation", false],
  ],
  detailEarScreen: [
    ["a154-30", "Sonde", "a154-28", "Conduit", false],
    ["a154-29", "Cochlée", "a154-30", "Sonde", false],
  ],
  editionScreeningGroups: [
    ["a154-40", "Population"],
    ["a154-41", "Résultats", "a154-40", "Groupe testé", false],
    ["a154-42", "Examen"],
    ["a154-43", "Décision partagée"],
  ],
  emergencyKitContents: [
    ["a154-48", "Eau et aliments"],
    ["a154-49", "Lampe", "a154-50", "Radio", false],
    ["a154-51", "Besoins du foyer"],
  ],
  emergencyPriorities: [
    ["a154-54", "Protection", "a153-appel", "Alerte", false],
    ["a154-54", "Froid", "a154-24", "Abri", false],
    ["a154-47", "Évaluation", "a154-51", "Ressources", false],
  ],
  smallpoxFieldResponse: [
    ["a154-47", "Recherche des cas"],
    ["a154-46", "Contacts", "a154-57", "Vaccination", false],
    ["a154-56", "Surveillance mondiale"],
  ],
  vaccineRecord: [
    ["a154-16", "Âge", "a154-63", "Calendrier", false],
    ["a153-carnet", "Carnet"],
    ["a153-carnet", "Doses", "a154-55", "Vérification", false],
  ],
  vaccineRecognition: [
    ["a154-61", "Vaccin", "a154-35", "Antigène", true],
    ["a154-5", "Lymphocytes", "a154-0", "Anticorps", true],
    ["a154-6", "Mémoire"],
  ],
  mrnavaccine: [
    ["a154-32", "Particule", "a154-33", "Cytoplasme", false],
    ["a154-34", "Ribosome"],
    ["a154-35", "Antigène", "a154-5", "Défenses", false],
  ],
  diagnosticChain: [
    ["lecteur-obd", "Code relevé", "sonde-lambda", "Sonde", false],
    ["sonde-lambda", "Capteur", "faisceau-cuivre", "Liaison", false],
    ["mecanicien-tablette", "Contrôle", "a153-mesuretest", "Mesure", false],
  ],
  detailWearPaths: [
    ["a153-compteur", "Distance", "a153-disque", "Usure", false],
    ["a153-craquelure", "Vieillissement du pneu"],
    ["a153-revision", "Historique", "pont-atelier", "Entretien", false],
  ],
  engineoil: [
    ["a153-surface", "Contact des aspérités"],
    ["a153-filet", "Huile", "a153-axe", "Film lubrifiant", false],
    ["pompe-huile", "Pompe", "bloc-pistons", "Circuit", true],
  ],
  bodyRecycling: [
    ["a153-carcasse", "Structure"],
    ["a153-carcasse", "Démontage", "a153-portiere", "Porte", false],
    ["a153-ferraille", "Métaux mêlés", "caisse-acier", "Acier trié", false],
  ],
  batteryMaterials: [
    ["a153-mesuretest", "Contrôle", "a153-cellules", "Batterie", false],
    ["a153-cellules", "Démontage", "a153-poudre", "Fraction fine", true],
    ["a153-granules", "Cuivre", "a153-cellules", "Réemploi", false],
  ],
  suspensionLinks: [
    ["a153-bras", "Bras", "a153-pivot", "Porte-roue", false],
    ["a153-verin", "Amortisseur", "roue-alliage", "Débattement", false],
    ["train-avant", "Direction", "a153-pivot", "Porte-roue", false],
  ],
  sharedMobility: [
    ["a153-partage", "Une voiture", "a153-agenda", "À tour de rôle", false],
    ["a153-covoit", "Trajet commun"],
    ["a153-covoit", "Covoiturage", "a153-velo", "Relais à vélo", false],
  ],
  utilityPayload: [
    ["a153-van", "Chargement", "a153-colis", "Volume", false],
    ["a153-colis", "Marchandise", "a153-pesee", "Masse", false],
    ["a153-van", "Livraison", "a153-ville", "Arrêts", false],
  ],
  streetCrossSection: [
    ["a153-rue", "Largeur totale"],
    ["a153-places", "Bande de stationnement"],
    ["a153-rue", "Avant", "a153-piste", "Piste cyclable", false],
  ],
  newswire: [
    ["a153-reporter", "Sur place", "a153-morse", "Dépêche", true],
    ["a153-ruban", "Transmission", "a153-amorce", "Début reçu", false],
    ["a153-journal", "Faits et contexte"],
  ],
  cheapPrint: [
    ["a153-journal", "Abonnement", "a153-euros", "Recette", false],
    ["a153-annonce", "Annonces", "a153-prospectus", "Publicité", false],
    ["a153-vendeur", "Vente au numéro"],
  ],
  printPress: [
    ["a153-caracteres", "Composition", "a153-type", "Forme", false],
    ["a153-presse", "Presse", "a153-journal", "Exemplaire", true],
    ["a153-journal", "Édition", "a153-agenda", "Parution", false],
  ],
  colourtv: [
    ["a153-pixels", "Rouge · vert · bleu"],
    ["a153-tube", "Faisceaux", "a153-tv", "Couleurs", false],
    ["a153-camera", "Émission", "a153-gris", "Luminance", true],
  ],
  radioAlert: [
    ["a153-pylone", "Diffusion de l’alerte"],
    ["a153-emetteur", "Alerte", "a153-ville", "Réception", true],
    ["a153-pilesr", "Piles", "a153-secours", "Manivelle", false],
  ],
  broadcast: [
    ["a153-studio", "Programme", "a153-emetteur", "Diffusion", true],
    ["a153-emetteur", "Un émetteur", "a153-foule", "Public", true],
    ["a153-radio", "Écoute au foyer"],
  ],
  shortwave: [
    ["a153-emetteur", "Départ", "a153-terre", "Horizon", false],
    ["a153-iono", "Bonds successifs"],
    ["a153-emetteur", "Même station", "a153-radio", "Signal variable", false],
  ],
  tvSchedule: [
    ["a153-agenda", "Horaire", "a153-salon", "Direct", false],
    ["a153-cassette", "Enregistrement", "a153-tv", "Différé", true],
    ["a153-tablette", "À la demande"],
  ],
  detailInformationSample: [
    ["a153-magazines", "Échantillon"],
    ["a153-journal", "Affirmation", "a153-loupe", "Contrôle", false],
    ["a153-journaux", "Messages", "a153-foule", "Exposition", false],
  ],
  detailSyntheticProvenance: [
    ["a153-photos", "Deux fichiers", "a153-compare", "Ressemblance", false],
    ["a153-appareil", "Prise de vue", "a153-agenda", "Date", false],
    ["a153-film", "Fichier source", "a153-edition", "Modifications", true],
  ],
  imageProvenance: [
    ["a153-details", "Détail à recouper"],
    ["a153-photos", "Cadrages"],
    ["a153-film", "Négatif", "a153-agenda", "Chronologie", false],
  ],
  confounder: [
    ["a153-cornet", "Ventes", "a153-piscine", "Affluence", false],
    ["a153-parasol", "Chaleur", "a153-cornet", "Glaces", false],
    ["a153-parasol", "Chaleur", "a153-piscine", "Baignade", false],
  ],
  verifyClaim: [
    ["a153-portrait", "Qui signe ?"],
    ["a153-portable", "Article", "a153-bureau", "Autres sources", false],
    ["a153-index", "Archives", "a153-classeur", "Document", true],
  ],
  detailNewsAvoidance: [
    ["a153-flux", "Fil continu"],
    ["a153-horloge", "Pause choisie"],
    ["a153-kiosque", "Choix de lecture"],
  ],
  newsroomCheck: [
    ["a153-carnet", "Question"],
    ["a153-compare", "Recoupement", "a153-carnet", "Notes", false],
    ["a153-classeur", "Sources", "a153-journal", "Publication", true],
  ],
  pressRevenue: [
    ["a153-journaux", "Vente", "a153-euros", "Recettes", false],
    ["a153-prospectus", "Publicité", "a153-euros", "Recettes", false],
    ["a153-journaux", "Lecteurs", "a153-annonce", "Annonceurs", false],
  ],
  editionMediaTrustSurvey: [
    ["a153-interview", "Question", "a153-groupe", "Échantillon", false],
    ["a153-groupe", "Groupe A", "a153-foule", "Groupe B", false],
    ["a153-agenda", "Période", "a153-carnet", "Questionnaire", false],
  ],
  protectedSource: [
    ["a153-ombre", "Source", "a153-reporter", "Journaliste", true],
    ["a153-lettre", "Document", "a153-loupe", "Vérification", false],
    ["a153-journal", "Publication"],
  ],
  editionOversightPlatform: [
    ["a153-serveur", "Plateforme", "a153-classeur", "Rapport", false],
    ["a153-flux", "Diffusion", "a153-foule", "Public exposé", false],
    ["a153-loi", "Obligations", "a153-bureau", "Examen", false],
  ],
  editionModerationQueue: [
    ["a153-dossiers", "Signalements", "a153-classeur", "Tri", true],
    ["a153-bureau", "Examen humain"],
    ["a153-loi", "Règle", "a153-lettre", "Motif", true],
    ["a153-lettre", "Recours", "a153-bureau", "Réexamen", true],
  ],
  editionRegulatorRoles: [
    ["a153-tv", "Programme", "a153-loupe", "Observation", false],
    ["a153-loi", "Demande", "a153-classeur", "Pièces", true],
    ["a153-classeur", "Dossier", "a153-loi", "Procédure", false],
  ],
  newsFeedDiscovery: [
    ["a153-flux", "Découverte dans le fil"],
    ["a153-ecran", "Relais", "a153-flux", "Abonné", true],
    ["a153-flux", "Extrait", "a153-portable", "Article initial", true],
  ],
  detailAccountCounts: [
    ["a153-brique", "Compte A", "a153-ecran", "Compte B", false],
    ["a153-portrait", "Une personne", "a153-ecran", "Deux comptes", false],
  ],
  htmltree: [
    ["a153-code", "Balises HTML"],
    ["a153-arbreweb", "Éléments imbriqués"],
    ["a153-navigateur", "Rendu du navigateur"],
  ],
  searchindex: [
    ["a153-serveur", "Robot", "a153-tablette", "Page", true],
    ["a153-index", "Index des pages"],
    ["a153-navigateur", "Requête", "a153-index", "Résultats", false],
  ],
  cookietoken: [
    ["a153-serveur", "Serveur", "a153-lettre", "Identifiant", true],
    ["a153-portable", "Navigateur", "a153-disquedur", "Stockage", false],
    ["a153-lettre", "Cookie", "a153-serveur", "Session", true],
  ],
  webHyperlink: [
    ["a153-tablette", "Page A", "a153-portable", "Page B", false],
    ["a153-code", "Adresse", "a153-tablette", "Destination", true],
    ["a153-navigateur", "Ressource ouverte"],
  ],
  webSnapshots: [
    ["a153-agenda", "Date", "a153-disquedur", "Capture", true],
    ["a153-ete", "Capture A", "a153-hiver", "Capture B", false],
    ["a153-versions", "Captures", "a153-loupe", "Différences", false],
  ],
  openWeb: [
    ["a153-code", "Adresse", "a153-tablette", "Page", true],
    ["a153-tablette", "Page", "a153-verrou", "Accès limité", false],
    ["a153-groupe", "Lecteurs", "a153-navigateur", "Page publique", false],
  ],
  cellhandoff: [
    ["a153-relais", "Antenne", "a153-ville", "Zone couverte", false],
    ["a153-pieton", "Déplacement"],
    ["a153-relais", "Site de départ", "a153-secteurs", "Site suivant", true],
  ],
  detailRadioCapacity: [
    ["a153-relais", "Débit", "a153-gps", "Terminal", true],
    ["a153-secteurs", "Secteurs", "a153-ville", "Usagers", false],
    ["a153-gps", "Requête", "a153-horloge", "Latence", false],
  ],
  textEncoding: [
    ["a153-sms", "140 octets utiles"],
    ["a153-brique", "7 bits", "a153-sms", "Jusqu’à 160", false],
    ["a153-gps", "16 bits", "a153-sms", "Jusqu’à 70", false],
  ],
  detailMobileGenerations: [
    ["a153-brique", "2G", "a153-sms", "Message", false],
    ["a153-ecran", "3G", "a153-tablette", "Web", false],
    ["a153-video", "Vidéo mobile"],
    ["a153-secteurs", "5G", "a153-serveur", "Réseaux", true],
  ],
  radiospectrum: [
    ["a153-oscillo", "Oscillations"],
    ["a153-spectrogramme", "Bandes distinctes"],
    ["a153-pylone", "Service", "a153-loi", "Autorisation", false],
  ],
  satrelay: [
    ["a153-sol", "Station au sol", "a153-satellite", "Espace", true],
    ["a153-satellite", "Relais"],
    ["a153-satellite", "Diffusion", "a153-ville", "Antennes", true],
  ],
  detailHandsetRelay: [
    ["a153-gps", "Terminal mobile"],
    ["a153-gps", "Terminal", "a153-orbite", "Relais", true],
    ["a153-satellite", "Satellite", "a153-parabole", "Station", true],
    ["a153-monde", "Zone visible"],
  ],
  geostationary: [
    ["a153-terre", "Équateur", "a153-satellite", "Orbite", false],
    ["a153-monde", "Rotation", "a153-satellite", "Même période", false],
    ["a153-sol", "Antenne", "a153-satellite", "Direction fixe", true],
  ],
  leoconstellation: [
    ["a153-orbite", "Passage en orbite basse"],
    ["a153-orbite", "Couverture", "a153-ville", "Zone desservie", false],
    ["a153-cubes", "Relais successifs"],
  ],
  detailGrowingSkeleton: [
    ["a153-bebe", "Fontanelles"],
    ["a153-crane", "Sutures"],
    ["a153-cartilage", "Croissance", "a153-os", "Os long", false],
  ],
  bleedingPressure: [
    ["a153-breche", "Vaisseau lésé"],
    ["a153-gaze", "Compression"],
    ["a153-pansement", "Maintien", "a153-appel", "Secours", false],
  ],
  heartloop: [
    ["a153-muscles", "Organes", "a153-coeur", "Retour veineux", true],
    ["a153-coupe", "Cœur droit", "a153-poumons", "Poumons", true],
    ["a153-coeur", "Cœur gauche", "a153-muscles", "Organes", true],
  ],
  clotmesh: [
    ["a153-breche", "Paroi lésée"],
    ["a153-bouchon", "Amas de plaquettes"],
    ["a153-fibrine", "Réseau de fibrine"],
  ],
  editionHeartSignal: [
    ["a153-rythmeincoherent", "Signal perturbé"],
    ["a153-dae", "Choc si indiqué"],
    ["a153-ecg", "Rythme organisé possible"],
  ],
  tourniquetScope: [
    ["a153-gaze", "Compression locale"],
    ["a153-garrot", "Garrot de membre"],
    ["a153-montre", "Heure", "a153-appel", "Secours", false],
  ],
  editionVesselRisks: [
    ["a153-sain", "Artère saine"],
    ["a153-plaque", "Plaque dans la paroi"],
    ["a153-brassard", "Pression", "a153-plaque", "Paroi", false],
  ],
  chestCompression: [
    ["a153-sternum", "Thorax"],
    ["a153-mannequin", "Compression et retour"],
    ["a153-dae", "Choc si nécessaire"],
  ],
  editionPressureWaves: [
    ["a153-coeur", "Contraction", "a153-brassard", "Systole", false],
    ["a153-coupe", "Relâchement", "a153-brassard", "Diastole", false],
    ["a153-agenda", "Répéter", "a153-brassard", "Mesure", false],
  ],
  nutrientUses: [
    ["a153-pain", "Glucides", "a153-muscles", "Énergie", true],
    ["a153-oeufs", "Protéines", "a153-muscles", "Tissus", true],
    ["a153-fruits", "Vitamines", "a153-cellule", "Réactions", false],
  ],
  gutabsorption: [
    ["a153-estomac", "Digestion", "a153-tubedigestif", "Intestin", true],
    ["a153-villosites", "Paroi", "a153-muqueuse", "Absorption", true],
    ["a153-villosite", "Villosité", "a153-capillaire", "Sang", false],
  ],
  rehydrationUptake: [
    ["a153-tubedigestif", "Intestin", "a153-eau", "Eau perdue", false],
    ["a153-sachet", "Solution", "a153-villosites", "Absorption", true],
    ["a153-trousse", "Aide médicale urgente"],
  ],
  gastricbarrier: [
    ["a153-estomac", "Plis gastriques"],
    ["a153-mucus", "Couche de mucus"],
    ["a153-barrieregas", "Bicarbonate dans le mucus"],
  ],
  liverlobule: [
    ["a153-foie", "Deux apports sanguins"],
    ["a153-lobule", "Vers la veine centrale"],
    ["a153-lobule", "Bile vers les bords"],
  ],
  editionDeficitCurve: [
    ["a153-fruits", "Sources de vitamines"],
    ["a153-foie", "Réserves du foie"],
    ["a153-os", "Tissu osseux", "a153-muscles", "Fonction", false],
  ],
  detailPainSignal: [
    ["a153-derme", "Récepteurs"],
    ["a153-neurone", "Signal", "a153-moelle", "Moelle", true],
    ["a153-cerveau", "Perception de la douleur"],
  ],
  thermostatbody: [
    ["a153-thermo", "Température", "a153-cerveau", "Régulation", false],
    ["a153-sueur", "Évaporation", "a153-ouvertv", "Dilatation", false],
    ["a153-frisson", "Frissons", "a153-muscles", "Chaleur", false],
  ],
  neuron: [
    ["a153-neurone", "Signal sur l’axone"],
    ["a153-synb", "Libération des messagers"],
    ["a153-synapse", "Réception du message"],
  ],
  detailSynapseRemodel: [
    ["a153-syna", "Connexion"],
    ["a153-synb", "Transmission modulée"],
    ["a153-reseau", "Réseau remanié"],
  ],
  withdrawalreflex: [
    ["a153-poele", "Chaleur", "a153-derme", "Détection", false],
    ["a153-moelle", "Moelle", "a153-muscles", "Commande", true],
    ["a153-main", "Retrait", "a153-cerveau", "Information", false],
  ],
  editionYawnObservation: [
    ["a153-baille", "Bâillement observé"],
    ["a153-baille", "Signal", "a153-groupe", "Réponses variées", false],
    ["a153-interview", "Contexte social"],
  ],
  "/corps-humain-et-sante/anatomie/systeme-nerveux/systeme-nerveux-structure-fonctionnement": [
    ["a153-nerfs", "Réseau nerveux", "a153-neurone", "Axone", false],
    ["a153-neurone", "Neurone", "a153-synapse", "Messagers", false],
    ["a153-synapse", "Transmission", "a153-neurone", "Cellule cible", true],
  ],
  coldFluPatterns: [
    ["a153-mouchoirs", "Début", "a153-thermo", "Fièvre possible", false],
    ["a153-fatigue", "Fatigue", "a153-thermo", "Température", false],
    ["a153-grippe", "Virus", "a153-stetho", "Examen", false],
  ],
  alveoli: [
    ["a153-bronches", "Bronches", "a153-sacs", "Alvéoles", true],
    ["a153-sacs", "Alvéoles", "a153-capillaire", "Capillaires", false],
    ["a153-rouges", "Transport par le sang"],
  ],
  airwayObstruction: [
    ["a153-toux", "Toux efficace"],
    ["a153-gorge", "Obstruction grave"],
    ["a153-trousse", "Réponse adaptée"],
  ],
  "/corps-humain-et-sante/anatomie/systeme-respiratoire/echanges-gazeux-et-respiration": [
    ["a153-poumons", "Inspiration", "a153-sacs", "Alvéoles", true],
    ["a153-sacs", "Paroi fine", "a153-rouges", "Globules", false],
    ["a153-capillaire", "Capillaires", "a153-coeur", "Retour au cœur", true],
  ],
  detailAltitudeLung: [
    ["a153-sommet", "Même proportion d’O₂"],
    ["a153-sommet", "Air raréfié", "a153-poumons", "Inspiration", false],
    ["a153-poumons", "Ventilation", "a153-rouges", "Transport", false],
  ],
  editionCellCycleControl: [
    ["a153-cellule", "Contrôle", "a153-filles", "Division", true],
    ["a153-adn", "ADN", "a153-cellule", "Contrôle altéré", false],
    ["a153-tumeur", "Cellules accumulées"],
  ],
  editionGlucoseGates: [
    ["a153-pancreas", "Insuline", "a153-muscles", "Réponse", true],
    ["a153-recepteur", "Signal", "a153-muscles", "Réponse réduite", false],
    ["a153-sang", "Prélèvement", "a153-lecteur", "Glycémie", false],
  ],
  obesityIndicators: [
    ["a153-groupe", "Adultes observés"],
    ["a153-groupe", "Sous-groupe", "a153-foule", "Ensemble", false],
    ["a153-salade", "Alimentation", "a153-marche", "Activité", false],
  ],
  choleraWaterRoute: [
    ["a153-cholera", "Bactérie", "a153-eau", "Eau contaminée", false],
    ["a153-puits", "Point partagé", "a153-ville", "Foyers", false],
    ["a153-station", "Traitement", "a153-robinet", "Eau sûre", true],
  ],
  tetanusSignal: [
    ["a153-plaie", "Brèche", "a153-tetanos", "Bactérie", false],
    ["a153-synapse", "Transmission", "a153-muscles", "Contraction", false],
    ["a153-vaccin", "Vaccination", "a153-pansement", "Soins", false],
  ],
  drinkingWaterNetwork: [
    ["a153-nappe", "Zone de captage"],
    ["a153-station", "Traitement", "a153-tour", "Distribution", true],
    ["a153-robinet", "Robinet", "a153-flacon", "Prélèvement", true],
  ],
  woundBarrier: [
    ["a153-plaie", "Écharde"],
    ["a153-robinet", "Eau", "a153-main", "Rinçage", true],
    ["a153-pansement", "Protection de la plaie"],
  ],
  foodWaterRoutes: [
    ["a153-nappe", "Ressource", "a153-eau", "Eau", false],
    ["a153-poulet", "Surface", "a153-lavage", "Mains", false],
    ["a153-salade", "Repas"],
  ],
  latentVaricella: [
    ["a153-herpes", "Virus", "a153-peau", "Peau", false],
    ["a153-ganglion", "Ganglion nerveux"],
    ["a153-ganglion", "Nerf", "a153-derme", "Peau", true],
  ],
  antibioticSelection: [
    ["a153-bacilles", "Sensibles", "a153-mutant", "Résistante", false],
    ["a153-gelules", "Antibiotique", "a153-mutant", "Survivante", false],
    ["a153-mutant", "Descendance"],
  ],
  transmissionRoutes: [
    ["a153-tousse", "Émission", "a153-gouttes", "Particules", false],
    ["a153-main", "Contact", "a153-ecran", "Objet", false],
    ["a153-masque", "Air", "a153-lavage", "Mains", false],
  ],
  editionDepressionFrames: [
    ["a153-fatigue", "Fatigue possible"],
    ["a153-agenda", "Durée des symptômes"],
    ["a153-nuit", "Sommeil", "a153-therapie", "Évaluation", false],
  ],
  editionExerciseMood: [
    ["a153-course", "Activité"],
    ["a153-marche", "Après la séance"],
    ["a153-agenda", "Régularité", "a153-marche", "Marche", false],
  ],
  editionStressPacing: [
    ["a153-fatigue", "Demande", "a153-coeur", "Réponse", false],
    ["a153-souffle", "Respiration calme"],
    ["a153-pause", "Reprise progressive"],
  ],
  editionTraumaTriggers: [
    ["a153-cloche", "Indice sonore"],
    ["a153-poignet", "Réaction", "a153-souffle", "Respiration", false],
    ["a153-therapie", "Contexte et soutien"],
  ],
  editionThermalBalance: [
    ["a153-muscles", "Production", "a153-derme", "Échanges", false],
    ["a153-veste", "Froid", "a153-frisson", "Perte de chaleur", false],
    ["a153-chaleur", "Chaleur", "a153-sueur", "Évaporation", false],
  ],
  editionAllergyResponse: [
    ["a153-pollen", "Pollen", "a153-anticorps", "Anticorps", false],
    ["a153-mast", "Médiateurs"],
    ["a153-mouchoirs", "Nez", "a153-bronches", "Bronches", false],
  ],
};
const signal = "#00678a",
  warm = "#a44320";
// Keep the four tracked cells separate from the travelling pressure crest.
// In the dialyser a different variable (the membrane) constrains their position.
function corpuscle(x: number, y: number, scale: number) {
  return (
    <g key={x} data-blood-cell="true" transform={`translate(${x} ${y}) scale(${scale})`}>
      {specimen("hematie", -10, -6, 20, 12)}
    </g>
  );
}
function pulseDetail(frame: number) {
  const crest = [93, 215, 275][frame]!;
  return (
    <>
      {specimen(frame === 2 ? "a153-pouls" : "a153-coeur", 5, 0, 108, 90)}
      {line(231, 31, frame === 2 ? "Au poignet" : "Onde de pression")}
      <g data-pulse-crest={crest}>
        <path
          d={`M18 106H${crest - 49}q22 0 36 -14q13 -12 26 0t36 14H342V150H${crest + 49}q-22 0 -36 14q-13 12 -26 0t-36 -14H18Z`}
          fill="#fff0eb"
          stroke="#92392b"
          strokeWidth="3.1"
        />
        {transfer(crest, 108, crest, 79, warm)}
        {transfer(crest, 147, crest, 174, warm)}
      </g>
      {[48, 117, 185, 253].map((x, i) => corpuscle(x + frame * 10, 128 + (i % 2 ? 5 : -5), 1.85))}
      {transfer(144, 58, 309, 58)}
      {line(180, 198, "Globules rouges")}
    </>
  );
}
function dialyserDetail(frame: number) {
  return (
    <>
      {specimen("a153-filtre", 1, 1, 86, 52)}
      {line(186, 26, ["Deux circuits", "Passage de l’urée", "Retrait d’eau"][frame]!)}
      <rect x={45} y={45} width={270} height={118} rx="9" fill="#e1f3fa" />
      <rect x={45} y={84} width={270} height={40} fill="#fcddd5" />
      <g data-hollow-fibre="104">{specimen("paroi-filtre", 20, -9, 320, 226)}</g>
      {[77, 129, 181, 233, 285].map((x) => corpuscle(x + frame * 3, 104, 0.92))}
      <g data-filter-fluid="blood">{transfer(59, 104, 101, 104, warm)}</g>
      <g data-filter-fluid="dialysate">{transfer(284, 146, 224, 146, signal)}</g>
      {frame !== 0 &&
        [120, 168, 216].map((x) => (
          <g key={x}>{transfer(x, 94, x, 56, frame === 1 ? warm : signal)}</g>
        ))}
      {line(82, 192, "Sang")}
      {line(272, 192, "Dialysat")}
    </>
  );
}
// A longitudinal enlargement of the core. The dark ferrule remains at the
// left of the section, away from the magnified ray path.
function lightGuide(frame: number, access: boolean) {
  if (frame === 2) {
    if (access)
      return (
        <>
          {specimen("a153-ont", 5, 26, 145, 116)}
          {specimen("a153-box", 214, 29, 139, 112)}
          {transfer(150, 88, 209, 88)}
          {line(80, 175, "Conversion")}
          {line(281, 175, "Réseau local")}
          {line(180, 198, "Lumière → signal électrique")}
        </>
      );
    return (
      <>
        {specimen("a153-prise", 5, 23, 143, 131)}
        {specimen("a153-ont", 211, 14, 144, 141)}
        {transfer(151, 87, 206, 87, warm)}
        {flow("M40 23H78V10H103V23H130", warm, 2.4)}
        {flow("M228 23H266V10H291V23H318", signal, 2.4)}
        {line(79, 180, "Lumière")}
        {line(280, 180, "Récepteur")}
        {line(180, 201, "Une impulsion électrique")}
      </>
    );
  }
  return (
    <>
      {specimen(access ? "a153-jonction" : "fibre-verre", 1, 14, 144, 141)}
      {line(82, 187, access ? "Raccordement" : "Fibre en coupe")}
      <rect
        x={149}
        y={65}
        width={202}
        height={48}
        rx="6"
        fill="#e1eef3"
        stroke="#64829a"
        strokeWidth="1.3"
      />
      <path d="M149 76H351V102H149Z" fill="#faf5df" stroke="#ac8b52" strokeWidth="1" />
      {frame === 0 ? (
        <>
          {point(261, 39, "Gaine", 221, 70)}
          {point(282, 148, "Cœur", 277, 88)}
        </>
      ) : (
        <>
          {flow("M150 91L180 77L234 101L288 77L341 101L351 96", warm, 2.7)}
          {line(246, 46, "Rayon guidé")}
          {line(255, 148, "Réflexion totale")}
        </>
      )}
      {line(250, 187, "Coupe agrandie")}
    </>
  );
}
// Morse timing is a ratio: a dash lasts three time units and the gap
// between elements of one letter is one time unit.
function morseSignal(frame: number) {
  if (frame === 2)
    return (
      <>
        {specimen("a153-morse", 8, 15, 144, 122)}
        {specimen("a153-electro", 210, 15, 144, 122)}
        {transfer(156, 91, 201, 91)}
        {line(80, 184, "Émetteur")}
        {line(280, 184, "Récepteur")}
      </>
    );
  const unit = 22;
  const width = frame === 0 ? unit : unit * 3;
  const first = (360 - 3 * width - 2 * unit) / 2;
  return (
    <>
      {specimen(frame === 0 ? "cle-rupture" : "cle-contact", 38, -12, 284, 166)}
      <g>
        {[0, 1, 2].map((n) => (
          <g key={n}>
            {
              <rect
                x={first + (unit + width) * n}
                y={140}
                width={width}
                height={7}
                rx={3.5}
                fill={warm}
                className={motion.pulse}
                style={{ animationDelay: n * (frame ? 0.49 : 0.25) + "s" }}
              />
            }
          </g>
        ))}
      </g>
      {line(180, 184, frame ? "O · trois traits" : "S · trois points")}
    </>
  );
}
function editorialChoices(frame: number) {
  const a = frame === 2 ? "a153-renard" : "a153-peinture";
  const b = frame === 2 ? "a153-peinture" : "a153-renard";
  return (
    <>
      {specimen(a, 8, 7, frame ? 139 : 109, 150)}
      {specimen(b, frame ? 162 : 126, frame ? 28 : 7, frame ? 101 : 109, frame ? 108 : 150)}
      {specimen("a153-ete", frame ? 274 : 243, frame ? 51 : 7, frame ? 80 : 109, frame ? 73 : 150)}
      {line(frame ? 76 : 62, 187, frame ? "1" : "Art")}
      {line(frame ? 212 : 180, 187, frame ? "2" : "Faune")}
      {line(frame ? 312 : 297, 187, frame ? "3" : "Paysage")}
      {frame > 0 && transfer(285, 27, 84, 27)}
    </>
  );
}

function feedOrder(frame: number) {
  const pictures = ["a153-peinture", "a153-renard", "a153-ete"] as const;
  const order = frame ? [2, 0, 1] : [0, 1, 2];
  return (
    <>
      {specimen(
        frame === 0 ? "a153-horloge" : frame === 1 ? "a153-flux" : "a153-montre",
        2,
        13,
        116,
        132,
      )}
      {frame === 2 && transfer(116, 84, 151, 84)}
      {order.map((n, i) => (
        <g
          key={n}
          className={frame === 1 ? motion.arrive : undefined}
          style={{ animationDelay: i * 0.14 + "s" }}
        >
          {specimen(pictures[n]!, 158, 6 + i * 55, 185, 51)}
          {line(162, 36 + i * 55, String(i + 1))}
        </g>
      ))}
      {line(64, 188, ["Date", "Fil", "Durée"][frame]!)}
      {line(251, 188, frame ? "Ordre classé" : "Chronologie")}
    </>
  );
}
function transmission(frame: number) {
  return (
    <>
      {specimen("a153-galene", 115, frame === 2 ? 43 : 23, 130, 114)}
      {specimen(
        frame === 0 ? "a153-condensateur" : frame === 1 ? "a153-oscillo" : "a153-fil",
        1,
        24,
        107,
        117,
      )}
      {specimen(frame === 1 ? "a153-oscillo" : "a153-casque", 251, 24, 107, 117)}
      {frame === 1 ? (
        <g>
          {flow(
            "M9 29q4 -15 8 0t8 0q4 -8 8 0t8 0q4 -22 8 0t8 0q4 -18 8 0t8 0q4 -9 8 0t8 0",
            signal,
            2,
          )}
          {flow("M259 29q4 -15 8 0h8q4 -8 8 0h8q4 -22 8 0h8q4 -18 8 0h8q4 -9 8 0h8", warm, 2)}
        </g>
      ) : null}
      {frame === 2 && (
        <>
          {transfer(95, 150, 147, 150)}
          {transfer(213, 150, 265, 150)}
        </>
      )}
      {line(57, 188, ["Accord", "Signal", "Antenne"][frame]!)}
      {line(180, 188, "Cristal")}
      {line(303, 188, frame === 1 ? "Détecté" : "Casque")}
    </>
  );
}

function details(id: string, frame: number) {
  switch (id) {
    case "utilityPayload":
      return frame === 1 ? <>{transfer(294, 27, 294, 68, warm)}</> : null;

    case "streetCrossSection":
      return frame === 1 ? (
        <>
          {transfer(21, 46, 21, 121, warm)}
          {transfer(338, 121, 338, 46, warm)}
        </>
      ) : null;
    case "thermostatbody":
      return frame === 1 ? (
        <>
          {[0, 1, 2].map((n) => (
            <g key={n}>{flow(`M${48 + n * 26} 30l-5 -7 5 -10`, signal, 2)}</g>
          ))}
        </>
      ) : null;
    case "webSnapshots":
      return frame === 1 ? (
        <>
          {line(81, 22, "t₁")}
          {line(279, 22, "t₂")}
        </>
      ) : null;
    case "obesityIndicators":
      return frame === 1 ? (
        <>
          {line(180, 87, "÷")}
          {trace("M35 158H123", signal, 2)}
        </>
      ) : null;
    case "foodWaterRoutes":
      return frame === 1 ? flow("M120 32Q180 3 240 30") : null;
    case "clotmesh":
      return frame === 2 ? point(63, 47, "Fibrine", 155, 88) : null;
    case "detailNewsAvoidance":
      return frame === 0 ? <g>{transfer(270, 40, 270, 131)}</g> : null;
    case "editionMediaTrustSurvey":
      return frame === 1 ? transfer(162, 87, 200, 87) : null;
    case "detailInformationSample":
      return frame === 2 ? flow("M127 78H198") : null;
    case "bleedingPressure":
      return frame === 1 ? transfer(68, 35, 68, 95, warm) : null;
    case "editionVesselRisks":
      return frame === 1 ? point(61, 56, "Dépôt", 171, 83) : null;
    case "nutrientUses":
      return frame === 2 ? transfer(160, 88, 200, 88) : null;
    case "gutabsorption":
      return frame === 2 ? (
        <>
          {transfer(162, 65, 202, 65, warm)}
          {line(180, 44, "Sucres")}
        </>
      ) : null;
    case "sharedMobility":
      return frame === 1 ? flow("M82 153H275") : null;
    case "detailWearPaths":
      return frame === 1 ? point(68, 39, "Fissure", 154, 82) : null;
    case "detailAltitudeLung":
      return frame === 1 ? flow("M159 86H201") : null;
    case "editionExerciseMood":
      return frame === 0 ? flow("M37 152H309") : null;
    case "drinkingWaterNetwork":
      return frame === 0 ? flow("M118 98H231") : null;
    case "newsroomCheck":
      return frame === 1 ? transfer(159, 87, 201, 87) : null;
    case "printPress":
      return frame === 0 ? transfer(156, 89, 201, 89) : null;

    case "colourtv":
      if (frame === 1)
        return (
          <>
            {flow("M130 17Q180 6 223 17")}
            {line(180, 39, "Y + couleur")}
          </>
        );
      return frame === 0 ? (
        <g>
          {["#ab211f", "#167138", "#115da2"].map((tone, i) => (
            <circle
              key={tone}
              cx={57 + i * 123}
              cy={83}
              r={8}
              stroke="#fff"
              strokeWidth="2.2"
              fill={tone}
              className={motion.pulse}
            />
          ))}
        </g>
      ) : null;
    case "satrelay":
      return frame === 1 ? (
        <>
          {transfer(25, 149, 94, 83)}
          {transfer(257, 83, 336, 149, warm)}
        </>
      ) : null;
    case "leoconstellation":
      return frame === 0 ? flow("M64 158Q181 182 302 145") : null;
    case "detailPainSignal":
      return frame === 0 ? point(63, 47, "Peau", 134, 58) : null;
    case "alveoli":
      return frame === 1 ? (
        <>
          {transfer(153, 63, 205, 63, warm)}
          {transfer(205, 105, 153, 105, signal)}
          {line(179, 46, "O₂")}
          {line(179, 131, "CO₂")}
        </>
      ) : null;

    case "editionGlucoseGates":
      if (frame === 2) return null;
      return (
        <g>
          {[0, 1, 2].map((n) => (
            <g key={n}>{specimen("a153-glucose", 151 + n * 15, 100 - (n % 2) * 14, 20)}</g>
          ))}
        </g>
      );
    case "editionAllergyResponse":
      return frame === 1 ? (
        <g>
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 180 85)`}>
              {transfer(180, 30, 180, 8, warm)}
            </g>
          ))}
        </g>
      ) : null;
    case "choleraWaterRoute":
      return frame === 1 ? <>{flow("M120 32Q180 3 240 30")}</> : null;
    case "gastricbarrier":
      return frame === 2 ? point(54, 47, "Mucus", 159, 49) : null;
    case "editionDepressionFrames":
      return frame === 1 ? trace("M98 158H254", warm) : null;
    default:
      return null;
  }
}
function effect(id: string, frame: number) {
  switch (id) {
    case "liverlobule":
      if (!frame) return null;
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 180 85)`}>
              {
                <>
                  <path
                    d={frame === 1 ? "M180 31V68" : "M180 67V31"}
                    stroke="white"
                    strokeWidth="5.6"
                    strokeLinecap="round"
                  />
                  {frame === 1 ? transfer(180, 31, 180, 68) : transfer(180, 67, 180, 31, warm)}
                </>
              }
            </g>
          ))}
        </g>
      );
    case "radiospectrum":
      return frame === 0
        ? flow("M78 20q10 -22 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0")
        : null;
    case "cookietoken":
      return frame === 1 ? null : flow(frame === 0 ? "M104 19H253" : "M254 19H104", warm);
    case "editionCellCycleControl":
      return frame === 1 ? point(61, 26, "ADN", 87, 79) : null;
    case "cellhandoff":
      return frame === 1 ? transfer(64, 154, 301, 154) : null;
    case "textEncoding":
      return (
        <g>
          {Array.from({ length: frame === 1 ? 7 : frame === 2 ? 16 : 14 }, (_, n) => (
            <rect
              key={n}
              x={17 + n * (frame === 1 ? 19 : frame === 2 ? 8.3 : 23)}
              y={159}
              width={frame === 1 ? 16 : frame === 2 ? 6 : 19}
              height={5}
              rx={2}
              fill={frame === 2 ? warm : signal}
            />
          ))}
        </g>
      );
    case "antibioticSelection":
      return frame === 2 ? (
        <g>
          {specimen("a153-mutant", 10, 95, 101, 70)}
          {specimen("a153-mutant", 248, 13, 99, 68)}
        </g>
      ) : null;
    case "editionStressPacing":
      if (frame !== 1) return null;
      return (
        <g className={motion.pulse}>
          <path
            d="M170 43q21 15 0 34m14 -44q34 25 0 54"
            stroke={signal}
            fill="none"
            strokeWidth="2"
          />
        </g>
      );
    case "transmissionRoutes":
      return frame === 0 ? flow("M142 62Q179 42 204 69") : null;
    case "editionThermalBalance":
      return frame === 1
        ? transfer(159, 29, 203, 29)
        : frame === 2
          ? transfer(202, 29, 158, 29, warm)
          : null;
    case "confounder":
      return frame > 0 ? transfer(161, 85, 200, 85, warm) : null;
    case "chestCompression":
      return frame === 1 ? (
        <g>
          {transfer(50, 34, 50, 112, warm)}
          {transfer(310, 112, 310, 34)}
        </g>
      ) : null;
    case "geostationary":
      return frame === 1 ? flow("M60 26Q170 -8 306 29") : null;
    case "editionPressureWaves":
      return frame === 2 ? trace("M148 88l9 0 6 -13 7 28 8 -15 10 0", warm) : null;
    default:
      return null;
  }
}
function propagation(id: string, frame: number) {
  switch (id) {
    case "engineoil":
      return frame === 0 ? (
        <g>
          {[0, 1, 2].map((n) => (
            <g key={n}>{trace(`M${157 + n * 19} 66l8 13 -7 8 10 16`, warm)}</g>
          ))}
        </g>
      ) : null;
    case "shortwave":
      return frame === 0 ? (
        <>
          {flow("M84 34Q199 -10 271 32", signal)}
          {trace("M86 34H178", "#748999", 1.3)}
        </>
      ) : null;
    case "neuron":
      return frame === 0 ? flow("M130 75Q180 80 192 111T249 135", warm) : null;
    case "detailSynapseRemodel":
      return frame < 2 ? (
        <g>
          {Array.from({ length: frame ? 6 : 2 }, (_, i) => (
            <circle
              key={i}
              cx={144 + i * 14}
              cy={92 + (i % 2) * 6}
              r="3"
              stroke="white"
              fill={warm}
              className={motion.pulse}
            />
          ))}
        </g>
      ) : null;
    case "detailRadioCapacity":
      return frame === 0 ? flow("M139 60 Q181 31 228 60") : null;
    case "detailGrowingSkeleton":
      return frame === 0 ? point(66, 37, "Espace", 151, 72) : null;

    case "radioAlert":
    case "broadcast":
      return frame === 1 ? flow("M108 31Q184 0 263 34", signal) : null;
    case "detailSyntheticProvenance":
      return frame === 0 ? (
        <circle
          cx="64"
          cy="95"
          r="30"
          fill="none"
          stroke={signal}
          strokeWidth="2"
          className={motion.pulse}
        />
      ) : null;
    default:
      return null;
  }
}
function immuneDetails(id: string, frame: number) {
  switch (id) {
    case "editionImmuneTimeline":
      return frame === 1 ? transfer(203, 86, 158, 86) : null;
    case "lowGradeInflammation":
      return frame === 0
        ? flow("M31 149H88L119 18L159 134H323", warm)
        : frame === 1
          ? flow("M21 147H52L75 130H333", warm)
          : null;
    case "antibioticsGutCommunity":
      return frame === 1 ? transfer(156, 89, 201, 89, warm) : null;
    case "infantGutCommunity":
      return frame === 2 ? transfer(158, 82, 201, 82) : null;
    case "bodyclock":
      return frame === 1 ? (
        <g transform="translate(279 84)">
          <g className={motion.rotor}>{trace("M0 -47V0L29 14", warm, 3)}</g>
        </g>
      ) : null;
    case "sleepnight":
      return (
        <g>
          {[0, 1, 2, 3].map((n) => (
            <g key={n}>
              {flow(`M${18 + n * 80} 145h14v10h${38 - n * 7}v-22h${14 + n * 7}v12h14`, signal, 2)}
            </g>
          ))}
          {frame > 0 && (
            <rect
              x={frame === 1 ? 32 : 287}
              y={frame === 1 ? 151 : 129}
              width={frame === 1 ? 38 : 35}
              height={8}
              rx={4}
              fill={warm}
              className={motion.pulse}
            />
          )}
        </g>
      );
    case "detailSleepStart":
      return frame === 1
        ? flow("M34 134h74l12 -30 11 46 12 -16h146", warm)
        : frame === 2
          ? transfer(306, 31, 306, 134)
          : null;
    case "editionSleepDefenses":
      return frame === 1 ? (
        <>
          {transfer(157, 62, 203, 62)}
          {transfer(203, 103, 157, 103, warm)}
        </>
      ) : null;
    case "detailEarScreen":
      return frame === 0 ? transfer(157, 82, 202, 82) : transfer(155, 83, 202, 83, warm);
    case "editionScreeningGroups":
      return frame === 1 ? transfer(206, 84, 157, 84) : null;
    case "smallpoxFieldResponse":
      return frame === 1 ? (
        <circle
          cx={83}
          cy={83}
          r={62}
          stroke={warm}
          fill="none"
          strokeWidth="2"
          className={motion.pulse}
        />
      ) : null;
    case "vaccineRecord":
      return frame === 2 ? transfer(158, 87, 201, 87) : null;
    case "mrnavaccine":
      return frame === 0
        ? transfer(157, 88, 201, 88)
        : frame === 1
          ? point(63, 47, "ARNm", 160, 88)
          : transfer(159, 86, 201, 86);
    case "vaccineRecognition":
      return frame === 2 ? trace("M113 165H250") : null;
    default:
      return null;
  }
}

export function networksPlate(spec: LessonDiagramSpec, frame: number, lessonPath?: string) {
  // Card URLs include the slash, article paths from the database omit it.
  if (spec.id === "antibodyfit") {
    const y = ((spec.canvasHeight ?? 210) - 210) / 2;
    return (
      <g transform={`translate(0 ${y})`} key={frame}>
        {frame === 2 ? (
          <>
            {specimen("immunite154-3", 5, 15, 145, 145)}
            {specimen("a154-33", 215, 15, 137, 145)}
            {trace("M166 67L194 101M194 67L166 101", warm, 4)}
            {line(82, 185, "Virus recouvert")}
            {line(282, 185, "Cellule")}
          </>
        ) : (
          <>
            {specimen("immunite154-1", 180, 9, 154, 154)}
            <g transform="translate(0 95)">
              <g className={frame ? motion.binding : undefined}>
                <g transform="translate(179 0) rotate(90)">
                  {specimen("immunite154-0", -46, -26, 92, 92)}
                </g>
              </g>
            </g>
            {!frame && transfer(92, 93, 164, 93)}
            {line(180, 188, frame ? "Un bras se fixe au motif" : "Site de liaison")}
          </>
        )}
      </g>
    );
  }
  const legal = civilPlate(spec, frame);
  if (legal) return legal;
  const path = lessonPath && !lessonPath.startsWith("/") ? "/" + lessonPath : lessonPath;
  const energy = energyPlate(spec, frame, path);
  if (energy) return energy;
  const key =
    path &&
    (Object.hasOwn(studies, path) ||
      path ===
        "/communication-et-medias/telecommunications/fibre-et-reseaux-fixes/fibre-optique-et-reseaux-dacces")
      ? path
      : spec.id;
  const dy = ((spec.canvasHeight ?? 210) - 210) / 2;
  if (spec.id === "pulsewave") return <g transform={`translate(0 ${dy})`}>{pulseDetail(frame)}</g>;
  if (spec.id === "dialyser")
    return <g transform={`translate(0 ${dy})`}>{dialyserDetail(frame)}</g>;
  if (spec.id === "wirelessmorse")
    return <g transform={`translate(0 ${dy})`}>{morseSignal(frame)}</g>;
  if (spec.id === "feedRanking")
    return <g transform={`translate(0 ${dy})`}>{editorialChoices(frame)}</g>;
  if (spec.id === "fibre")
    return <g transform={`translate(0 ${dy})`}>{lightGuide(frame, key !== spec.id)}</g>;
  if (spec.id === "detailFeedRanking")
    return <g transform={`translate(0 ${dy})`}>{feedOrder(frame)}</g>;
  if (spec.id === "crystalradio")
    return <g transform={`translate(0 ${dy})`}>{transmission(frame)}</g>;
  const group = Object.hasOwn(studies, key) ? studies[key] : undefined;
  const view = group?.[frame];
  if (!group || !view) return null;
  const [left, title, right, subtitle, link] = view;
  const focus = group.some((other) => other !== view && other[0] === left && other[2] === right);
  const offset = focus ? (frame - 1) * 6 : 0;

  const moving =
    frame === 1 && ["suspensionLinks", "chestCompression", "cellhandoff"].includes(spec.id);
  return (
    <g transform={`translate(0 ${dy})`} key={key + frame}>
      <g className={moving ? motion.arrive : undefined}>
        {specimen(left, (right ? 6 : 20) + offset, 9, right ? 149 : 320, 150)}
      </g>
      {right && specimen(right, 205 - offset, 9, 149, 150)}
      {link && transfer(158, 87, 201, 87)}
      {propagation(key, frame)}
      {details(key, frame)}
      {immuneDetails(spec.id, frame)}
      {key !== spec.id && spec.id === "alveoli" && frame === 1 && (
        <>
          {transfer(154, 65, 204, 65, warm)}
          {transfer(204, 109, 154, 109, signal)}
          {line(179, 49, "O₂")}
          {line(179, 136, "CO₂")}
        </>
      )}
      {key !== spec.id && spec.id === "neuron" && frame === 1 && <>{transfer(159, 86, 201, 86)}</>}
      {effect(spec.id, frame)}
      {line(right ? 81 : 180, 188, title)}
      {subtitle && line(279, 188, subtitle)}
    </g>
  );
}
