import type { IconKey } from "../../utils/icons";

export interface Project {
  id: number;
  title: string;
  url: string;
  description: string;
  stack: IconKey[];
  imageSource: string;
  createdAt: string;
}
