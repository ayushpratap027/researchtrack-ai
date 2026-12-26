
import { supabase } from "./supabase";

export type JournalCategory =
  | "Research Idea"
  | "Experiment"
  | "Learning"
  | "Meeting"
  | "Problem";

export interface JournalEntry {
  id: string;
  title: string;
  category: JournalCategory;
  date: string;
  content: string;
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

// Fetch all journal entries belonging to the logged-in user.
export async function getJournalEntries(): Promise<JournalEntry[]> {
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("journal_entries")
    .select("id, title, category, entry_date, content")
    .eq("user_id", userId)
    .order("entry_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data || []).map((entry) => ({
    id: entry.id,
    title: entry.title,
    category: entry.category as JournalCategory,
    date: entry.entry_date,
    content: entry.content || "",
  }));
}

// Add a new journal entry.
export async function addJournalEntry(
  entry: Omit<JournalEntry, "id">
): Promise<JournalEntry> {
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("journal_entries")
    .insert({
      user_id: userId,
      title: entry.title,
      category: entry.category,
      entry_date: entry.date,
      content: entry.content,
    })
    .select("id, title, category, entry_date, content")
    .single();

  if (error) throw error;

  return {
    id: data.id,
    title: data.title,
    category: data.category as JournalCategory,
    date: data.entry_date,
    content: data.content || "",
  };
}

// Delete a journal entry.
export async function deleteJournalEntry(
  entryId: string
): Promise<void> {
  const userId = await getUserId();

  const { error } = await supabase
    .from("journal_entries")
    .delete()
    .eq("id", entryId)
    .eq("user_id", userId);

  if (error) throw error;
}
