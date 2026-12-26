
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import Projects from "./pages/Projects";
import Journal from "./pages/Journal";

import type { Page } from "./components/Sidebar";

import { useState } from "react";

function ApplicationLayout() {
  const [activePage, setActivePage] =
    useState<Page>("Dashboard");

  const { user, signOut } = useAuth();

  async function handleLogout() {
    try {
      await signOut();
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Unable to log out. Please try again.");
    }
  }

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
          {activePage === "Roadmap" && <Roadmap />}
          {activePage === "Projects" && <Projects />}
          {activePage === "Journal" && <Journal />}

          {activePage !== "Dashboard" &&
            activePage !== "Roadmap" &&
            activePage !== "Projects" &&
            activePage !== "Journal" && (
              <div className="coming-soon">
                <h2>{activePage}</h2>
                <p>This section is under development.</p>
              </div>
            )}

          <div className="account-footer">
            <span>{user?.email}</span>
            <button onClick={handleLogout}>
              Log Out
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function AuthenticatedRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="auth-loading">
        <p>Loading ResearchTrack AI...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? <Navigate to="/" replace /> : <Login />
        }
      />

      <Route
        path="/signup"
        element={
          user ? <Navigate to="/" replace /> : <Signup />
        }
      />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<ApplicationLayout />} />
      </Route>

      <Route
        path="*"
        element={
          <Navigate to={user ? "/" : "/login"} replace />
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AuthenticatedRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
