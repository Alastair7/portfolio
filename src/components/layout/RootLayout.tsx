import { Outlet } from "@tanstack/react-router"
import "./RootLayout.css"
import hamburgerIcon from "../../assets/icons/hamburger.svg"

const RootLayout = () => {
  return (
    <div>
      <header className="header">
        <h1 className="header__title">Alexandru Ban</h1>
        <img className="header__menu-icon" src={hamburgerIcon} />
      </header>


      <Outlet />
    </div >
  )
}

export default RootLayout
