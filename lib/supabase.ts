import { createClient } from '@supabase/supabase-js'

export type Guest = {
  id: string
  name: string
  email: string | null
  invited: boolean
  attending: boolean | null
  guest_count: number | null
  meal_choice: string | null
  message: string | null
  song_request: string | null
  created_at: string
}

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnon)

// Server-only client with full permissions
export function supabaseAdmin() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  )
}
