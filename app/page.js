"use client";
import Header from "./components/Header";
import Content from "./components/Content";
import Footer from "./components/Footer";
import { useTheme } from "./context/ThemeContext";

export default function Home() {
  const { theme } = useTheme();

  return (
    <div className={`app-container ${theme}`}>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}
