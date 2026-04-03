import { NextResponse } from "next/server"
import { fetchICal } from "@/lib/ical"
import { supabaseAdmin } from "@/lib/supabase"

export const revalidate = 1800 // 30 min cache

export async function GET() {
  try {
    const airbnbIcalUrl = process.env.AIRBNB_ICAL_URL
    const bookingComIcalUrl = process.env.BOOKING_COM_ICAL_URL

    // Fetch iCal feeds in parallel
    const [airbnbPeriods, bookingComPeriods] = await Promise.all([
      airbnbIcalUrl ? fetchICal(airbnbIcalUrl, "airbnb") : Promise.resolve([]),
      bookingComIcalUrl ? fetchICal(bookingComIcalUrl, "booking_com") : Promise.resolve([]),
    ])

    // Fetch manually blocked dates from Supabase
    let manualBlocks: { start_date: string; end_date: string }[] = []
    try {
      const { data } = await supabaseAdmin
        .from("blocked_dates")
        .select("start_date, end_date")
        .gte("end_date", new Date().toISOString().split("T")[0])
      manualBlocks = data || []
    } catch {
      // Supabase not configured — skip manual blocks
    }

    const blockedPeriods = [
      ...airbnbPeriods.map((p) => ({ start: p.start, end: p.end, source: p.source })),
      ...bookingComPeriods.map((p) => ({ start: p.start, end: p.end, source: p.source })),
      ...manualBlocks.map((b) => ({
        start: b.start_date,
        end: b.end_date,
        source: "manual" as const,
      })),
    ]

    return NextResponse.json({ blockedPeriods }, { status: 200 })
  } catch (err) {
    console.error("Availability error:", err)
    return NextResponse.json({ blockedPeriods: [] }, { status: 200 })
  }
}
