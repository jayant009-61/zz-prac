// src/components/Logs.jsx
import React from "react";

const Logs = ({ userData }) => {
  return (
    <div className="logs">
      <h2>User Logs</h2>
      <p><strong>Name:</strong> {userData.name}</p>
      <p><strong>Email:</strong> {userData.email}</p>
    </div>
  );
};

export default Logs;
