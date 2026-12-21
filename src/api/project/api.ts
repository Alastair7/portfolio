import type { Project } from "./models";
import projects from "./projects.json";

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
      (p: Project) => p.id === id,
    );

    if (!targetProject) {
      throw new Error(`Project with id ${id} not found`)
    }

    return targetProject;
  },
};
