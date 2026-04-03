import { NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      guestName,
      guestEmail,
      guestPhone,
      checkIn,
      checkOut,
      nights,
      guests,
      paymentType,
      totalAmount,
      depositAmount,
      stripeSessionId,
      notes,
    } = body

    const { data, error } = await supabaseAdmin.from("bookings").insert({
      guest_name: guestName,
      guest_email: guestEmail,
      guest_phone: guestPhone,
      check_in: checkIn,
      check_out: checkOut,
      nights,
      guests,
      payment_type: paymentType,
      total_amount: totalAmount / 100,
      deposit_amount: depositAmount / 100,
      status: "pending",
      stripe_session_id: stripeSessionId,
      notes,
    }).select().single()

    if (error) throw error

    return NextResponse.json({ booking: data }, { status: 201 })
  } catch (err) {
    console.error("Booking creation error:", err)
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
  }
}

export async function GET(req: Request) {
  // Admin use only — protected by checking admin token
  const token = req.headers.get("x-admin-token")

  if (token !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { data, error } = await supabaseAdmin
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) throw error
    return NextResponse.json({ bookings: data })
  } catch {
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 })
  }
}
