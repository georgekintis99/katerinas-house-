import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

export async function GET() {
  const { data } = await supabaseAdmin.from("site_settings").select("*")
  const map: Record<string, string> = {}
  for (const row of (data || [])) map[row.key] = row.value
  return NextResponse.json({
    minStayNights: parseInt(map.min_stay_nights || "1"),
    weeklyDiscountPct: parseInt(map.weekly_discount_pct || "0"),
    monthlyDiscountPct: parseInt(map.monthly_discount_pct || "0"),
  })
}
