
import { useEffect, useState } from "react";
import {
  getJournalEntries,
  addJournalEntry,
  deleteJournalEntry,
  type JournalEntry,
  type JournalCategory,
} from "../lib/journalService";

export default function Journal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<JournalCategory>("Learning");

  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [content, setContent] = useState("");

  const [selectedEntry, setSelectedEntry] =
    useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(
    "Loading journal entries..."
  );

  // Load journal entries from Supabase.
  useEffect(() => {
    let active = true;

    async function loadEntries() {
      try {
        const data = await getJournalEntries();

        if (active) {
          setEntries(data);
          setMessage("Your journal is synced with your account.");
        }
      } catch (error) {
        console.error("Unable to load journal entries:", error);

        if (active) {
          setMessage(
            "Unable to load journal entries. Please refresh the page."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadEntries();

    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setTitle("");
    setCategory("Learning");
    setDate(new Date().toISOString().slice(0, 10));
    setContent("");
  };

  // Save a new journal entry to Supabase.
  const addEntry = async () => {
    if (!title.trim() || !content.trim()) {
      alert("Please enter both a title and journal content.");
      return;
    }

    if (saving) return;

    setSaving(true);
    setMessage("Saving journal entry...");

    try {
      const newEntry = await addJournalEntry({
        title: title.trim(),
        category,
        date,
        content: content.trim(),
      });

      setEntries((previous) =>
        [newEntry, ...previous].sort((a, b) =>
          b.date.localeCompare(a.date)
        )
      );

      setSelectedEntry(newEntry.id);
      resetForm();

      setMessage("Journal entry saved successfully.");
    } catch (error) {
      console.error("Unable to save journal entry:", error);
      setMessage(
        "Unable to save entry. Please check your connection and try again."
      );
      alert("Unable to save journal entry. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Delete an entry from Supabase.
  const deleteEntry = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this journal entry?"
    );

    if (!confirmed) return;

    setMessage("Deleting journal entry...");

    try {
      await deleteJournalEntry(id);

      setEntries((previous) =>
        previous.filter((entry) => entry.id !== id)
      );

      if (selectedEntry === id) {
        setSelectedEntry(null);
      }

      setMessage("Journal entry deleted successfully.");
    } catch (error) {
      console.error("Unable to delete journal entry:", error);
      setMessage(
        "Unable to delete entry. Please try again."
      );
      alert("Unable to delete journal entry. Please try again.");
    }
  };

  const selected = entries.find(
    (entry) => entry.id === selectedEntry
  );

  if (loading) {
    return (
      <div className="journal-page">
        <div className="page-heading">
          <div>
            <h1>Research Journal</h1>
            <p>Loading your journal from Supabase...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="journal-page">
      <div className="page-heading">
        <div>
          <h1>Research Journal</h1>
          <p>
            Record your research ideas, experiments, observations,
            and learning.
          </p>
        </div>
      </div>

      <div className="journal-summary">
        <div className="journal-summary-card">
          <span>Total Entries</span>
          <strong>{entries.length}</strong>
        </div>

        <div className="journal-summary-card">
          <span>Research Ideas</span>
          <strong>
            {
              entries.filter(
                (entry) => entry.category === "Research Idea"
              ).length
            }
          </strong>
        </div>

        <div className="journal-summary-card">
          <span>Experiments</span>
          <strong>
            {
              entries.filter(
                (entry) => entry.category === "Experiment"
              ).length
            }
          </strong>
        </div>
      </div>

      <div className="journal-layout">
        <div className="journal-editor">
          <h2>New Journal Entry</h2>

          <p className="journal-description">
            Write down what you worked on and what you learned.
          </p>

          <div className="journal-field">
            <label htmlFor="journal-title">Title</label>

            <input
              id="journal-title"
              type="text"
              placeholder="e.g. Understanding LoRA fine-tuning"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
            />
          </div>

          <div className="journal-form-row">
            <div className="journal-field">
              <label htmlFor="journal-category">
                Category
              </label>

              <select
                id="journal-category"
                value={category}
                onChange={(event) =>
                  setCategory(
                    event.target.value as JournalCategory
                  )
                }
              >
                <option>Research Idea</option>
                <option>Experiment</option>
                <option>Learning</option>
                <option>Meeting</option>
                <option>Problem</option>
              </select>
            </div>

            <div className="journal-field">
              <label htmlFor="journal-date">Date</label>

              <input
                id="journal-date"
                type="date"
                value={date}
                onChange={(event) =>
                  setDate(event.target.value)
                }
              />
            </div>
          </div>

          <div className="journal-field">
            <label htmlFor="journal-content">
              Your Entry
            </label>

            <textarea
              id="journal-content"
              rows={10}
              placeholder="What did you work on today? What did you discover? What problems did you face? What will you do next?"
              value={content}
              onChange={(event) =>
                setContent(event.target.value)
              }
            />
          </div>

          <button
            className="journal-add-button"
            onClick={addEntry}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Journal Entry"}
          </button>

          <p className="journal-save-note">
            {message}
          </p>
        </div>

        <div className="journal-history">
          <h2>Previous Entries</h2>

          {entries.length === 0 ? (
            <div className="journal-empty">
              <h3>No entries yet</h3>
              <p>
                Your saved research notes will appear here.
              </p>
            </div>
          ) : (
            <div className="journal-entry-list">
              {entries.map((entry) => (
                <button
                  key={entry.id}
                  className={`journal-entry-item ${
                    selectedEntry === entry.id ? "selected" : ""
                  }`}
                  onClick={() =>
                    setSelectedEntry(entry.id)
                  }
                >
                  <div className="journal-entry-meta">
                    <span>{entry.category}</span>
                    <time>{entry.date}</time>
                  </div>

                  <h3>{entry.title}</h3>

                  <p>
                    {entry.content.length > 100
                      ? `${entry.content.slice(0, 100)}...`
                      : entry.content}
                  </p>
                </button>
              ))}
            </div>
          )}

          {selected && (
            <div className="journal-selected-entry">
              <div className="journal-entry-meta">
                <span>{selected.category}</span>
                <time>{selected.date}</time>
              </div>

              <h3>{selected.title}</h3>

              <p className="journal-full-content">
                {selected.content}
              </p>

              <button
                className="journal-delete-button"
                onClick={() => deleteEntry(selected.id)}
              >
                Delete Entry
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
