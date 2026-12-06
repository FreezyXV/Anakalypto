import { sciencePlates } from "../catalogue/sciences";
import { societyPlates } from "../catalogue/society";
import { healthPlates } from "../catalogue/health";
import { nutritionPlates } from "../catalogue/nutrition";
import { foodMechanisms } from "../naturalist/foodMechanisms";
import type { Study } from "./art";
import { autoElectric } from "./autoElectric";
import { autoRoad } from "./autoRoad";
import { autoThermal } from "./autoThermal";

import { energyPlants } from "./energyPlants";
import { energyUses } from "./energyUses";

import { industryMaterial } from "./industryMaterial";
import { industryLogistics } from "./industryLogistics";

import { structures } from "./structures";

import { habitats } from "./habitats";
import { waterAndClay } from "./waterAndClay";

import { computing } from "./computing";
import { astronomyStudies } from "./astronomy";

import { performingArts } from "./performingArts";
import { craftArts } from "./craftArts";

import { geography } from "./geography";
import { physicsStudies } from "./physicsStudies";
import { earthLab } from "./earthLab";

import { vehicleWork } from "./vehicleWork";
import { vehicleUse } from "./vehicleUse";

import { mediaWorkshop } from "./mediaWorkshop";
import { mediaSystems } from "./mediaSystems";

import { environmentStudies } from "./environmentStudies";
import { sportMotion } from "./sportMotion";
import { sportBody } from "./sportBody";
import { patrimony } from "./patrimony";

import { foodOrigins } from "./foodOrigins";
import { nutritionStudies } from "./nutritionStudies";
import { foodPreservation } from "./foodPreservation";
import { foodComposition } from "./foodComposition";

import { bodySections } from "./bodySections";
import { mindAndNerves } from "./mindAndNerves";
import { bodyDefense } from "./bodyDefense";

import { landAndCrops } from "./landAndCrops";
import { labEvidence } from "./labEvidence";

import { energyIllustrations } from "./energyIllustrations";
import { technologyFinal } from "./technologyFinal";

import { economyHistory } from "./economyHistory";
import { learningAndSociety } from "./learningAndSociety";
import { civilLife } from "./civilLife";
import { courtAndPublicLife } from "./courtAndPublicLife";
import { nextModernStudyIds } from "./modernStudyIds";

const studies: Readonly<Record<string, Study>> = {
  ...autoElectric,
  ...autoRoad,
  ...autoThermal,
  ...energyPlants,
  ...energyUses,
  ...industryMaterial,
  ...industryLogistics,
  ...structures,
  ...habitats,
  ...waterAndClay,
  ...computing,
  ...astronomyStudies,
  ...performingArts,
  ...craftArts,
  ...geography,
  ...physicsStudies,
  ...earthLab,
  ...vehicleWork,
  ...vehicleUse,
  ...mediaWorkshop,
  ...mediaSystems,
  ...environmentStudies,
  ...sportMotion,
  ...sportBody,
  ...patrimony,
  ...foodOrigins,
  ...foodMechanisms,
  ...nutritionStudies,
  ...foodPreservation,
  ...foodComposition,
  ...bodySections,
  ...mindAndNerves,
  ...bodyDefense,
  ...landAndCrops,
  ...labEvidence,
  ...energyIllustrations,
  ...technologyFinal,
  ...economyHistory,
  ...learningAndSociety,
  ...civilLife,
  ...courtAndPublicLife,
  ...nutritionPlates,
  ...healthPlates,
  ...societyPlates,
  ...sciencePlates,
};

const modernStudies: Readonly<Record<string, Study>> = {
  ...nutritionPlates,
  ...healthPlates,
  ...societyPlates,
  ...sciencePlates,
  localChains: foodOrigins.localChains,
  soilTexture: landAndCrops.soilTexture,
  radarecho: technologyFinal.radarecho,
  detailJobsiteRobot: technologyFinal.detailJobsiteRobot,
};

export const editorialStudies: Readonly<Record<string, Study>> = {
  ...studies,
  ...Object.fromEntries(
    [
      ...Object.entries(modernStudies),
      ...nextModernStudyIds.map((id) => [id, studies[id]!] as const),
    ]
      .filter(([, study]) => !study.whiteBackground)
      .map(([id, study]) => [id, { ...study, modern: true }]),
  ),
};
