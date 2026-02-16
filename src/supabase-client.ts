import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAPIKey = import.meta.env.VITE_SUPABASE_API_KEY

if (!supabaseUrl || !supabaseAPIKey) {
  console.error("🚨 DATABASE ERROR: Vite can't see your .env variables!")
  console.log("Make sure your .env file is in the root and variables start with VITE_")
} else {
  console.log("✅ Force Link Established: Supabase credentials loaded.")
}

export const supabase = createClient(supabaseUrl, supabaseAPIKey)