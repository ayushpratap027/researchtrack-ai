
import { supabase } from "./supabase";

export type ProjectStatus =
  | "Not Started"
  | "In Progress"
  | "Completed"
  | "On Hold";

export interface ProjectProgress {
  status: ProjectStatus;
  completedMilestones: number[];
  notes: string;
}

// Always create a NEW object and a NEW array.
function createDefaultProjectProgress(): ProjectProgress {
  return {
    status: "Not Started",
    completedMilestones: [],
    notes: "",
  };
}

async function getUserId(): Promise<string> {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("You must be logged in.");
  }

  return user.id;
}

export async function getAllProjectProgress(): Promise<
  Record<number, ProjectProgress>
> {
  const userId = await getUserId();

  const [projectsResult, milestonesResult] = await Promise.all([
    supabase
      .from("user_projects")
      .select("project_id, status, notes")
      .eq("user_id", userId),

    supabase
      .from("project_milestones")
      .select("project_id, milestone_index, is_completed")
      .eq("user_id", userId),
  ]);

  if (projectsResult.error) throw projectsResult.error;
  if (milestonesResult.error) throw milestonesResult.error;

  const result: Record<number, ProjectProgress> = {};

  // Load project status and notes.
  for (const project of projectsResult.data || []) {
    result[project.project_id] = {
      status: project.status as ProjectStatus,
      completedMilestones: [],
      notes: project.notes || "",
    };
  }

  // Load completed milestones.
  for (const milestone of milestonesResult.data || []) {
    const projectId = milestone.project_id;
    const milestoneIndex = milestone.milestone_index;

    if (!result[projectId]) {
      result[projectId] = createDefaultProjectProgress();
    }

    if (
      milestone.is_completed &&
      Number.isInteger(milestoneIndex) &&
      milestoneIndex >= 0
    ) {
      // Set prevents duplicate milestone indexes.
      const completed = new Set(
        result[projectId].completedMilestones
      );

      completed.add(milestoneIndex);

      result[projectId].completedMilestones = Array.from(completed);
    }
  }

  return result;
}

export async function saveProjectProgress(
  projectId: number,
  progress: Pick<ProjectProgress, "status" | "notes">
): Promise<void> {
  const userId = await getUserId();

  const { error } = await supabase
    .from("user_projects")
    .upsert(
      {
        user_id: userId,
        project_id: projectId,
        status: progress.status,
        notes: progress.notes,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "user_id,project_id",
      }
    );

  if (error) throw error;
}

export async function saveProjectMilestone(
  projectId: number,
  milestoneIndex: number,
  isCompleted: boolean
): Promise<void> {
  const userId = await getUserId();

  if (!Number.isInteger(milestoneIndex) || milestoneIndex < 0) {
    throw new Error("Invalid milestone index.");
  }

  // Ensure the parent project exists before saving its milestone.
  const { error: projectError } = await supabase
    .from("user_projects")
    .upsert(
      {
        user_id: userId,
        project_id: projectId,
      },
      {
        onConflict: "user_id,project_id",
        ignoreDuplicates: true,
      }
    );

  if (projectError) throw projectError;

  const { error } = await supabase
    .from("project_milestones")
    .upsert(
      {
        user_id: userId,
        project_id: projectId,
        milestone_index: milestoneIndex,
        is_completed: isCompleted,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "user_id,project_id,milestone_index",
      }
    );

  if (error) throw error;
}
