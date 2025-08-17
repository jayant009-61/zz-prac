// YourBooking.jsx
import React, { useState } from "react";

function YourBooking({ name }) {
  const [bookingName] = useState(name);

  return (
    <div className="page-container">
      <h2>Your Booking</h2>
      {bookingName ? (
        <p>Booking Name: {bookingName}</p>
      ) : (
        <p>No booking found.</p>
      )}
    </div>
  );
}

export default YourBooking;
