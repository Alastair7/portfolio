import { Link } from "@tanstack/react-router";
import "./Menu.css";

export const Menu = () => {
  return (
    <div className="menu__wrapper">
      <menu>
        <Link className="menu__item" to="/">
          Home
        </Link>
        <Link className="menu__item" to="/projects">
          Projects
        </Link>
      </menu>
    </div>
  );
};
