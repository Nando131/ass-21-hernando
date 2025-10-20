"use client";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <footer className="footer">
      <p>
        Current Theme: <b>{theme}</b> | Language: <b>{language}</b>
      </p>
    </footer>
  );
}
