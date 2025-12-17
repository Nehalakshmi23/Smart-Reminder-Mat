// src/pages/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pages/Login.css"; // Adjust path as needed

const Login = ({ setIsAuthenticated }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
  
    if (email === "user@example.com" && password === "123456") {
      const userData = {
        name: "Smart Mat User", // You can change this or make it dynamic later
        email: email
      };
  
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("isLoggedIn", "true");
      setIsAuthenticated(true);
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };
  

  return (
    <div className="login-container">
      <div className="login-form-section">
        <form onSubmit={handleLogin} className="login-form">
          <h2 className="login-title">LOGIN</h2>
          <p className="login-subtitle">Stop forgetting your things!</p>

          <input
            type="email"
            placeholder="Username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="login-input"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />

          <button type="submit" className="login-button">
            Login Now
          </button>

          <div className="login-divider">Login with Others</div>

          <button type="button" className="social-button">
            <img
              src="https://img.icons8.com/color/16/000000/google-logo.png"
              alt="google"
            />
            Login with <b>&nbsp;Google</b>
          </button>

          <button type="button" className="social-button">
            <img
              src="https://img.icons8.com/color/16/000000/facebook-new.png"
              alt="facebook"
            />
            Login with <b>&nbsp;Facebook</b>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
