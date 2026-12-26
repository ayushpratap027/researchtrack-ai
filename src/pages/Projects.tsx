
import { useEffect, useState } from "react";

type ProjectStatus =
  | "Not Started"
  | "In Progress"
  | "Completed"
  | "On Hold";

interface Project {
  id: number;
  title: string;
  stage: string;
  description: string;
  milestones: string[];
}

interface ProjectProgress {
  status: ProjectStatus;
  completedMilestones: number[];
  notes: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Fraud Detection System",
    stage: "Stage 1 · ML Foundations",
    description:
      "Build an end-to-end machine learning system for detecting fraudulent transactions.",
    milestones: [
      "Explore and understand the dataset",
      "Perform data cleaning and preprocessing",
      "Implement baseline ML models",
      "Evaluate models using appropriate metrics",
      "Document findings and limitations",
    ],
  },
  {
    id: 2,
    title: "Research Paper Reproduction",
    stage: "Stage 2 · Deep Learning",
    description:
      "Select a research paper, understand its methodology, and reproduce its key results.",
    milestones: [
      "Select a suitable research paper",
      "Understand the problem and methodology",
      "Prepare the experimental environment",
      "Implement the proposed method",
      "Compare reproduced results with the paper",
      "Document observations and discrepancies",
    ],
  },
  {
    id: 3,
    title: "LLM Fine-Tuning Benchmark",
    stage: "Stage 3 · Transformers and LLMs",
    description:
      "Fine-tune a language model and study the effect of different fine-tuning strategies.",
    milestones: [
      "Select a base language model",
      "Prepare and preprocess the dataset",
      "Implement full fine-tuning or parameter-efficient fine-tuning",
      "Experiment with LoRA or QLoRA",
      "Evaluate performance and resource usage",
      "Prepare a benchmark report",
    ],
  },
  {
    id: 4,
    title: "Research Paper Assistant",
    stage: "Stage 4 · RAG and AI Agents",
    description:
      "Build a research assistant that can retrieve, understand, and answer questions about research papers.",
    milestones: [
      "Implement PDF ingestion and text extraction",
      "Implement chunking and embedding generation",
      "Store embeddings in a vector database",
      "Build retrieval and reranking",
      "Generate answers with citations",
      "Evaluate retrieval and answer quality",
    ],
  },
  {
    id: 5,
    title: "Production AI Research Assistant",
    stage: "Stage 5 · AI Engineering",
    description:
      "Turn the research assistant into a deployable application with backend, database, and monitoring.",
    milestones: [
      "Design the application architecture",
      "Build APIs using FastAPI",
      "Integrate database and authentication",
      "Add Docker and environment configuration",
      "Implement testing and CI/CD",
      "Deploy and document the application",
    ],
  },
  {
    id: 6,
    title: "GPU and LLM Optimization",
    stage: "Stage 6 · Systems and Optimization",
    description:
      "Study GPU computation and optimize model training or inference workloads.",
    milestones: [
      "Understand GPU execution and memory",
      "Implement CUDA kernels",
      "Study profiling and performance bottlenecks",
      "Experiment with optimized operations",
      "Benchmark against a baseline implementation",
      "Document speedups and trade-offs",
    ],
  },
  {
    id: 7,
    title: "Extreme Multilabel Classification using Group Testing",
    stage: "Stage 6 · Research Specialization",
    description:
      "Develop and evaluate a research contribution combining extreme multilabel classification and group testing.",
    milestones: [
      "Review relevant XMC and group testing literature",
      "Define the research problem and hypothesis",
      "Prepare datasets and baseline methods",
      "Implement the proposed approach",
      "Run experiments and ablation studies",
      "Analyze results and limitations",
      "Prepare a research manuscript",
    ],
  },
];

const STORAGE_KEY = "researchtrack-project-progress";

const defaultProgress: ProjectProgress = {
  status: "Not Started",
  completedMilestones: [],
  notes: "",
};

