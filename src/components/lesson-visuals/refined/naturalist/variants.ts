import { glideScene } from "./aerodynamics";
import { dilutionJet } from "../transport/aircraft";
import { liftScene } from "../transport/airflow";
import type { Plate } from "../../detail100/plate";

const bySlug: Readonly<Record<string, Plate>> = {
  "comment-un-avion-de-ligne-peut-il-planer-quand-ses-moteurs-s-arretent": glideScene(true),
  "decrochage-aerodynamique": liftScene("decrochage"),
  "taux-de-dilution-turboreacteurs": dilutionJet,
};

export function naturalistVariant(path?: string) {
  const slug = path?.split("/").at(-1);
  return slug && Object.hasOwn(bySlug, slug) ? bySlug[slug] : undefined;
}
