import { createClient } from "@supabase/supabase-js";

// Supabase project credentials
const supabaseUrl = "https://uimhgyyiiofambsgzbmh.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpbWhneXlpaW9mYW1ic2d6Ym1oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM2NjY4NjYsImV4cCI6MjA4OTI0Mjg2Nn0.HMWJC8x2Nodq0PUN_UrbceKpEZLZcUrJ7a98-GneyPQ";

// Shared Supabase client used across the application
export const supabase = createClient(supabaseUrl, supabaseKey);