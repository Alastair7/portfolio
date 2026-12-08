import { Outlet } from "@tanstack/react-router"
import "./RootLayout.css"
import hamburgerIcon from "../../assets/icons/hamburger.svg"
import { useState } from "react"
import { Menu } from "../menu/Menu"

const RootLayout = () => {
  const [isMenuVisible, setIsMenuVisible] = useState(false)

  return (
    <div>
      <header className="header">
        <h1 className="header__title">Alexandru Ban</h1>
        <div className="header__menu-dropdown">
          <button className="header__dropdown-button">
            <img className="header__menu-icon" src={hamburgerIcon} onClick={() => setIsMenuVisible(!isMenuVisible)} />
          </button>
          {isMenuVisible && <Menu />}
        </div>
      </header>


      <Outlet />
    </div >
  )
}

export default RootLayout
