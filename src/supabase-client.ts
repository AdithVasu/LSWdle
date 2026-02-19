import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAPIKey = import.meta.env.VITE_SUPABASE_API_KEY

if (!supabaseUrl || !supabaseAPIKey) {
  console.error("Vite can't see your .env variables!")
  
} else {
  console.log("Supabase credentials loaded.")
}

export const supabase = createClient(supabaseUrl, supabaseAPIKey)