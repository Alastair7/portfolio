import { Outlet } from "@tanstack/react-router";
import "./RootLayout.css";
import { useState } from "react";
import hamburgerIcon from "../../assets/icons/hamburger.svg";
import { Menu } from "../menu/Menu";

const RootLayout = () => {
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  return (
    <div className="root-layout">
      <header className="header">
        <h1 className="header__title">Alexandru Ban</h1>
        <div className="header__menu-dropdown">
          <button
            type="button"
            className="header__dropdown-button"
            onClick={() => setIsMenuVisible(!isMenuVisible)}
            onKeyUp={() => setIsMenuVisible(!isMenuVisible)}
          >
            <img
              alt="hamburger icon"
              className="header__menu-icon"
              src={hamburgerIcon}
            />
          </button>
          {isMenuVisible && (
            <Menu onClose={() => setIsMenuVisible(!isMenuVisible)} />
          )}
        </div>
      </header>

      <Outlet />
    </div>
  );
};

export default RootLayout;
