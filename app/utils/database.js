import { createClient } from "@supabase/supabase-js";
const supabase = createClient(
    "https://ujbwjdvztknuemmdchzx.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVqYndqZHZ6dGtudWVtbWRjaHp4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1NzI2MDEsImV4cCI6MjA3MzE0ODYwMX0.fDfVb9DZSyv2UGOP8_I8_dFMu7yMgYLcIW5yp93FTDs"
)
export default supabase