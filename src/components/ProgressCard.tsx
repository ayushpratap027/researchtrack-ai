import type { ReactNode } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

interface ProgressCardProps {
  title: string;
  value: string;
  description: string;
  progress: number;
  icon: ReactNode;
}

export default function ProgressCard({
  title,
  value,
  description,
  progress,
  icon,
}: ProgressCardProps) {
  const safeProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="progress-card">
      <div className="progress-card-top">
        <div className="progress-icon">{icon}</div>
        <ArrowUpRight size={18} className="muted-icon" />
      </div>

      <p className="progress-card-title">{title}</p>

      <h2 className="progress-card-value">{value}</h2>

      <p className="progress-card-description">
        {description}
      </p>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${safeProgress}%` }}
        />
      </div>

      <div className="progress-card-footer">
        <span>{safeProgress}% completed</span>
        <CheckCircle2 size={15} />
      </div>
    </div>
  );
}