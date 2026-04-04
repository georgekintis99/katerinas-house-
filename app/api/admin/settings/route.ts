import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

function checkAuth(req: Request) {
  const token = req.headers.get("x-admin-token")
  return token === process.env.ADMIN_SECRET
}

export async function GET(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { data } = await supabaseAdmin.from("site_settings").select("*")
  const settings: Record<string, string> = {}
  for (const row of (data || [])) settings[row.key] = row.value
  return NextResponse.json({ settings })
}

export async function POST(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const body = await req.json()
  const pairs: { key: string; value: string }[] = Object.entries(body).map(([key, value]) => ({
    key,
    value: String(value),
  }))
  await supabaseAdmin.from("site_settings").upsert(pairs)
  return NextResponse.json({ ok: true })
}
