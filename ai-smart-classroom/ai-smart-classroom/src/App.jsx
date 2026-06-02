import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import ImageManager from "./pages/ImageManager";
import Assignments from "./pages/Assignments";
import Students from "./pages/Students";
import AIAssistant from "./pages/AIAssistant";
import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":    return <Dashboard />;
      case "images":       return <ImageManager />;
      case "assignments":  return <Assignments />;
      case "students":     return <Students />;
      case "ai":           return <AIAssistant />;
      default:             return <Dashboard />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-content">{renderPage()}</main>
    </div>
  );
}
