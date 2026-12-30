import type { Media } from "../../models/media";
import mediaData from "./medias.json";

const medias = mediaData as Media[];

export const contactAPI = {
  getAll: (): Media[] => {
    return medias;
  },
};
