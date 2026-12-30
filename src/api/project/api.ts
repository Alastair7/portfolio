import type { Project } from "../../models/project";
import projectsData from "./projects.json";

const projects = projectsData as Project[];

const PROJECT_ENDPOINTS = {
  getAll: () => "projects/",
  getById: (id: number) => `projects/${id}`,
};

export const projectsAPI = {
  getAll: (): Project[] => {
    return projects;
  },

  getById: (id: number): Project => {
    const targetProject: Project | undefined = projects.find(
      (p) => p.id === id,
    );

    if (!targetProject) {
      throw new Error(`Project with id ${id} not found`);
    }

    return targetProject;
  },
};
