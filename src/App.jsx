// App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Nav from "./Nav";
import Booking from "./Booking";
import YourBooking from "./YourBooking";
import "./index.css";

function App() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  // Navigation needs to be inside a component
  function BookingWrapper() {
    const navigate = useNavigate();

    const handleBooking = () => {
      if (name.length === 0) {
        setError("You have not filled");
      } else {
        setError("");
        navigate("/yourbooking");
      }
    };

    return (
      <Booking
        name={name} 
        setName={setName}
        error={error}
        handleBooking={handleBooking} 
      />
    );
  }

  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/booking" element={<BookingWrapper />} />
        <Route path="/yourbooking" element={<YourBooking name={name} />} />
      </Routes>
    </Router>
  );
}

export default App;
