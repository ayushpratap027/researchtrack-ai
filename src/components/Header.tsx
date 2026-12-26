import { Bell, Search, CalendarDays } from "lucide-react";

interface HeaderProps {
  pageTitle: string;
}

export default function Header({ pageTitle }: HeaderProps) {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="top-header">
      <div className="header-left">
        <div>
          <p className="header-eyebrow">YOUR LEARNING WORKSPACE</p>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="header-right">
        <div className="header-date">
          <CalendarDays size={16} />
          <span>{today}</span>
        </div>

        <button className="header-icon-button" aria-label="Search">
          <Search size={19} />
        </button>

        <button
          className="header-icon-button"
          aria-label="Notifications"
        >
          <Bell size={19} />
        </button>

        <div className="header-avatar">A</div>
      </div>
    </header>
  );
}