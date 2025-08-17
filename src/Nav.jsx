// Nav.jsx
import React from "react";
import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav>
      <Link to="/booking">Booking</Link>
      <Link to="/yourbooking">Your Booking</Link>
    </nav>
  );
}

export default Nav;
