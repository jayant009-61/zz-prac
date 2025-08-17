// Booking.jsx
import React from "react";

function Booking({ name, setName, error, handleBooking }) {
  return (
    <div className="page-container">
      <h2>Booking Page</h2>
      <input
        type="text"
        placeholder="Enter booking name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleBooking}>Book Now</button>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default Booking;
