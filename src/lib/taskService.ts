
import { supabase } from "./supabase";

export type TaskStatus =
  | "Not Started"
  | "In Progress"
  | "Completed"
  | "Needs Revision";

export interface TaskComment {
  id: string;
  text: string;
  date: string;
}

export interface TaskRecord {
  status: TaskStatus;
  startDate: string;
  completionDate: string;
  notes: string;
  comments: TaskComment[];
}

const defaultTaskRecord: TaskRecord = {
  status: "Not Started",
  startDate: "",
  completionDate: "",
  notes: "",
  comments: [],
};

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

export async function getTaskRecord(
  taskId: string
): Promise<TaskRecord> {
  const userId = await getUserId();

  const [progressResult, commentsResult] = await Promise.all([
    supabase
      .from("task_progress")
      .select("status, start_date, completion_date, notes")
      .eq("user_id", userId)
      .eq("task_id", taskId)
      .maybeSingle(),

    supabase
      .from("task_comments")
      .select("id, comment_text, created_at")
      .eq("user_id", userId)
      .eq("task_id", taskId)
      .order("created_at", { ascending: true }),
  ]);

  if (progressResult.error) {
    throw progressResult.error;
  }

  if (commentsResult.error) {
    throw commentsResult.error;
  }

  const progress = progressResult.data;

  return {
    status: (progress?.status || "Not Started") as TaskStatus,
    startDate: progress?.start_date || "",
    completionDate: progress?.completion_date || "",
    notes: progress?.notes || "",
    comments: (commentsResult.data || []).map((comment) => ({
      id: comment.id,
      text: comment.comment_text,
      date: comment.created_at,
    })),
  };
}

export async function saveTaskRecord(
  taskId: string,
  record: Omit<TaskRecord, "comments">
): Promise<void> {
  const userId = await getUserId();

  const { error } = await supabase
    .from("task_progress")
    .upsert(
      {
        user_id: userId,
        task_id: taskId,
        status: record.status,
        start_date: record.startDate || null,
        completion_date: record.completionDate || null,
        notes: record.notes,
        updated_at: new Date().toISOString(),
      },
      {
        onConflict: "user_id,task_id",
      }
    );

  if (error) {
    throw error;
  }
}

export async function addTaskComment(
  taskId: string,
  commentText: string
): Promise<TaskComment> {
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("task_comments")
    .insert({
      user_id: userId,
      task_id: taskId,
      comment_text: commentText,
    })
    .select("id, comment_text, created_at")
    .single();

  if (error) {
    throw error;
  }

  return {
    id: data.id,
    text: data.comment_text,
    date: data.created_at,
  };
}

export async function deleteTaskComment(
  commentId: string
): Promise<void> {
  const userId = await getUserId();

  const { error } = await supabase
    .from("task_comments")
    .delete()
    .eq("id", commentId)
    .eq("user_id", userId);

  if (error) {
    throw error;
  }
}

export async function getAllTaskProgress(): Promise<
  Record<string, TaskStatus>
> {
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("task_progress")
    .select("task_id, status")
    .eq("user_id", userId);

  if (error) {
    throw error;
  }

  const result: Record<string, TaskStatus> = {};

  for (const row of data || []) {
    result[row.task_id] = row.status as TaskStatus;
  }

  return result;
}

export { defaultTaskRecord };
