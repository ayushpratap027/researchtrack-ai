
import { supabase } from "./supabase";
import type { TaskStatus } from "./taskService";

export interface DashboardData {
  taskStatuses: Record<string, TaskStatus>;
  completedProjects: number;
  totalProjects: number;
  researchIdeas: number;
}

export async function getDashboardData(): Promise<DashboardData> {
  const [tasksResult, projectsResult, journalResult] =
    await Promise.all([
      supabase
        .from("task_progress")
        .select("task_id, status"),

      supabase
        .from("user_projects")
        .select("project_id, status"),

      supabase
        .from("journal_entries")
        .select("id", { count: "exact", head: true })
        .eq("category", "Research Idea"),
    ]);

  if (tasksResult.error) throw tasksResult.error;
  if (projectsResult.error) throw projectsResult.error;
  if (journalResult.error) throw journalResult.error;

  const taskStatuses: Record<string, TaskStatus> = {};

  for (const task of tasksResult.data || []) {
    taskStatuses[task.task_id] = task.status as TaskStatus;
  }

  const completedProjects = (projectsResult.data || []).filter(
    (project) => project.status === "Completed"
  ).length;

  return {
    taskStatuses,
    completedProjects,
    totalProjects: 7,
    researchIdeas: journalResult.count || 0,
  };
}
