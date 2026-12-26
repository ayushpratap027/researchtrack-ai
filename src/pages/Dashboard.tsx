import {
  Target,
  CheckCircle2,
  FolderKanban,
  BookOpen,
  ArrowRight,
  Clock3,
  GraduationCap,
} from "lucide-react";

import ProgressCard from "../components/ProgressCard";

export default function Dashboard() {
  const stages = [
    {
      number: "01",
      name: "Programming & ML Foundations",
      weeks: "Weeks 1–8",
    },
    {
      number: "02",
      name: "Deep Learning & Research",
      weeks: "Weeks 9–16",
    },
    {
      number: "03",
      name: "Transformers & LLMs",
      weeks: "Weeks 17–24",
    },
    {
      number: "04",
      name: "RAG & AI Agents",
      weeks: "Weeks 25–32",
    },
    {
      number: "05",
      name: "MLOps & AI Engineering",
      weeks: "Weeks 33–42",
    },
    {
      number: "06",
      name: "GPU Computing & Research",
      weeks: "Weeks 43–52",
    },
  ];

  return (
    <div className="dashboard">
      <section className="welcome-section">
        <div>
          <p className="section-eyebrow">
            YOUR PROGRESS AT A GLANCE
          </p>

          <h2>Welcome back!</h2>

          <p>
            Every step counts. Keep building your AI engineering skills.
          </p>
        </div>

        <div className="welcome-decoration">
          <GraduationCap size={42} />
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <h2>Learning Overview</h2>
            <p>
              Track your progress across the 52-week roadmap.
            </p>
          </div>

          <span className="status-pill">Week 1 · Day 1</span>
        </div>

        <div className="progress-grid">
          <ProgressCard
            title="Overall Roadmap"
            value="0%"
            description="52 weeks of learning"
            progress={0}
            icon={<Target size={21} />}
          />

          <ProgressCard
            title="Completed Weeks"
            value="0 / 52"
            description="Your weekly milestones"
            progress={0}
            icon={<CheckCircle2 size={21} />}
          />

          <ProgressCard
            title="Projects"
            value="0 / 7"
            description="Practical portfolio projects"
            progress={0}
            icon={<FolderKanban size={21} />}
          />

          <ProgressCard
            title="Research Papers"
            value="0"
            description="Papers tracked and reviewed"
            progress={0}
            icon={<BookOpen size={21} />}
          />
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <h2>Current Learning</h2>
            <p>Your next milestone in the roadmap.</p>
          </div>

          <button className="text-button">
            View roadmap <ArrowRight size={16} />
          </button>
        </div>

        <div className="current-learning-card">
          <div className="learning-icon">
            <GraduationCap size={25} />
          </div>

          <div className="learning-content">
            <span className="learning-tag">
              STAGE 1 · FOUNDATIONS
            </span>

            <h3>
              Week 1: Software Engineering & Python Foundations
            </h3>

            <p>
              Set up your development environment and strengthen
              your programming foundations.
            </p>

            <div className="learning-meta">
              <span>
                <Clock3 size={15} /> 1–2 hours daily
              </span>

              <span>
                <CheckCircle2 size={15} /> Day 1
              </span>
            </div>
          </div>

          <button className="learning-action">
            Start learning <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <h2>Your Learning Journey</h2>
            <p>
              Six stages from foundations to research engineering.
            </p>
          </div>
        </div>

        <div className="stages-grid">
          {stages.map((stage) => (
            <div className="stage-card" key={stage.number}>
              <span className="stage-number">
                {stage.number}
              </span>

              <div>
                <h3>{stage.name}</h3>
                <p>{stage.weeks}</p>
              </div>

              <span className="stage-status">Upcoming</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}