import "./ProjectCard.css";
import PythonIcon from "../../assets/icons/python.svg?react";

export const ProjectCard = () => {
  return (
    <div className="project">
      <div className="hero__image">
        <h1 className="hero__text">Project Title</h1>
      </div>
      <p className="project__description">
        Short description about the project. This should be formatted properly.
        More Lorem Ipsum text but I think this is enough.
      </p>

      <div className="stack">
        <div className="stack__item">
          <PythonIcon desc="Python programming language icon" />
        </div>
      </div>
    </div>
  );
};
