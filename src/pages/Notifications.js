import React, { useEffect, useState } from "react";
import "./Notifications.css";

const Notifications = () => {
  const [espIP, setEspIP] = useState(localStorage.getItem("esp32_ip") || "");
  const [inputIP, setInputIP] = useState(espIP);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    Notification.requestPermission().then((permission) => {
      console.log("Notification permission:", permission);
    });
  }, []);

  useEffect(() => {
    if (!espIP) return;

    const checkImpact = () => {
      console.log('--- Checking impact ---');
      const storedRaw = localStorage.getItem("items");
      console.log('Raw localStorage items:', storedRaw);

      if (!storedRaw) {
        console.error('No items found in localStorage');
        return;
      }

      let stored;
      try {
        stored = JSON.parse(storedRaw);
      } catch (err) {
        console.error("Error parsing items from localStorage:", err);
        return;
      }

      if (!Array.isArray(stored)) {
        console.error('Items is not an array:', typeof stored);
        return;
      }

      if (stored.length && Notification.permission === "granted") {
        console.log('Creating notification with items:', stored);
        new Notification("Reminder", {
          body: `Don't forget: ${stored.join(", ")}`,
        });
      } else if (!stored.length) {
        console.warn('No items stored for notification');
      } else if (Notification.permission !== "granted") {
        console.warn('Notification permission not granted');
      }
    };

    const interval = setInterval(() => {
      fetch(`http://${espIP}/impact`)
        .then((res) => res.json())
        .then((data) => {
          setConnected(true);
          console.log('ESP32 Response:', data);

          if (data.impact === true) {
            console.log('Impact detected, checking items...');
            checkImpact();
          } else {
            console.log('No impact detected');
          }
        })
        .catch((err) => {
          setConnected(false);
          console.error("ESP32 not reachable:", err);
        });
    }, 5000);

    return () => clearInterval(interval);
  }, [espIP]);

  const handleSaveIP = () => {
    localStorage.setItem("esp32_ip", inputIP);
    setEspIP(inputIP);
  };

  const handleTestNotification = () => {
    console.log("Manually testing notification...");
    const stored = JSON.parse(localStorage.getItem("items") || "[]");
    if (stored.length && Notification.permission === "granted") {
      new Notification("Test Reminder", {
        body: `Test items: ${stored.join(", ")}`,
      });
    } else {
      console.warn("Cannot show test notification");
    }
  };

  return (
    <div className="notifications-container">
      <div className="card">
        <h2>🔔 Impact Detection Active</h2>
        <p>This page will notify you when the mat is stepped on.</p>

        <div className="ip-input-group">
          <input
            type="text"
            value={inputIP}
            onChange={(e) => setInputIP(e.target.value)}
            placeholder="Enter ESP32 IP"
          />
          <button onClick={handleSaveIP}>Save</button>
        </div>

        {espIP && (
          <p className={`status ${connected ? "connected" : "disconnected"}`}>
            ESP32 is {connected ? "Connected ✅" : "Not Connected ❌"}
          </p>
        )}

        <button onClick={handleTestNotification} style={{ marginTop: "1rem" }}>
          🧪 Test Notification
        </button>
      </div>
    </div>
  );
};

export default Notifications;
