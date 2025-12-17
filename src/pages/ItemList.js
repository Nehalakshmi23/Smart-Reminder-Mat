import React, { useEffect, useState } from "react";
import { ref, onValue, set } from "firebase/database";
import { db } from "../firebaseConfig";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2 } from "lucide-react";
import "./ItemList.css";

const ItemList = () => {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const itemsRef = ref(db, "items");

    const unsubscribe = onValue(itemsRef, (snapshot) => {
      const data = snapshot.val() || [];
      setItems(data);
    });

    return () => unsubscribe(); // cleanup listener on unmount
  }, []);

  const showToast = (message) => {
    setStatus(message);
    setTimeout(() => setStatus(""), 2000);
  };

  const updateDatabaseAndESP32 = async (updatedItems) => {
    const itemsRef = ref(db, "items");
    await set(itemsRef, updatedItems);

    const esp32IP = localStorage.getItem("esp32_ip");
    if (esp32IP) {
      try {
        await fetch(`http://${esp32IP}/updateItems`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedItems),
        });
        showToast("✅ Synced with SmartMat");
      } catch (error) {
        console.error("Failed to sync with ESP32:", error);
        showToast("❌ Failed to sync with SmartMat");
      }
    }
  };

  const handleDelete = async (index) => {
    const updated = [...items];
    const removedItem = updated.splice(index, 1);
    setItems(updated);
    await updateDatabaseAndESP32(updated);
    showToast(`🗑️ Removed "${removedItem}"`);
  };

  const handleClear = async () => {
    setItems([]);
    await updateDatabaseAndESP32([]);
    showToast("🧹 Cleared all items");
  };

  return (
    <div className="item-list-page">
      <div className="cart-container">
        <h2 className="cart-title">🛒 Your Items</h2>

        {status && (
          <motion.p
            className="cart-status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {status}
          </motion.p>
        )}

        {items.length === 0 ? (
          <p className="cart-empty">Your ItemList is empty!</p>
        ) : (
          <div className="cart-items">
            <AnimatePresence>
              {items.map((item, idx) => (
                <motion.div
                  key={item + idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="cart-item"
                >
                  <div className="item-details">
                    <div className="item-icon">
                      {item.charAt(0).toUpperCase()}
                    </div>
                    <span className="item-name">{item}</span>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9, rotate: -10 }}
                    onClick={() => handleDelete(idx)}
                    className="delete-button"
                  >
                    <Trash2 size={20} />
                  </motion.button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {items.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="clear-button"
            onClick={handleClear}
          >
            Clear Cart
          </motion.button>
        )}
      </div>
    </div>
  );
};

export default ItemList;
