import {
  boundary,
  sonicboom,
  glideScene,
  transonic,
  turbulence,
  attitude,
  sixpack,
} from "../atlas/Flight";

export { glideScene };
const glider = glideScene();
export const aerodynamicPlates = {
  boundary,
  sonicboom,
  glide: glider,
  transonic,
  turbulence,
  sixpack,
  attitude,
};
