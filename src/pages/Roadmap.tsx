import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Search,
  BookOpen,
  Target,
  Clock3,
  FolderKanban,
} from "lucide-react";

import { roadmap, totalWeeks } from "../data/roadmap";
import type { Week } from "../data/roadmap";
import TaskDetails from "../components/TaskDetails";

const STORAGE_KEY = "researchtrack-completed-tasks";

export default function Roadmap() {
  const [expandedStage, setExpandedStage] = useState<number>(1);
  const [selectedWeek, setSelectedWeek] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [selectedTask, setSelectedTask] = useState<{
    id: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        setCompletedTasks(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Could not load saved roadmap progress:", error);
    }

    setStorageLoaded(true);
  }, []);

  useEffect(() => {
    if (storageLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedTasks));
    }
  }, [completedTasks, storageLoaded]);

  const allWeeks = useMemo(() => roadmap.flatMap((stage) => stage.weeks), []);

  const currentWeek: Week =
    allWeeks.find((week) => week.id === selectedWeek) ?? allWeeks[0];

  const totalTasks = allWeeks.reduce(
    (total, week) => total + week.tasks.length,
    0,
  );

  const completedCount = completedTasks.length;

  const overallProgress =
    totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  const completedWeeks = allWeeks.filter((week) =>
    week.tasks.every((_, index) =>
      completedTasks.includes(`${week.id}-${index}`),
    ),
  ).length;

  const filteredRoadmap = roadmap
    .map((stage) => ({
      ...stage,
      weeks: stage.weeks.filter((week) => {
        const searchContent = [
          week.title,
          week.focus,
          ...week.topics,
          ...week.tasks,
        ]
          .join(" ")
          .toLowerCase();

        return searchContent.includes(searchTerm.toLowerCase());
      }),
    }))
    .filter((stage) => stage.weeks.length > 0);

  function toggleTask(weekId: number, taskIndex: number) {
    const taskId = `${weekId}-${taskIndex}`;

    setCompletedTasks((previous) =>
      previous.includes(taskId)
        ? previous.filter((id) => id !== taskId)
        : [...previous, taskId],
    );
  }

  function getWeekProgress(week: Week) {
    const completed = week.tasks.filter((_, index) =>
      completedTasks.includes(`${week.id}-${index}`),
    ).length;

    return Math.round((completed / week.tasks.length) * 100);
  }

  function getStageProgress(stageId: number) {
    const stage = roadmap.find((item) => item.id === stageId);

    if (!stage) return 0;

    const tasks = stage.weeks.flatMap((week) =>
      week.tasks.map((_, index) => `${week.id}-${index}`),
    );

    const completed = tasks.filter((id) => completedTasks.includes(id)).length;

    return Math.round((completed / tasks.length) * 100);
  }

  function selectWeek(weekId: number) {
    setSelectedWeek(weekId);

    const stage = roadmap.find((item) =>
      item.weeks.some((week) => week.id === weekId),
    );

    if (stage) {
      setExpandedStage(stage.id);
    }
  }

  return (
    <div className="roadmap-page">
      <div className="roadmap-intro">
        <div>
          <p className="section-eyebrow">YOUR 12-MONTH CURRICULUM</p>
          <h2>AI/ML Research Engineer Roadmap</h2>
          <p>
            Follow the complete learning journey, track weekly assignments and
            build your research portfolio.
          </p>
        </div>

        <div className="roadmap-intro-icon">
          <Target size={35} />
        </div>
      </div>

      <div className="roadmap-stats">
        <div className="roadmap-stat-card">
          <span>Overall progress</span>
          <strong>{overallProgress}%</strong>
          <div className="roadmap-progress-track">
            <div
              className="roadmap-progress-fill"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        <div className="roadmap-stat-card">
          <span>Completed tasks</span>
          <strong>
            {completedCount} / {totalTasks}
          </strong>
          <small>Individual learning assignments</small>
        </div>

        <div className="roadmap-stat-card">
          <span>Completed weeks</span>
          <strong>
            {completedWeeks} / {totalWeeks}
          </strong>
          <small>Weeks with all tasks completed</small>
        </div>

        <div className="roadmap-stat-card">
          <span>Major projects</span>
          <strong>7</strong>
          <small>Portfolio and research projects</small>
        </div>
      </div>

      <div className="roadmap-layout">
        <aside className="roadmap-navigation">
          <div className="roadmap-nav-heading">
            <h3>Curriculum</h3>
            <span>52 WEEKS</span>
          </div>

          <div className="roadmap-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search topics or weeks..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="stage-list">
            {filteredRoadmap.map((stage) => {
              const isExpanded = expandedStage === stage.id;
              const progress = getStageProgress(stage.id);

              return (
                <div className="stage-group" key={stage.id}>
                  <button
                    className={`stage-toggle ${isExpanded ? "selected" : ""}`}
                    onClick={() => setExpandedStage(isExpanded ? 0 : stage.id)}
                  >
                    <span className="stage-toggle-icon">
                      {isExpanded ? (
                        <ChevronDown size={17} />
                      ) : (
                        <ChevronRight size={17} />
                      )}
                    </span>

                    <span className="stage-toggle-content">
                      <strong>
                        Stage {stage.id}: {stage.title}
                      </strong>

                      <small>
                        Weeks {stage.startWeek}–{stage.endWeek}
                      </small>
                    </span>

                    <span className="stage-progress-value">{progress}%</span>
                  </button>

                  {isExpanded && (
                    <div className="week-list">
                      {stage.weeks.map((week) => {
                        const isSelected = selectedWeek === week.id;

                        const weekProgress = getWeekProgress(week);

                        return (
                          <button
                            key={week.id}
                            className={`week-nav-item ${
                              isSelected ? "active" : ""
                            }`}
                            onClick={() => selectWeek(week.id)}
                          >
                            <span className="week-nav-number">
                              {String(week.id).padStart(2, "0")}
                            </span>

                            <span className="week-nav-title">{week.title}</span>

                            <span className="week-nav-progress">
                              {weekProgress === 100 ? (
                                <CheckCircle2 size={15} />
                              ) : (
                                `${weekProgress}%`
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {filteredRoadmap.length === 0 && (
              <p className="roadmap-no-results">No matching topics found.</p>
            )}
          </div>
        </aside>

        <main className="week-details">
          <div className="week-details-header">
            <div>
              <span className="week-label">
                WEEK {String(currentWeek.id).padStart(2, "0")}
              </span>

              <h2>{currentWeek.title}</h2>
            </div>

            <div className="week-completion">
              <strong>{getWeekProgress(currentWeek)}%</strong>
              <span>Complete</span>
            </div>
          </div>

          <div className="week-detail-progress">
            <div
              className="roadmap-progress-fill"
              style={{
                width: `${getWeekProgress(currentWeek)}%`,
              }}
            />
          </div>

          <section className="week-focus-card">
            <div className="detail-section-icon">
              <Target size={20} />
            </div>

            <div>
              <h3>Learning objective</h3>
              <p>{currentWeek.focus}</p>
            </div>
          </section>

          <section className="week-content-section">
            <div className="detail-section-heading">
              <BookOpen size={19} />
              <h3>Topics to learn</h3>
            </div>

            <div className="topic-list">
              {currentWeek.topics.map((topic, index) => (
                <div className="topic-item" key={index}>
                  <span className="topic-bullet" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="week-content-section">
            <div className="detail-section-heading">
              <CheckCircle2 size={19} />
              <h3>Practical assignments</h3>
            </div>

            <p className="assignment-instruction">
              Complete these tasks as you progress through the week. Your
              progress is saved in this browser.
            </p>

            <div className="assignment-list">
              {currentWeek.tasks.map((task, index) => {
                const taskId = `${currentWeek.id}-${index}`;
                const isCompleted = completedTasks.includes(taskId);

                return (
                  <button
                    key={taskId}
                    className={`assignment-item ${
                      isCompleted ? "completed" : ""
                    } ${selectedTask?.id === taskId ? "selected" : ""}`}
                    onClick={() => {
                      setSelectedTask({
                        id: taskId,
                        title: task,
                      });
                      toggleTask(currentWeek.id, index);
                    }}
                  >
                    {isCompleted ? (
                      <CheckCircle2 size={20} className="assignment-check" />
                    ) : (
                      <Circle size={20} className="assignment-unchecked" />
                    )}

                    <span>{task}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {selectedTask && (
            <TaskDetails
              taskId={selectedTask.id}
              taskTitle={selectedTask.title}
            />
          )}

          <section className="deliverable-card">
            <div className="deliverable-icon">
              {currentWeek.project ? (
                <FolderKanban size={21} />
              ) : (
                <Target size={21} />
              )}
            </div>

            <div>
              <span>
                {currentWeek.project
                  ? currentWeek.project
                  : "WEEKLY DELIVERABLE"}
              </span>

              <h3>{currentWeek.deliverable}</h3>
            </div>
          </section>

          <div className="week-navigation-footer">
            <button
              disabled={currentWeek.id === 1}
              onClick={() => selectWeek(currentWeek.id - 1)}
            >
              Previous week
            </button>

            <span>
              Week {currentWeek.id} of {totalWeeks}
            </span>

            <button
              disabled={currentWeek.id === totalWeeks}
              onClick={() => selectWeek(currentWeek.id + 1)}
            >
              Next week
            </button>
          </div>
        </main>
      </div>

      <div className="roadmap-time-note">
        <Clock3 size={16} />
        <span>
          Suggested study time: 1–2 hours per day. Adjust the schedule according
          to your progress.
        </span>
      </div>
    </div>
  );
}
