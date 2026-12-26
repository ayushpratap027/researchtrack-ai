
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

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
import { getDashboardData } from "../lib/dashboardService";
import type { DashboardData } from "../lib/dashboardService";
import { roadmap, totalWeeks } from "../data/roadmap";

export default function Dashboard() {
  const navigate = useNavigate();

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard statistics from Supabase.
  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        const result = await getDashboardData();

        if (active) {
          setData(result);
          setError("");
        }
      } catch (err) {
        console.error("Unable to load dashboard:", err);

        if (active) {
          setError(
            "Unable to load dashboard data. Please refresh the page."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="dashboard">
        <section className="welcome-section">
          <div>
            <p className="section-eyebrow">
              YOUR PROGRESS AT A GLANCE
            </p>
            <h2>Welcome back!</h2>
            <p>Loading your learning progress...</p>
          </div>
        </section>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="dashboard">
        <section className="welcome-section">
          <div>
            <h2>Dashboard unavailable</h2>
            <p>{error || "Unable to retrieve your progress."}</p>
            <button
              className="text-button"
              onClick={() => window.location.reload()}
            >
              Retry <ArrowRight size={16} />
            </button>
          </div>
        </section>
      </div>
    );
  }

  // Calculate total and completed tasks.
  const allWeeks = roadmap.flatMap((stage) => stage.weeks);

  const totalTasks = allWeeks.reduce(
    (total, week) => total + week.tasks.length,
    0
  );

  const completedTasks = allWeeks.reduce(
    (total, week) =>
      total +
      week.tasks.filter(
        (_, index) =>
          data.taskStatuses[`${week.id}-${index}`] === "Completed"
      ).length,
    0
  );

  const overallProgress =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  // A week is completed only when all its tasks are completed.
  const completedWeeks = allWeeks.filter(
    (week) =>
      week.tasks.length > 0 &&
      week.tasks.every(
        (_, index) =>
          data.taskStatuses[`${week.id}-${index}`] === "Completed"
      )
  ).length;

  // Find the first week that still has unfinished tasks.
  const currentWeek =
    allWeeks.find((week) =>
      week.tasks.some(
        (_, index) =>
          data.taskStatuses[`${week.id}-${index}`] !== "Completed"
      )
    ) || allWeeks[allWeeks.length - 1];

  const currentStage = roadmap.find((stage) =>
    stage.weeks.some((week) => week.id === currentWeek?.id)
  );

  const currentTask = currentWeek?.tasks.find(
    (_, index) =>
      data.taskStatuses[`${currentWeek.id}-${index}`] !== "Completed"
  );

  // Calculate progress and status for each stage.
  const getStageDetails = (stage: (typeof roadmap)[number]) => {
    const stageTasks = stage.weeks.flatMap((week) =>
      week.tasks.map((_, index) => ({
        taskId: `${week.id}-${index}`,
      }))
    );

    const completed = stageTasks.filter(
      (task) => data.taskStatuses[task.taskId] === "Completed"
    ).length;

    const percentage =
      stageTasks.length > 0
        ? Math.round((completed / stageTasks.length) * 100)
        : 0;

    let status = "Upcoming";

    if (completed === stageTasks.length && stageTasks.length > 0) {
      status = "Completed";
    } else if (completed > 0) {
      status = "In Progress";
    }

    return { percentage, status };
  };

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
              Track your progress across the {totalWeeks}-week roadmap.
            </p>
          </div>

          <span className="status-pill">
            {completedWeeks === totalWeeks
              ? "Roadmap Completed"
              : `Week ${currentWeek?.id || 1}`}
          </span>
        </div>

        <div className="progress-grid">
          <ProgressCard
            title="Overall Roadmap"
            value={`${overallProgress}%`}
            description={`${completedTasks} of ${totalTasks} tasks completed`}
            progress={overallProgress}
            icon={<Target size={21} />}
          />

          <ProgressCard
            title="Completed Weeks"
            value={`${completedWeeks} / ${totalWeeks}`}
            description="Your weekly milestones"
            progress={Math.round(
              (completedWeeks / totalWeeks) * 100
            )}
            icon={<CheckCircle2 size={21} />}
          />

          <ProgressCard
            title="Projects"
            value={`${data.completedProjects} / ${data.totalProjects}`}
            description="Completed portfolio projects"
            progress={Math.round(
              (data.completedProjects / data.totalProjects) * 100
            )}
            icon={<FolderKanban size={21} />}
          />

          <ProgressCard
            title="Research Ideas"
            value={String(data.researchIdeas)}
            description="Ideas recorded in your journal"
            progress={data.researchIdeas > 0 ? 100 : 0}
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

          <button
            className="text-button"
            onClick={() => navigate("/roadmap")}
          >
            View roadmap <ArrowRight size={16} />
          </button>
        </div>

        <div className="current-learning-card">
          <div className="learning-icon">
            <GraduationCap size={25} />
          </div>

          <div className="learning-content">
            <span className="learning-tag">
              {currentStage?.title || "LEARNING ROADMAP"}
            </span>

            <h3>
              Week {currentWeek?.id}: {currentWeek?.title}
            </h3>

            <p>{currentWeek?.focus}</p>

            {currentTask && (
              <p>
                <strong>Next task:</strong> {currentTask}
              </p>
            )}

            <div className="learning-meta">
              <span>
                <Clock3 size={15} /> 1–2 hours daily
              </span>

              <span>
                <CheckCircle2 size={15} />{" "}
                {currentWeek?.tasks.filter(
                  (_, index) =>
                    data.taskStatuses[
                      `${currentWeek.id}-${index}`
                    ] === "Completed"
                ).length || 0}{" "}
                / {currentWeek?.tasks.length || 0} tasks completed
              </span>
            </div>
          </div>

          <button
            className="learning-action"
            onClick={() => navigate("/roadmap")}
          >
            Continue learning <ArrowRight size={17} />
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
          {roadmap.map((stage) => {
            const details = getStageDetails(stage);

            return (
              <div className="stage-card" key={stage.id}>
                <span className="stage-number">
                  {String(stage.id).padStart(2, "0")}
                </span>

                <div>
                  <h3>{stage.title}</h3>

                  <p>
                    Weeks {stage.startWeek}–{stage.endWeek}
                  </p>

                  <p>{details.percentage}% complete</p>
                </div>

                <span className="stage-status">
                  {details.status}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
