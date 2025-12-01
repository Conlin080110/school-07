import React, { useState } from "react";
import CalendarPage from "./pages/Calendar";
import MealsPage from "./pages/Meals";
import TimetablePage from "./pages/Timetable";
import CommunityPage from "./pages/Community";

function App() {
  const [activeTab, setActiveTab] = useState("calendar");

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <div>
            <h1>새롬고 학교 유용 어플</h1>
            <p>학사일정 · 급식 · 시간표 · 커뮤니티</p>
          </div>
          <span className="badge">2025</span>
        </div>

        <nav className="tab-nav">
          <button
            className={`tab-btn ${activeTab === "calendar" ? "active" : ""}`}
            onClick={() => setActiveTab("calendar")}
          >
            📅 학사일정
          </button>
          <button
            className={`tab-btn ${activeTab === "meals" ? "active" : ""}`}
            onClick={() => setActiveTab("meals")}
          >
            🍱 급식
          </button>
          <button
            className={`tab-btn ${activeTab === "timetable" ? "active" : ""}`}
            onClick={() => setActiveTab("timetable")}
          >
            🕒 시간표
          </button>
          <button
            className={`tab-btn ${activeTab === "community" ? "active" : ""}`}
            onClick={() => setActiveTab("community")}
          >
            💬 커뮤니티
          </button>
        </nav>
      </header>

      <main>
        {activeTab === "calendar" && <CalendarPage />}
        {activeTab === "meals" && <MealsPage />}
        {activeTab === "timetable" && <TimetablePage />}
        {activeTab === "community" && <CommunityPage />}
      </main>

      <footer className="app-footer">
        <small>© 2025 새롬고 · 학교 유용 어플</small>
      </footer>
    </div>
  );
}

export default App;