function loadProgress(): Record<number, ProjectProgress> {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

export default function Projects() {
  const [progress, setProgress] =
    useState<Record<number, ProjectProgress>>(loadProgress);

  const [selectedProject, setSelectedProject] =
    useState<number>(1);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const updateProject = (
    projectId: number,
    updates: Partial<ProjectProgress>
  ) => {
    setProgress((previous) => ({
      ...previous,
      [projectId]: {
        ...(previous[projectId] || defaultProgress),
        ...updates,
      },
    }));
  };

  const getProjectProgress = (project: Project) => {
    const completed =
      progress[project.id]?.completedMilestones || [];

    return Math.round(
      (completed.length / project.milestones.length) * 100
    );
  };

  const completedProjects = projects.filter(
    (project) =>
      (progress[project.id]?.status || "Not Started") ===
      "Completed"
  ).length;

  const activeProject = projects.find(
    (project) => project.id === selectedProject
  )!;

  const activeProgress =
    progress[activeProject.id] || defaultProgress;

  const activeMilestones =
    activeProgress.completedMilestones || [];

  return (
    <div className="projects-page">
      <div className="page-heading">
        <div>
          <h1>Project Tracker</h1>
          <p>
            Manage your practical projects and track their progress.
          </p>
        </div>
      </div>

      <div className="project-summary-grid">
        <div className="project-summary-card">
          <span>Total Projects</span>
          <strong>{projects.length}</strong>
        </div>

        <div className="project-summary-card">
          <span>Completed</span>
          <strong>{completedProjects}</strong>
        </div>

        <div className="project-summary-card">
          <span>In Progress</span>
          <strong>
            {
              projects.filter(
                (project) =>
                  progress[project.id]?.status === "In Progress"
              ).length
            }
          </strong>
        </div>
      </div>

      <div className="projects-layout">
        <div className="project-list">
          <h3>Your Projects</h3>

          {projects.map((project) => {
            const percentage = getProjectProgress(project);
            const status =
              progress[project.id]?.status || "Not Started";

            return (
              <button
                key={project.id}
                className={`project-list-item ${
                  selectedProject === project.id ? "selected" : ""
                }`}
                onClick={() => setSelectedProject(project.id)}
              >
                <div className="project-list-top">
                  <span>Project {project.id}</span>
                  <span>{percentage}%</span>
                </div>

                <h4>{project.title}</h4>

                <div className="project-progress-track">
                  <div
                    className="project-progress-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <span className="project-status-text">
                  {status}
                </span>
              </button>
            );
          })}
        </div>

        <div className="project-detail">
          <div className="project-detail-heading">
            <div>
              <span className="project-stage-label">
                {activeProject.stage}
              </span>
              <h2>{activeProject.title}</h2>
              <p>{activeProject.description}</p>
            </div>

            <div className="project-percentage">
              <strong>
                {getProjectProgress(activeProject)}%
              </strong>
              <span>Complete</span>
            </div>
          </div>

          <div className="project-field">
            <label htmlFor="project-status">Project Status</label>
            <select
              id="project-status"
              value={activeProgress.status}
              onChange={(event) =>
                updateProject(activeProject.id, {
                  status: event.target.value as ProjectStatus,
                })
              }
            >
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Completed</option>
              <option>On Hold</option>
            </select>
          </div>

          <div className="project-milestones">
            <h3>Project Milestones</h3>
            <p>
              Mark each milestone when you finish it.
            </p>

            {activeProject.milestones.map((milestone, index) => {
              const isCompleted =
                activeMilestones.includes(index);

              return (
                <label
                  key={index}
                  className={`project-milestone ${
                    isCompleted ? "completed" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isCompleted}
                    onChange={() => {
                      const updated = isCompleted
                        ? activeMilestones.filter(
                            (item) => item !== index
                          )
                        : [...activeMilestones, index];

                      updateProject(activeProject.id, {
                        completedMilestones: updated,
                      });
                    }}
                  />
                  <span>{milestone}</span>
                </label>
              );
            })}
          </div>

          <div className="project-field">
            <label htmlFor="project-notes">
              Project Notes and Observations
            </label>
            <textarea
              id="project-notes"
              rows={6}
              placeholder="Record implementation details, results, problems, and next steps..."
              value={activeProgress.notes}
              onChange={(event) =>
                updateProject(activeProject.id, {
                  notes: event.target.value,
                })
              }
            />
          </div>

          <p className="project-save-message">
            Changes are saved automatically in this browser.
          </p>
        </div>
      </div>
    </div>
  );
}
