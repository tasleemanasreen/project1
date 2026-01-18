import React from "react";

const Navbar = ({ setPage }) => {
  return (
    <nav className="navbar">
      <h2 className="logo">Portfolio</h2>
      <ul className="nav-links">
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("about")}>About</li>
        <li onClick={() => setPage("skills")}>Skills</li>
        <li onClick={() => setPage("projects")}>Projects</li>
        <li onClick={() => setPage("contact")}>Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;