
import React, { useState } from "react";

function Login({ onLogin, onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !email.includes("@") || !password.trim()) {
      setError("Please enter a valid email and password.");
      return;
    }

    setError("");
    onLogin(email);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>☑ Habit Tracker</h1>
        <p>Sign in to continue your healthy journey</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account?
          <span onClick={onRegister}> Register</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
