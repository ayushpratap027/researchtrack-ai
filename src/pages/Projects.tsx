import { useEffect, useState } from "react";
import {
  getAllProjectProgress,
  saveProjectProgress,
  saveProjectMilestone,
  type ProjectProgress,
  type ProjectStatus,
} from "../lib/projectService";

interface Project {
  id: number;
  title: string;
  stage: string;
  description: string;
  milestones: string[];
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

const defaultProgress: ProjectProgress = {
  status: "Not Started",
  completedMilestones: [],
  notes: "",
};

export default function Projects() {
  const [progress, setProgress] = useState<Record<number, ProjectProgress>>({});

  const [selectedProject, setSelectedProject] = useState(1);
  const [loading, setLoading] = useState(true);
  const [saveMessage, setSaveMessage] = useState("Loading project data...");
  const [loadError, setLoadError] = useState("");

  // Load project data from Supabase.
  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        const data = await getAllProjectProgress();

        if (active) {
          setProgress(data);
          setSaveMessage("All changes are saved to your account.");
        }
      } catch (error) {
        console.error("Unable to load projects:", error);

        if (active) {
          setLoadError("Unable to load project data. Please refresh the page.");
          setSaveMessage("Unable to load project data.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      active = false;
    };
  }, []);

  // Automatically save project status and notes.
  useEffect(() => {
    if (loading || loadError) return;

    const projectIds = Object.keys(progress).map(Number);

    if (projectIds.length === 0) return;

    setSaveMessage("Saving changes...");

    const timeout = setTimeout(async () => {
      try {
        await Promise.all(
          projectIds.map((projectId) => {
            const projectProgress = progress[projectId];

            return saveProjectProgress(projectId, {
              status: projectProgress.status,
              notes: projectProgress.notes,
            });
          }),
        );

        setSaveMessage("All changes are saved to your account.");
      } catch (error) {
        console.error("Unable to save project data:", error);
        setSaveMessage("Unable to save changes. Please try again.");
      }
    }, 600);

    return () => clearTimeout(timeout);
  }, [progress, loading, loadError]);

  const getProjectData = (projectId: number): ProjectProgress => {
    return progress[projectId] || defaultProgress;
  };

  const updateProject = (
    projectId: number,
    updates: Partial<ProjectProgress>,
  ) => {
    setProgress((previous) => ({
      ...previous,
      [projectId]: {
        ...defaultProgress,
        ...(previous[projectId] || {}),
        ...updates,
      },
    }));
  };

  const toggleMilestone = async (projectId: number, milestoneIndex: number) => {
    const project = projects.find((item) => item.id === projectId);

    if (
      !project ||
      !Number.isInteger(milestoneIndex) ||
      milestoneIndex < 0 ||
      milestoneIndex >= project.milestones.length
    ) {
      return;
    }

    const current = getProjectData(projectId);

    // Remove duplicates and invalid indexes.
    const uniqueMilestones = Array.from(
      new Set(current.completedMilestones),
    ).filter(
      (index) =>
        Number.isInteger(index) &&
        index >= 0 &&
        index < project.milestones.length,
    );

    const isCompleted = uniqueMilestones.includes(milestoneIndex);

    const updatedMilestones = isCompleted
      ? uniqueMilestones.filter((item) => item !== milestoneIndex)
      : [...uniqueMilestones, milestoneIndex];

    // Update the UI immediately.
    updateProject(projectId, {
      completedMilestones: updatedMilestones,
    });

    try {
      await saveProjectMilestone(projectId, milestoneIndex, !isCompleted);
    } catch (error) {
      console.error("Unable to save milestone:", error);

      updateProject(projectId, {
        completedMilestones: uniqueMilestones,
      });

      setSaveMessage("Unable to save milestone. Please try again.");
    }
  };

  const getProjectProgress = (project: Project) => {
    const completed = new Set(getProjectData(project.id).completedMilestones);

    const validCompletedCount = Array.from(completed).filter(
      (index) =>
        Number.isInteger(index) &&
        index >= 0 &&
        index < project.milestones.length,
    ).length;

    if (project.milestones.length === 0) return 0;

    return Math.min(
      100,
      Math.round((validCompletedCount / project.milestones.length) * 100),
    );
  };

  const completedProjects = projects.filter(
    (project) => getProjectData(project.id).status === "Completed",
  ).length;

  const inProgressProjects = projects.filter(
    (project) => getProjectData(project.id).status === "In Progress",
  ).length;

  const activeProject = projects.find(
    (project) => project.id === selectedProject,
  )!;

  const activeProgress = getProjectData(activeProject.id);

  const activeMilestones = activeProgress.completedMilestones;

  if (loading) {
    return (
      <div className="projects-page">
        <div className="page-heading">
          <div>
            <h1>Project Tracker</h1>
            <p>Loading your projects from Supabase...</p>
          </div>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="projects-page">
        <div className="page-heading">
          <div>
            <h1>Project Tracker</h1>
            <p>{loadError}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="projects-page">
      <div className="page-heading">
        <div>
          <h1>Project Tracker</h1>
          <p>Manage your practical projects and track their progress.</p>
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
          <strong>{inProgressProjects}</strong>
        </div>
      </div>

      <div className="projects-layout">
        <div className="project-list">
          <h3>Your Projects</h3>

          {projects.map((project) => {
            const percentage = getProjectProgress(project);
            const status = getProjectData(project.id).status;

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

                <span className="project-status-text">{status}</span>
              </button>
            );
          })}
        </div>

        <div className="project-detail">
          <div className="project-detail-heading">
            <div>
              <span className="project-stage-label">{activeProject.stage}</span>

              <h2>{activeProject.title}</h2>
              <p>{activeProject.description}</p>
            </div>

            <div className="project-percentage">
              <strong>{getProjectProgress(activeProject)}%</strong>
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
            <p>Mark each milestone when you finish it.</p>

            {activeProject.milestones.map((milestone, index) => {
              const isCompleted = activeMilestones.includes(index);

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
                    onChange={() => toggleMilestone(activeProject.id, index)}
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

          <p className="project-save-message">{saveMessage}</p>
        </div>
      </div>
    </div>
  );
}
