import React, { useState, useEffect } from "react";
import "./DarkModeToggle.css";

const DarkModeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved preference or default to light mode
    const savedMode = localStorage.getItem("darkMode");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    if (savedMode === "true" || (!savedMode && prefersDark)) {
      setIsDarkMode(true);
      document.body.classList.add("dark-mode");
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", !isDarkMode);
  };

  return (
    <button
      className="dark-mode-toggle"
      onClick={toggleDarkMode}
      aria-label="Toggle dark mode"
    >
      <div className="toggle-container">
        <div className="toggle-track">
          <div className="toggle-thumb">
            <div className="thumb-content">
              {isDarkMode ? (
                <>
                  <span className="icon-moon"></span>
                  <span className="star star-1"></span>
                  <span className="star star-2"></span>
                  <span className="star star-3"></span>
                </>
              ) : (
                <>
                  <span className="icon-sun"></span>
                  <span className="sun-ray ray-1"></span>
                  <span className="sun-ray ray-2"></span>
                  <span className="sun-ray ray-3"></span>
                  <span className="sun-ray ray-4"></span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </button>
  );
};

export default DarkModeToggle;
