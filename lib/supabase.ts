import { createClient } from '@supabase/supabase-js'

// Validate that the URL looks like a real Supabase URL
function isValidUrl(url: string | undefined): boolean {
  if (!url) return false
  try {
    const u = new URL(url)
    return u.protocol === 'https:' || u.protocol === 'http:'
  } catch {
    return false
  }
}

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const rawAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const rawServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

const supabaseUrl = isValidUrl(rawUrl) ? rawUrl! : 'https://placeholder.supabase.co'
const supabaseAnonKey = (rawAnonKey && rawAnonKey.length > 20) ? rawAnonKey : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.placeholder'
const supabaseServiceKey = (rawServiceKey && rawServiceKey.length > 20) ? rawServiceKey : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.placeholder'

// Client-side client (uses anon key)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client (uses service role key — only use in API routes/server components)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

export type Booking = {
  id: string
  created_at: string
  guest_name: string
  guest_email: string
  guest_phone: string
  check_in: string
  check_out: string
  guests: number
  nights: number
  total_amount: number
  deposit_amount: number
  payment_type: 'deposit' | 'full'
  status: 'pending' | 'confirmed' | 'cancelled'
  stripe_session_id?: string
  notes?: string
}

export type BlockedDate = {
  id: string
  created_at: string
  start_date: string
  end_date: string
  reason?: string
  source: 'manual' | 'airbnb' | 'booking_com'
}

export type ContactSubmission = {
  id: string
  created_at: string
  name: string
  email: string
  phone?: string
  message: string
  read: boolean
}

export type PricingOverride = {
  id: string
  created_at: string
  start_date: string
  end_date: string
  price_per_night: number
  label?: string
}
