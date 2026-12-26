
import { useEffect, useState } from "react";

import {
  CalendarDays,
  MessageSquare,
  StickyNote,
  Plus,
  Trash2,
  Cloud,
  LoaderCircle,
} from "lucide-react";

import {
  getTaskRecord,
  saveTaskRecord,
  addTaskComment,
  deleteTaskComment,
  defaultTaskRecord,
  type TaskRecord,
  type TaskStatus,
} from "../lib/taskService";

interface TaskDetailsProps {
  taskId: string;
  taskTitle: string;
}

export default function TaskDetails({
  taskId,
  taskTitle,
}: TaskDetailsProps) {
  const [record, setRecord] =
    useState<TaskRecord>(defaultTaskRecord);

  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Load task data from Supabase.
  useEffect(() => {
    let active = true;

    async function loadTask() {
      setLoading(true);
      setError("");

      try {
        const data = await getTaskRecord(taskId);

        if (active) {
          setRecord(data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load task details."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadTask();

    return () => {
      active = false;
    };
  }, [taskId]);

  // Automatically save task details.
  useEffect(() => {
    if (loading || error) return;

    const timeout = window.setTimeout(async () => {
      setSaving(true);

      try {
        await saveTaskRecord(taskId, record);
        setMessage("Saved to Supabase");
        setError("");
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to save task details."
        );
        setMessage("");
      } finally {
        setSaving(false);
      }
    }, 600);

    return () => window.clearTimeout(timeout);
  }, [record, taskId, loading]);

  function updateStatus(status: TaskStatus) {
    const today = new Date().toISOString().slice(0, 10);

    setRecord((previous) => ({
      ...previous,
      status,
      startDate:
        status !== "Not Started"
          ? previous.startDate || today
          : previous.startDate,
      completionDate:
        status === "Completed"
          ? previous.completionDate || today
          : "",
    }));
  }

  async function handleAddComment() {
    if (!newComment.trim()) return;

    setError("");

    try {
      const comment = await addTaskComment(
        taskId,
        newComment.trim()
      );

      setRecord((previous) => ({
        ...previous,
        comments: [...previous.comments, comment],
      }));

      setNewComment("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to add comment."
      );
    }
  }

  async function handleDeleteComment(id: string) {
    setError("");

    try {
      await deleteTaskComment(id);

      setRecord((previous) => ({
        ...previous,
        comments: previous.comments.filter(
          (comment) => comment.id !== id
        ),
      }));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete comment."
      );
    }
  }

  if (loading) {
    return (
      <div className="task-details-panel">
        <p>Loading task details from Supabase...</p>
      </div>
    );
  }

  return (
    <div className="task-details-panel">
      <div className="task-details-heading">
        <div>
          <h3>Task Details</h3>
          <p>{taskTitle}</p>
        </div>

        <div className="task-save-indicator">
          {saving ? (
            <>
              <LoaderCircle size={14} />
              Saving...
            </>
          ) : (
            <>
              <Cloud size={14} />
              {message || "Connected to Supabase"}
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="auth-error">
          {error}
        </div>
      )}

      <div className="task-detail-section">
        <label htmlFor="task-status">Task Status</label>

        <select
          id="task-status"
          className="task-status-select"
          value={record.status}
          onChange={(event) =>
            updateStatus(event.target.value as TaskStatus)
          }
        >
          <option>Not Started</option>
          <option>In Progress</option>
          <option>Completed</option>
          <option>Needs Revision</option>
        </select>
      </div>

      <div className="task-detail-section">
        <div className="task-details-heading">
          <h4>
            <CalendarDays size={16} />
            Important Dates
          </h4>
        </div>

        <div className="task-date-grid">
          <div>
            <label htmlFor="task-start-date">Start Date</label>
            <input
              id="task-start-date"
              type="date"
              value={record.startDate}
              onChange={(event) =>
                setRecord((previous) => ({
                  ...previous,
                  startDate: event.target.value,
                }))
              }
            />
          </div>

          <div>
            <label htmlFor="task-completion-date">
              Completion Date
            </label>
            <input
              id="task-completion-date"
              type="date"
              value={record.completionDate}
              onChange={(event) =>
                setRecord((previous) => ({
                  ...previous,
                  completionDate: event.target.value,
                }))
              }
            />
          </div>
        </div>
      </div>

      <div className="task-detail-section">
        <h4>
          <StickyNote size={16} />
          Learning Notes
        </h4>

        <textarea
          className="task-notes-input"
          rows={5}
          placeholder="Record what you learned, important concepts, problems, and observations..."
          value={record.notes}
          onChange={(event) =>
            setRecord((previous) => ({
              ...previous,
              notes: event.target.value,
            }))
          }
        />
      </div>

      <div className="task-detail-section">
        <h4>
          <MessageSquare size={16} />
          Comments and Updates
        </h4>

        <div className="task-comment-input-row">
          <input
            type="text"
            className="task-comment-input"
            placeholder="Add an update or comment..."
            value={newComment}
            onChange={(event) =>
              setNewComment(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleAddComment();
              }
            }}
          />

          <button
            type="button"
            onClick={handleAddComment}
            disabled={!newComment.trim()}
          >
            <Plus size={16} />
            Add
          </button>
        </div>

        <div className="task-comments-list">
          {record.comments.length === 0 ? (
            <p className="task-storage-note">
              No comments yet.
            </p>
          ) : (
            record.comments.map((comment) => (
              <div key={comment.id} className="task-comment">
                <div>
                  <p>{comment.text}</p>
                  <span>
                    {new Date(comment.date).toLocaleString()}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleDeleteComment(comment.id)
                  }
                  aria-label="Delete comment"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <p className="task-storage-note">
        Your task details and comments are stored in your
        Supabase account.
      </p>
    </div>
  );
}
