import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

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
          {activePage === "Dashboard" ? (
            <Dashboard />
          ) : (
            <div className="coming-soon">
              <h2>{activePage}</h2>

              <p>
                This section is under development. We will build it
                as part of the roadmap tracker.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}