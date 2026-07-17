import { useEffect, useState } from "react";
import "./ThemeToggle.css";

const STORAGE_KEY = "calculator-theme";

const ThemeToggle = () => {
  const [neo, setNeo] = useState(
    () => localStorage.getItem(STORAGE_KEY) === "neo"
  );

  useEffect(() => {
    document.body.classList.toggle("theme-neo-brutalism", neo);
    localStorage.setItem(STORAGE_KEY, neo ? "neo" : "default");

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", neo ? "#ffee00" : "#0f172a");
    }
  }, [neo]);

  return (
    <button
      type="button"
      className={`theme-toggle ${neo ? "theme-toggle--neo" : ""}`}
      onClick={() => setNeo((on) => !on)}
      aria-pressed={neo}
      aria-label={
        neo ? "Switch to classic theme" : "Switch to neobrutalism theme"
      }
    >
      {neo ? "Classic" : "Neobrutalism"}
    </button>
  );
};

export default ThemeToggle;
