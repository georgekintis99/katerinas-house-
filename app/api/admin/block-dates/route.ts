import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

function checkAuth(req: Request) {
  const token = req.headers.get("x-admin-token")
  return token === process.env.ADMIN_SECRET
}

export async function GET(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { data, error } = await supabaseAdmin
    .from("blocked_dates")
    .select("*")
    .order("start_date", { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ blockedDates: data })
}

export async function POST(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { startDate, endDate, reason } = await req.json()
  const { data, error } = await supabaseAdmin
    .from("blocked_dates")
    .insert({ start_date: startDate, end_date: endDate, reason, source: "manual" })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ blockedDate: data }, { status: 201 })
}

export async function DELETE(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await req.json()
  const { error } = await supabaseAdmin.from("blocked_dates").delete().eq("id", id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
