import { projectsAPI } from "../api/project/api";
import { ProjectCard } from "../components/project/ProjectCard";
import "./ProjectsPage.css";

export function ProjectsPage() {
  const projects = projectsAPI.getAll();

  const projectCards = projects.map((project) => (
    <ProjectCard key={project.id} project={project} />
  ));

  return (
    <>
      <h1 className="projects__title">Crafting Showcase</h1>
      <div className="projects__list">{projectCards}</div>
    </>
  );
}
