// src/components/SignIn.jsx
import React, { useState } from "react";

const SignIn = ({ setUserData }) => {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUserData(form);
    alert("Data submitted!");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Sign In</h2>
      <input
        type="text"
        name="name"
        placeholder="Enter name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Enter email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default SignIn;
