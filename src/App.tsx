
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import Projects from "./pages/Projects";
import Journal from "./pages/Journal";

import type { Page } from "./components/Sidebar";

export default function App() {
  const [activePage, setActivePage] = useState<Page>("Dashboard");

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <Header pageTitle={activePage} />

        <div className="page-container">
          {activePage === "Dashboard" && <Dashboard />}

          {activePage === "Projects" && <Projects />}
          
          {activePage === "Journal" && <Journal />}

          {activePage === "Roadmap" && <Roadmap />}

          {activePage !== "Dashboard" &&
            activePage !== "Roadmap" && (
              <div className="coming-soon">
                <h2>{activePage}</h2>

                <p>
                  This section is under development. We will build it
                  as part of the ResearchTrack AI workspace.
                </p>
              </div>
            )}
        </div>
      </main>
    </div>
  );
}
