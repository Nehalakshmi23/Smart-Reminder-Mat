import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPlus,
  FaClipboardList,
  FaBell,
  FaUser,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import "./Home.css";

const Home = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [espIP] = useState(localStorage.getItem("esp32_ip") || "");
  const [connected, setConnected] = useState(false);

  // Set theme on load
  useEffect(() => {
    const savedTheme = localStorage.getItem("smartmat-theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.body.classList.add("dark-mode");
    }
  }, []);

  // Watch for theme changes
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("smartmat-theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("smartmat-theme", "light");
    }
  }, [darkMode]);

  // Request notification permission
  useEffect(() => {
    Notification.requestPermission().then((permission) => {
      console.log("Notification permission:", permission);
    });
  }, []);

  // Impact Detection
  useEffect(() => {
    if (!espIP) return;

    const checkImpact = () => {
      const storedRaw = localStorage.getItem("items");
      if (!storedRaw) return;

      let stored;
      try {
        stored = JSON.parse(storedRaw);
      } catch (err) {
        console.error("Invalid items in localStorage", err);
        return;
      }

      if (stored.length && Notification.permission === "granted") {
        new Notification("SmartMat Alert", {
          body: `Don't forget: ${stored.join(", ")}`,
        });
      }
    };

    const interval = setInterval(() => {
      fetch(`http://${espIP}/impact`)
        .then((res) => res.json())
        .then((data) => {
          setConnected(true);
          if (data.impact === true) {
            checkImpact();
          }
        })
        .catch((err) => {
          setConnected(false);
          console.error("ESP32 not reachable from Home:", err);
        });
    }, 5000);

    return () => clearInterval(interval);
  }, [espIP]);

  return (
    <div className="home">
      {/* Navbar */}
      <header className="navbar">
        <h1>SmartMat</h1>
        <div className="navbar-right">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h2>Never Forget Again</h2>
          <p>
            SmartMat reminds you of your essential items when you step on it —
            simple, seamless, and smart.
          </p>
          {espIP && (
            <p className={`status ${connected ? "connected" : "disconnected"}`}>
              ESP32 is {connected ? "Connected ✅" : "Not Connected ❌"}
            </p>
          )}
        </div>
        <div className="hero-img">
          <img
            src="https://source.unsplash.com/featured/?smart,home"
            alt="SmartMat Concept"
          />
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <h3>Features</h3>
        <div className="feature-cards">
          <Link to="/add" className="card">
            <FaPlus size={24} />
            <h4>Add Items</h4>
            <p>Easily add the items you want to be reminded about.</p>
          </Link>
          <Link to="/list" className="card">
            <FaClipboardList size={24} />
            <h4>Item List</h4>
            <p>View, update, or delete your reminder items.</p>
          </Link>
          <Link to="/notifications" className="card">
            <FaBell size={24} />
            <h4>ESP32</h4>
            <p>Get alerts when pressure is detected on the mat.</p>
          </Link>
          <Link to="/profile" className="card">
            <FaUser size={24} />
            <h4>Profile</h4>
            <p>View your profile and privacy settings.</p>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} SmartMat. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
