import React, { useState } from "react";

export default function Login({ setUser }) {
  const [name, setName] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (name.trim()) {
      setUser(name.trim());
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Welcome to Firebase Chat 💬</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{ padding: "10px", fontSize: "16px", marginRight: "10px" }}
        />
        <button type="submit" style={{ padding: "10px 20px", fontSize: "16px" }}>
          Join Chat
        </button>
      </form>
    </div>
  );
}
