
import { useEffect, useState } from "react";
import {
  CalendarDays,
  MessageSquare,
  StickyNote,
  Save,
  Plus,
} from "lucide-react";

interface Comment {
  id: string;
  text: string;
  date: string;
}

interface TaskRecord {
  status: string;
  startDate: string;
  completionDate: string;
  notes: string;
  comments: Comment[];
}

interface TaskDetailsProps {
  taskId: string;
  taskTitle: string;
}

const STORAGE_PREFIX = "researchtrack-task-details-";

const emptyRecord: TaskRecord = {
  status: "Not Started",
  startDate: "",
  completionDate: "",
  notes: "",
  comments: [],
};

function getToday(): string {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .slice(0, 10);
}

export default function TaskDetails({
  taskId,
  taskTitle,
}: TaskDetailsProps) {
  const [record, setRecord] = useState<TaskRecord>(emptyRecord);
  const [newComment, setNewComment] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    setLoaded(false);

    try {
      const saved = localStorage.getItem(
        STORAGE_PREFIX + taskId
      );

      if (saved) {
        setRecord({
          ...emptyRecord,
          ...JSON.parse(saved),
        });
      } else {
        setRecord(emptyRecord);
      }
    } catch (error) {
      console.error("Could not load task details:", error);
      setRecord(emptyRecord);
    }

    setLoaded(true);
    setSavedMessage("");
  }, [taskId]);

  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      STORAGE_PREFIX + taskId,
      JSON.stringify(record)
    );

    setSavedMessage("Saved automatically");
  }, [record, taskId, loaded]);

  function updateField(
    field: keyof TaskRecord,
    value: string
  ) {
    setRecord((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function changeStatus(status: string) {
    setRecord((previous) => ({
      ...previous,
      status,
      completionDate:
        status === "Completed"
          ? previous.completionDate || getToday()
          : previous.completionDate,
      startDate:
        status !== "Not Started"
          ? previous.startDate || getToday()
          : previous.startDate,
    }));
  }

  function addComment() {
    const trimmedComment = newComment.trim();

    if (!trimmedComment) return;

    const comment: Comment = {
      id: `${Date.now()}`,
      text: trimmedComment,
      date: getToday(),
    };

    setRecord((previous) => ({
      ...previous,
      comments: [...previous.comments, comment],
    }));

    setNewComment("");
  }

  function deleteComment(commentId: string) {
    setRecord((previous) => ({
      ...previous,
      comments: previous.comments.filter(
        (comment) => comment.id !== commentId
      ),
    }));
  }

  return (
    <div className="task-details-panel">
      <div className="task-details-heading">
        <div>
          <span className="task-details-eyebrow">
            PERSONAL TASK RECORD
          </span>
          <h3>{taskTitle}</h3>
          <p>
            Record your progress, observations and learning.
          </p>
        </div>

        <div className="task-save-indicator">
          <Save size={15} />
          <span>{savedMessage || "Ready"}</span>
        </div>
      </div>

      <section className="task-detail-section">
        <h4>Task status</h4>

        <select
          value={record.status}
          onChange={(event) =>
            changeStatus(event.target.value)
          }
          className="task-status-select"
        >
          <option value="Not Started">Not Started</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
          <option value="Needs Revision">Needs Revision</option>
        </select>
      </section>

      <section className="task-detail-section">
        <div className="task-detail-section-title">
          <CalendarDays size={17} />
          <h4>Task dates</h4>
        </div>

        <div className="task-date-grid">
          <label>
            <span>Start date</span>
            <input
              type="date"
              value={record.startDate}
              onChange={(event) =>
                updateField("startDate", event.target.value)
              }
            />
          </label>

          <label>
            <span>Completion date</span>
            <input
              type="date"
              value={record.completionDate}
              onChange={(event) =>
                updateField(
                  "completionDate",
                  event.target.value
                )
              }
            />
          </label>
        </div>
      </section>

      <section className="task-detail-section">
        <div className="task-detail-section-title">
          <StickyNote size={17} />
          <h4>My learning notes</h4>
        </div>

        <textarea
          className="task-notes-input"
          value={record.notes}
          onChange={(event) =>
            updateField("notes", event.target.value)
          }
          placeholder="Write what you learned, important concepts, doubts, code observations, mistakes, or things to revise..."
          rows={6}
        />
      </section>

      <section className="task-detail-section">
        <div className="task-detail-section-title">
          <MessageSquare size={17} />
          <h4>Comments and observations</h4>
          <span className="task-comment-count">
            {record.comments.length}
          </span>
        </div>

        <div className="task-comment-input-row">
          <input
            type="text"
            value={newComment}
            onChange={(event) =>
              setNewComment(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") addComment();
            }}
            placeholder="Add a comment or observation..."
          />

          <button
            type="button"
            onClick={addComment}
            disabled={!newComment.trim()}
            aria-label="Add comment"
          >
            <Plus size={17} />
            Add
          </button>
        </div>

        <div className="task-comments-list">
          {record.comments.length === 0 ? (
            <p className="task-no-comments">
              No comments yet. Add your first observation above.
            </p>
          ) : (
            record.comments.map((comment) => (
              <div
                className="task-comment"
                key={comment.id}
              >
                <div className="task-comment-content">
                  <p>{comment.text}</p>
                  <span>{comment.date}</span>
                </div>

                <button
                  type="button"
                  onClick={() => deleteComment(comment.id)}
                  aria-label="Delete comment"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      <p className="task-storage-note">
        Your task details are saved automatically in this browser.
      </p>
    </div>
  );
}
