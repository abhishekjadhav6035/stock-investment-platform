import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
const menues = [
  "Dashboard",
  "Orders",
  "Holdings",
  "Positions",
  "Funds",
  "Apps",
]


const Menu = () => {

  //const [selectedMenu, setSelectedMenu] = useState(0);
  const location = useLocation();
  const [isProfioleDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) => {
    
    console.log("Clicked:", index);
    // setSelectMenu(index);
  }
  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfioleDropdownOpen);
    console.log("Profile clicked");
  };
  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />

      <div className="menus">
        <ul>
          {menues.map((menu, index) => {
            const path = index === 0 ? "/" : "/" + menu.toLowerCase();
            return(
            <li key={index}>
              <Link style={{ textDecoration: "none" }} to={path} onClick={() => handleMenuClick(index)}>
                <p className={ location.pathname === path ? activeMenuClass : menuClass}>
                  {menu}
                </p>
              </Link>
            </li>)
})}
        </ul>

        <hr />

        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;