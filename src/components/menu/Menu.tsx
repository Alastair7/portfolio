import { Link } from "@tanstack/react-router";
import "./Menu.css";

type MenuProps = {
  onClose: () => void;
};

export const Menu = ({ onClose }: MenuProps) => {
  return (
    <div className="menu__wrapper">
      <menu>
        <Link className="menu__item" to="/" onClick={onClose}>
          Home
        </Link>
        <Link className="menu__item" to="/projects" onClick={onClose}>
          Projects
        </Link>
        <Link className="menu__item" to="/contact" onClick={onClose}>
          Contact
        </Link>
      </menu>
    </div>
  );
};
