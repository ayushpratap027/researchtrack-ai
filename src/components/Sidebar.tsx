import {
  LayoutDashboard,
  Map,
  FolderKanban,
  BookOpen,
  NotebookPen,
  Settings,
  BrainCircuit,
} from "lucide-react";

export type Page =
  | "Dashboard"
  | "Roadmap"
  | "Projects"
  | "Research Papers"
  | "Journal"
  | "Settings";

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Roadmap", icon: Map },
  { name: "Projects", icon: FolderKanban },
  { name: "Research Papers", icon: BookOpen },
  { name: "Journal", icon: NotebookPen },
] as const;

export default function Sidebar({
  activePage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <BrainCircuit size={25} />
        </div>

        <div>
          <h2>ResearchTrack</h2>
          <span>AI ENGINEERING WORKSPACE</span>
        </div>
      </div>

      <div className="sidebar-section-label">WORKSPACE</div>

      <nav className="sidebar-navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.name;

          return (
            <button
              key={item.name}
              className={`nav-item ${isActive ? "active" : ""}`}
              onClick={() => onNavigate(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-section-label">PREFERENCES</div>

        <button
          className={`nav-item ${
            activePage === "Settings" ? "active" : ""
          }`}
          onClick={() => onNavigate("Settings")}
        >
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="sidebar-user">
          <div className="user-avatar">A</div>

          <div className="user-details">
            <strong>My Workspace</strong>
            <span>Personal account</span>
          </div>
        </div>
      </div>
    </aside>
  );
}