import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

function checkAuth(req: Request) {
  return req.headers.get("x-admin-token") === process.env.ADMIN_SECRET
}

export async function GET(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { data, error } = await supabaseAdmin
    .from("pricing_overrides")
    .select("*")
    .order("start_date", { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ pricingOverrides: data })
}

export async function POST(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { startDate, endDate, pricePerNight, label } = await req.json()
  const { data, error } = await supabaseAdmin
    .from("pricing_overrides")
    .insert({ start_date: startDate, end_date: endDate, price_per_night: pricePerNight, label: label || null })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ pricingOverride: data }, { status: 201 })
}

export async function DELETE(req: Request) {
  if (!checkAuth(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await req.json()
  const { error } = await supabaseAdmin.from("pricing_overrides").delete().eq("id", id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
