import React, { useState } from 'react';
import './navbar.css';
import logo from '../../assets/logo 1.svg';
import nav_underline from '../../assets/nav_underline.svg';

const Navbar = () => {
  const [menu, setMenu] = useState("home");

  return (
    <div className='navbar'>
      <img src={logo} alt="Logo" />
      <ul className="nav-menu">
        <li onClick={() => setMenu("home")}>
          <a href="#home"><p>Home</p></a>
          {/* {menu === "home" && <img src={nav_underline} alt='underline' />} */}
        </li>
        <li onClick={() => setMenu("about")}>
          <a href="#about"><p>About me</p></a>
          {/* {menu === "about" && <img src={nav_underline} alt='underline' />} */}
        </li>
        <li onClick={() => setMenu("services")}>
          <a href="#services"><p>Services</p></a>
          {/* {menu === "services" && <img src={nav_underline} alt='underline' />} */}
        </li>
        <li onClick={() => setMenu("contact")}>
          <a href="#contact"><p>Contact</p></a>
          {/* {menu === "contact" && <img src={nav_underline} alt='underline' />} */}
        </li>
      </ul>
      <div className="nav-connect">Connect with me</div>
    </div>
  );
};

export default Navbar;
