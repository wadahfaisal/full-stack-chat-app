"use client";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";

const ThemeController = () => {
  const [theme, setTheme] = useState("night");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "night" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    setTheme(newTheme);
  };

  return (
    <label className="flex cursor-pointer gap-2 px-4">
      <Sun />
      <input
        type="checkbox"
        value={theme}
        className="toggle theme-controller"
        onClick={toggleTheme}
      />
      {/* <button type="button" className="toggle theme-controller"></button> */}
      <Moon />
    </label>
  );
};

export default ThemeController;
