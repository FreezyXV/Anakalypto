import { specimen, line, transfer, motion, trace, flow } from "./Parts";
import type { LessonDiagramSpec } from "@/lib/lesson-visuals/registry";
type Evidence =
  | [source: string, caption: string]
  | [source: string, caption: string, related: string, otherCaption: string, handoff: boolean];
const panels: Record<string, Evidence[]> = {
  editionRentedRooms: [
    ["a154-bail", "Logement"],
    ["a154-cles", "Usage", "a154-loyer", "Paiement", false],
    ["a154-controle", "Inspection", "a153-photos", "État initial", false],
  ],
  detailCivilCode: [
    ["a154-rouleaux", "Usages"],
    ["a154-loiancien", "1804", "a154-code", "Code commun", true],
    ["a154-civil", "Édition révisée"],
  ],
  editionContractTerms: [
    ["a154-consentement", "Accord"],
    ["a154-capacite", "Capacité"],
    ["a154-conditions", "Objet licite"],
  ],
  editionHoldingTitle: [
    ["a154-pret", "Usage", "a154-cles", "Détention", false],
    ["a154-propriete", "Véhicule", "a154-titre", "Justificatif", false],
  ],
  editionSharedRisk: [
    ["a154-primes", "Cotisations", "a154-assureur", "Mutualisation", true],
    ["a154-choc", "Sinistre", "a154-expertise", "Évaluation", true],
    ["a154-assureur", "Garanties", "a154-police", "Exclusions", false],
  ],
  minorContractPapers: [
    ["a154-cahiers", "Achat usuel"],
    ["a154-adolescent", "Mineur", "a154-representant", "Assistance", false],
    ["a154-recours", "Contestation"],
  ],
  detailParcelTitle: [
    ["a154-cadastre", "Parcelles", "a154-plan", "Limites", false],
    ["a154-titre", "Titre", "a154-notaire", "Origine du droit", false],
  ],
  detailInventionRights: [
    ["a154-oeuvre", "Œuvre originale"],
    ["a154-brevet", "Invention"],
    ["a154-marque", "Signe distinctif"],
  ],
  editionLiabilityChain: [
    ["a154-ballonbris", "Incident"],
    ["a154-vitre", "Préjudice", "a154-devis", "Montant", true],
    ["a154-dommages", "Expertise", "a154-preuvelettre", "Causalité", false],
  ],
  platformResponsibility: [
    ["a154-publication", "Publication"],
    ["a153-portable", "Contenu", "a153-dossiers", "Signalement", true],
    ["a154-examen", "Modération", "a153-lettre", "Motivation", true],
  ],
  deathPenaltyAbolition: [
    ["a154-vote1981", "9 octobre 1981"],
    ["a154-drapeau", "2007", "a154-constitution", "Article 66-1", false],
  ],
  lawfulDefenseEvidence: [
    ["a154-camera", "Chronologie", "a154-recul", "Menace", false],
    ["a154-audience2", "Réponse", "a154-balance", "Proportion", false],
  ],
  limitationTimeline: [
    ["a153-montre", "Début"],
    ["a154-procedure", "Acte", "a154-agenda", "Délais", false],
    ["a154-pieces", "Chronologie", "a154-analyse", "Vérification", false],
  ],
  offenceClassification: [
    ["a154-codex", "Texte pénal"],
    ["a154-livres", "Trois catégories"],
    ["a154-procedure", "Qualification", "a154-justice", "Juridiction", true],
  ],
  editionLegalAccess: [
    ["a154-attente", "Accueil"],
    ["a154-conseil", "Ressources", "a153-dossiers", "Conditions", false],
    ["a154-balance", "Frais", "a153-euros", "Aide", false],
  ],
  custodySafeguards: [
    ["a154-garde", "Notification"],
    ["a154-entretien", "Avocat"],
    ["a154-enregistrement", "Audition", "a154-greffe", "Procès-verbal", false],
  ],
  editionMediationRoom: [
    ["a154-accordmed", "Discussion"],
    ["a154-arbitre", "Décision arbitrale"],
  ],
  editionProofBurden: [
    ["a154-prevenu", "Personne mise en cause"],
    ["a154-procureur", "Accusation", "a154-pieces", "Preuves", true],
    ["a154-president", "Décision"],
  ],
  editionConstitutionMap: [
    ["a154-constitution", "Texte fondateur"],
    ["a154-chambre", "Parlement", "a154-ministere", "Exécutif", false],
    ["a154-assemblee", "Contrôle", "a154-ministere", "Gouvernement", false],
  ],
  constitutionWorkshop: [
    ["a154-chambre", "Législatif", "a154-ministere", "Exécutif", false],
    ["a154-debat", "Contrepoids"],
    ["a154-senat", "Chambre", "a154-assemblee", "Chambre", false],
  ],
  detailNormReview: [
    ["a154-constitution", "Référence"],
    ["a154-traite", "Engagement", "a154-loiancien", "Loi", false],
    ["a154-conseilconstitutionnel", "Contrôle", "a154-constitution", "Texte", false],
  ],
  detailSeparateInstitutions: [
    ["a154-chambre", "Vote"],
    ["a154-ministere", "Application"],
    ["a154-cour", "Jugement"],
  ],
  editionParkZoning: [
    ["a154-coeur", "Cœur protégé"],
    ["a154-village", "Commune", "a154-vallee", "Adhésion", false],
    ["a154-charte", "Parc", "a154-coeur", "Protection", false],
  ],
  editionUncertaintyPrecaution: [
    ["a154-vallee", "Risque"],
    ["a154-analyse", "Mesure", "a154-laboratoire", "Évaluation", false],
    ["a154-barriere", "Restriction", "a154-agenda", "Révision", false],
  ],
  editionInternationalCourt: [
    ["a154-cpi", "Cour pénale internationale"],
    ["a154-prevenu", "Personne", "a154-juges", "Jugement", false],
    ["a154-signature", "Entraide", "a154-cpi", "Coopération", true],
  ],
  aiDisclosureLayers: [
    ["a154-dialogue", "Agent artificiel"],
    ["a154-laptop", "Fichier", "a154-code", "Marquage", false],
    ["a154-presse", "Diffusion", "a154-tvinfo", "Information", false],
  ],
  editionPersonalData: [
    ["a154-passeport", "Identité"],
    ["a154-armoire", "Conservation", "a154-broyeur", "Suppression", true],
    ["a154-demander", "Demande", "a154-serveur", "Responsable", true],
  ],
  editionDeclarationRights: [
    ["a154-groupe", "Dignité"],
    ["a154-declaration", "Droits", "a154-tribune", "Parole", false],
    ["a154-monde", "Universalité"],
  ],
  editionExpressionBounds: [
    ["a154-tribune", "Parole", "a154-journal", "Réception", true],
    ["a154-loiancien", "Texte", "a154-balance", "Limites", false],
    ["a154-contexte", "Contexte", "a154-debat", "Discussion", false],
  ],
  editionIndependentCourt: [
    ["a154-magistrat", "Indépendance"],
    ["a154-transfert", "Déport"],
    ["a154-debat", "Contradictoire", "a154-salle", "Audience", false],
  ],
  detailCourtroomRoles: [
    ["a154-procureur", "Parquet"],
    ["a154-juge", "Siège"],
    ["a154-defense", "Défense"],
    ["a154-greffe", "Greffe"],
  ],
  jurySeats: [
    ["a154-tirage", "Tirage"],
    ["a154-juge", "3 magistrats", "a154-banc", "6 jurés", false],
    ["a154-deliberation", "Délibération"],
  ],
  youthJusticeTwoTimes: [
    ["a154-jeune", "Audience"],
    ["a154-suivi", "Accompagnement"],
    ["a154-audience", "Bilan", "a154-juge", "Décision", false],
  ],
  editionCourtLevels: [
    ["a154-premiere", "Première instance"],
    ["a154-appel", "Appel", "a153-dossiers", "Réexamen", false],
    ["a154-cassation", "Contrôle du droit"],
  ],
  editionTwoJurisdictions: [
    ["a154-prive", "Litige privé"],
    ["a154-mairie", "Acte public"],
    ["a154-analyse", "Compétence"],
  ],
  editionLoanSchedule: [
    ["a154-capital", "Somme prêtée"],
    ["a154-versements", "Échéances", "a154-capital", "Principal", false],
    ["a154-offres", "TAEG"],
  ],
  editionGoodsConformity: [
    ["a154-produit", "Bien annoncé"],
    ["a154-panne", "Défaut"],
    ["a154-reparation", "Réparation", "a154-produit", "Remplacement", false],
  ],
  editionOrderReturn: [
    ["a154-reception", "Livraison"],
    ["a154-retractation", "Notification"],
    ["a154-retour", "Renvoi"],
  ],
  editionAdvertisingClaims: [
    ["a154-pub", "Allégation"],
    ["a154-preuve", "Justificatifs"],
    ["a154-choix", "Décision"],
  ],
  editionVacationTimeline: [
    ["a154-conges2", "Deux semaines"],
    ["a154-conges3", "Trois semaines"],
    ["a154-conges4", "Quatre semaines"],
    ["a154-conges5", "Cinq semaines"],
  ],
  editionEmploymentExchange: [
    ["a154-travail", "Prestation"],
    ["a154-loyer", "Salaire", "a154-travail", "Activité", false],
    ["a154-consigne", "Directives"],
  ],
  editionStrikeDialogue: [
    ["a154-greve", "Arrêt collectif"],
    ["a153-lettre", "Demandes"],
    ["a154-accord", "Négociation"],
  ],
  detailPayslipFlow: [
    ["a154-brut", "Salaire brut"],
    ["a154-cotisations", "Prélèvements"],
    ["a154-net", "Net avant impôt"],
    ["a154-virement", "Net versé"],
  ],
  editionRemoteWork: [
    ["a154-domicile", "Travail à domicile"],
    ["a154-equipe", "Coordination"],
    ["a154-ferme", "Déconnexion", "a154-agenda", "Horaires", false],
  ],
};
const ink = "#095e79",
  copper = "#a94619";
