// src/components/Nav.jsx
import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="navbar">
      <Link to="/">Sign In</Link>
      <Link to="/logs">Logs</Link>
    </nav>
  );
};

export default Nav;
