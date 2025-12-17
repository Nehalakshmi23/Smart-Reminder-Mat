import React, { useRef, useState } from "react";
import "./AddItems.css";
import { ref, set, get } from "firebase/database";
import { db } from "../firebaseConfig";

const AddItems = () => {
  const [item, setItem] = useState("");
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const inputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!item.trim()) return;

    const itemsRef = ref(db, "items");

    try {
      // 1. Fetch existing items
      const snapshot = await get(itemsRef);
      const stored = snapshot.exists() ? snapshot.val() : [];

      // 2. Append new item
      const updated = [...stored, item.trim()];
      await set(itemsRef, updated);

      // 3. Send to ESP32
      const esp32IP = localStorage.getItem("esp32_ip");
      if (esp32IP) {
        await fetch(`http://${esp32IP}/updateItems`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updated),
        });
      }

      // 4. Success feedback
      setItem("");
      setStatus("✅ Item added & sent to SmartMat!");
      setStatusType("success");
      inputRef.current.focus();

      setTimeout(() => {
        setStatus("");
        setStatusType("");
      }, 3000);
    } catch (error) {
      console.error("Error:", error);
      setStatus("❌ Failed to add/send item.");
      setStatusType("error");

      setTimeout(() => {
        
        setStatus("");
        setStatusType("");
      }, 3000);
    }
  };

  return (
    <div className="add-items-container">
      <div className="add-items-card">
        <h2 className="add-items-title">➕ Add Item to SmartMat</h2>
        <form onSubmit={handleSubmit} className="add-items-form">
          <input
            type="text"
            ref={inputRef}
            value={item}
            onChange={(e) => setItem(e.target.value)}
            placeholder="e.g. Phone, Wallet..."
            className="add-items-input"
          />
          <button type="submit" className="add-items-button">
            Add
          </button>
        </form>
        {status && (
          <p className={`add-items-status ${statusType}`}>
            {status}
          </p>
        )}
      </div>
    </div>
  );
};

export default AddItems;