function mechanism(id: string, frame: number) {
  switch (id) {
    case "editionSharedRisk":
      return frame === 0 ? (
        <>
          {[0, 1, 2].map((n) => (
            <g key={n}>{flow(`M133 ${45 + n * 38}L211 85`, ink)}</g>
          ))}
        </>
      ) : null;
    case "minorContractPapers":
      return frame === 1 ? trace("M26 156Q180 178 332 156") : null;
    case "detailParcelTitle":
      return frame === 0 ? trace("M34 134L51 44L119 29L143 111Z", copper) : null;
    case "limitationTimeline":
      return (
        <>
          {trace("M29 163H332", ink, 2)}
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={29 + i * 151}
              cy={163}
              r={i === frame ? 5 : 3}
              fill={i === frame ? copper : ink}
              className={i === frame ? motion.pulse : undefined}
            />
          ))}
        </>
      );
    case "custodySafeguards":
      return frame === 2 ? transfer(157, 84, 201, 84) : null;
    case "editionMediationRoom":
      return !frame ? (
        <>
          {transfer(84, 39, 154, 39)}
          {transfer(276, 39, 207, 39)}
        </>
      ) : null;
    case "editionConstitutionMap":
    case "constitutionWorkshop":
      return frame === 2 ? (
        <>
          {transfer(151, 57, 212, 57)}
          {transfer(212, 113, 151, 113, copper)}
        </>
      ) : null;
    case "detailNormReview":
      return frame === 2 ? transfer(210, 81, 151, 81) : null;
    case "detailSeparateInstitutions":
      return frame === 0 ? trace("M116 154H236") : null;
    case "editionParkZoning":
      return frame === 1 ? flow("M107 13Q183 4 249 23") : null;
    case "editionUncertaintyPrecaution":
      return frame === 1 ? transfer(157, 86, 199, 86) : null;
    case "editionPersonalData":
      return frame === 1 ? flow("M104 27Q176 1 257 30", copper) : null;
    case "editionDeclarationRights":
      return frame === 2 ? flow("M94 41Q172 -7 270 42") : null;
    case "detailCourtroomRoles":
      return (
        <g>
          {[0, 1, 2, 3].map((n) => (
            <rect
              key={n}
              x={114 + n * 35}
              y={158}
              width={30}
              height={4.5}
              rx={2}
              fill={n === frame ? copper : "#b7cbd4"}
            />
          ))}
        </g>
      );
    case "jurySeats":
      return frame === 1 ? (
        <>
          {[3, 6].map((n, i) => (
            <g key={n} transform={`translate(${i ? 213 : 52} 162)`}>
              {Array.from({ length: n }, (_, j) => (
                <circle
                  cx={11 * j}
                  key={j}
                  cy={0}
                  r={4.4}
                  fill={i ? ink : copper}
                  className={motion.pulse}
                  style={{ animationDelay: j * 0.14 + "s" }}
                />
              ))}
            </g>
          ))}
        </>
      ) : null;
    case "youthJusticeTwoTimes":
      return frame === 1 ? trace("M75 162H284", ink, 2.4) : null;
    case "editionCourtLevels":
      return frame === 1 ? transfer(201, 86, 159, 86) : null;
    case "editionTwoJurisdictions":
      return frame === 2 ? (
        <>
          {trace("M178 20Q147 12 86 37")}
          {trace("M179 20Q221 11 292 37", copper)}
        </>
      ) : null;
    case "editionLoanSchedule":
      if (frame === 0) return null;
      return frame === 1 ? (
        <>
          {transfer(206, 65, 161, 65)}
          {transfer(206, 102, 161, 102, copper)}
        </>
      ) : (
        trace("M86 161H285")
      );
    case "editionOrderReturn":
      return frame === 0
        ? transfer(65, 155, 297, 155)
        : frame === 2
          ? transfer(296, 155, 66, 155, copper)
          : null;
    case "editionAdvertisingClaims":
      return frame === 1 ? trace("M104 161H265") : null;
    case "editionVacationTimeline":
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={82 + i * 40}
              y={153}
              width={36}
              height={9}
              rx={2.5}
              className={frame + 1 === i ? motion.pulse : undefined}
              fill={i <= frame + 1 ? ink : "#dcE5eb"}
            />
          ))}
          {line(61, 188, ["1936", "1956", "1969", "1982"][frame]!)}
        </>
      );
    case "editionEmploymentExchange":
      return frame === 1 ? transfer(151, 85, 204, 85) : null;
    case "editionStrikeDialogue":
      return frame === 2 ? (
        <>
          {transfer(35, 26, 141, 26)}
          {transfer(319, 26, 219, 26, copper)}
        </>
      ) : null;
    case "detailPayslipFlow":
      return frame === 1
        ? transfer(83, 46, 83, 115, copper)
        : frame === 3
          ? flow("M52 150H296")
          : null;
    default:
      return null;
  }
}
export function civilPlate(spec: LessonDiagramSpec, frame: number) {
  if (!Object.hasOwn(panels, spec.id)) return null;
  const v = panels[spec.id]?.[frame];
  if (!v) return null;
  const [subject, caption, other, subtitle, send] = v;
  const dy = ((spec.canvasHeight ?? 210) - 210) / 2;
  const passes = send && other;
  return (
    <g transform={`translate(0 ${dy})`} key={spec.id + frame}>
      {specimen(subject, other ? 6 : 20, 6, other ? 148 : 320, 148)}
      {other && specimen(other, 206, 6, 148, 148)}
      {passes && (
        <>
          {transfer(159, 80, 201, 80)}
          <g className={motion.paperTrail}>{specimen("a153-lettre", 166, 106, 28, 21)}</g>
        </>
      )}
      {mechanism(spec.id, frame)}
      {line(other ? 81 : 180, 188, caption)}
      {subtitle && line(279, 188, subtitle)}
    </g>
  );
}
