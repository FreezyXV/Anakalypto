import atlas154 from "../../docs/qa/atlas-154/rendus.json";
import atlas151 from "../../docs/qa/atlas-151/rendus.json";
import atlas152 from "../../docs/qa/atlas-152/rendus.json";
import atlas153 from "../../docs/qa/atlas-153/rendus.json";
import atlas150 from "../../docs/qa/atlas-150/rendus.json";
import atlas149 from "../../docs/qa/atlas-149/rendus.json";
import atlasReference from "../../docs/qa/atlas-reference/rendus.json";
import atlas50 from "../../docs/qa/atlas-50/rendus.json";
import atlas from "../../docs/qa/atlas/rendus.json";
import nextA2Diagrams from "../../docs/qa/a2-lecons-51-100/rendus.json";
import a2Diagrams from "../../docs/qa/a2-premieres-50/rendus.json";
import a2Workshop from "../../docs/qa/a2-premieres-50/atelier-rendus.json";
import nextModernPlates from "../../docs/qa/planches-modernes-200/rendus.json";
import modernPlates from "../../docs/qa/planches-modernes-100/rendus.json";
import finalDiagrams from "../../docs/qa/refonte-finale/rendus.json";
import finalWorkshops from "../../docs/qa/refonte-finale/ateliers-rendus.json";
import nextHundred from "../../docs/qa/refonte-cent-suivantes/rendus.json";
import hundred from "../../docs/qa/refonte-cent/rendus.json";
import editorial from "../../docs/qa/refonte-121/rendus.json";
import mecanique from "../../docs/qa/refonte-mecanique-auto/rendus.json";
import flottaison from "../../docs/qa/refonte-aviation/flottaison-rendus.json";
import aviation from "../../docs/qa/refonte-aviation/rendus.json";
import transport from "../../docs/qa/refonte-catalogue-suite/rendus.json";
import moteurs from "../../docs/qa/refonte-ateliers-moteurs/rendus.json";
import review from "../../docs/qa/revue-integrale-2026-11-20/reviewed-render-hashes.json";

export const reviewedDiagramHashes: Readonly<Record<string, string[]>> = {
  ...review.diagrams,
  ...transport,
  ...aviation,
  ...mecanique,
  ...editorial,
  ...hundred,
  ...nextHundred,
  ...finalDiagrams,
  ...modernPlates,
  ...nextModernPlates,
  ...a2Diagrams,
  ...nextA2Diagrams,
  ...atlas.diagrams,
  ...atlas50.diagrams,
  ...atlasReference.diagrams,
  ...atlas149.diagrams,
  ...atlas150.diagrams,
  ...atlas151.diagrams,
  ...atlas152.diagrams,
  ...atlas153.diagrams,
  ...atlas154.diagrams,
};
export const reviewedWorkshopHashes = {
  ...review.workshops,
  ...moteurs,
  ...flottaison,
  ...finalWorkshops,
  ...a2Workshop,
  ...atlas.workshops,
  ...atlas50.workshops,
  ...atlas149.workshops,
  ...atlas151.workshops,
  ...atlas152.workshops,
  ...atlas153.workshops,
};

export function hasReviewedDiagram(id: string) {
  return Object.hasOwn(reviewedDiagramHashes, id);
}

export function hasRefinedDiagram(id: string) {
  return (
    Object.hasOwn(transport, id) ||
    Object.hasOwn(aviation, id) ||
    Object.hasOwn(mecanique, id) ||
    Object.hasOwn(editorial, id) ||
    Object.hasOwn(hundred, id) ||
    Object.hasOwn(nextHundred, id) ||
    Object.hasOwn(finalDiagrams, id) ||
    Object.hasOwn(modernPlates, id) ||
    Object.hasOwn(nextModernPlates, id) ||
    Object.hasOwn(a2Diagrams, id) ||
    Object.hasOwn(nextA2Diagrams, id) ||
    Object.hasOwn(atlas151.diagrams, id) ||
    Object.hasOwn(atlas152.diagrams, id) ||
    Object.hasOwn(atlas153.diagrams, id) ||
    Object.hasOwn(atlas154.diagrams, id)
  );
}
