import "./ProjectCard.css";
import type { Project } from "../../api/project/models";
import { getIconByKey } from "../../utils/icons";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const stack = project.stack.map((s) => {
    const Icon = getIconByKey(s);

    return (
      <div className="stack__item" key={s}>
        <Icon />
      </div>
    );
  });

  return (
    <div className="project">
      <div className="hero__image">
        <h1 className="hero__text">
          <a href={project.url} className="project__url">
            {project.title}
          </a>
        </h1>
      </div>

      <p className="project__description">{project.description}</p>

      <div className="stack">{stack}</div>
    </div>
  );
};
