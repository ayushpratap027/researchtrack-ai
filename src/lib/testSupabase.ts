import { supabase } from "./supabase";

async function testConnection() {
  const { data, error } = await supabase
    .from("nonexistent_test_table")
    .select("*");

  console.log("Data:", data);
  console.log("Error:", error);
}

testConnection();