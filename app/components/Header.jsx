"use client";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const { toggleTheme } = useTheme();
  const { toggleLanguage } = useLanguage();

  return (
    <header className="header">
      <h1>My Multi Context App</h1>
      <div className="buttons">
        <button onClick={toggleTheme}>Toggle Theme</button>
        <button onClick={toggleLanguage}>Change Language</button>
      </div>
    </header>
  );
}
