import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"
import { property } from "@/lib/mockData"

export async function GET(req: Request) {
  const url = new URL(req.url)
  const checkIn = url.searchParams.get("checkIn")
  const checkOut = url.searchParams.get("checkOut")

  if (!checkIn || !checkOut) {
    return NextResponse.json({ error: "Missing dates" }, { status: 400 })
  }

  const { data: overrides } = await supabaseAdmin
    .from("pricing_overrides")
    .select("*")
    .lte("start_date", checkOut)
    .gte("end_date", checkIn)

  const parseLocal = (s: string) => {
    const [y, m, d] = s.split("-").map(Number)
    return new Date(y, m - 1, d)
  }

  // Build per-night array
  const nights: { date: string; price: number; label?: string }[] = []
  const current = parseLocal(checkIn)
  const endDate = parseLocal(checkOut)

  while (current < endDate) {
    const dateStr = [
      current.getFullYear(),
      String(current.getMonth() + 1).padStart(2, "0"),
      String(current.getDate()).padStart(2, "0"),
    ].join("-")

    const override = overrides?.find(o => dateStr >= o.start_date && dateStr < o.end_date)
    nights.push({
      date: dateStr,
      price: override ? override.price_per_night : property.pricePerNight,
      label: override?.label ?? undefined,
    })
    current.setDate(current.getDate() + 1)
  }

  // Group consecutive same-price nights into breakdown segments
  const breakdown: { pricePerNight: number; nights: number; subtotal: number; label?: string }[] = []
  for (const night of nights) {
    const last = breakdown[breakdown.length - 1]
    if (last && last.pricePerNight === night.price && last.label === night.label) {
      last.nights++
      last.subtotal += night.price
    } else {
      breakdown.push({ pricePerNight: night.price, nights: 1, subtotal: night.price, label: night.label })
    }
  }

  const totalAccommodation = nights.reduce((s, n) => s + n.price, 0)

  return NextResponse.json({
    nights: nights.length,
    breakdown,
    totalAccommodation,
    cleaningFee: property.cleaningFee,
    totalAmount: totalAccommodation + property.cleaningFee,
    depositAmount: property.deposit,
  })
}
