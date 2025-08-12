"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { getSetting, updateSetting } from "../_lib/settings-service";

const TextSizeContext = createContext(null);

export const useTextSize = () => {
  const context = useContext(TextSizeContext);
  if (!context) {
    throw new Error("useTextSize must be used within a TextSizeProvider");
  }
  return context;
};

export const TextSizeProvider = ({ children }) => {
  const [textSize, setTextSize] = useState(100);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTextSize = async () => {
      setLoading(true);

      const localSize = localStorage.getItem("text_size");
      if (localSize) {
        setTextSize(Number(localSize));
        applyTextSize(Number(localSize));
      }

      const storedTextSize = await getSetting("text_size");
      if (storedTextSize !== null) {
        setTextSize(storedTextSize);
        localStorage.setItem("text_size", storedTextSize);
        applyTextSize(storedTextSize);
      }

      setLoading(false);
    };

    fetchTextSize();
  }, []);

  const updateTextSize = async (newSize) => {
    setTextSize(newSize);
    localStorage.setItem("text_size", newSize);
    applyTextSize(newSize);

    await updateSetting("text_size", newSize);
  };

  const applyTextSize = (newSize) => {
    document.documentElement.style.fontSize = `${(16 * newSize) / 100}px`;
  };

  return (
    <TextSizeContext.Provider value={{ textSize, updateTextSize }}>
      {!loading && children}
    </TextSizeContext.Provider>
  );
};
