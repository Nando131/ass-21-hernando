"use client";
import { useLanguage } from "../context/LanguageContext";

export default function Content() {
  const { language } = useLanguage();

  return (
    <main className="content">
      <p>
        {language === "en"
          ? "Welcome to My App"
          : "Selamat Datang di Aplikasi Saya"}
      </p>
    </main>
  );
}
