import { NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { supabaseAdmin } from "@/lib/supabase"
import { resend, OWNER_EMAIL, FROM_EMAIL, OWNER_NAME } from "@/lib/resend"

export async function POST(req: Request) {
  const body = await req.text()
  const sig = req.headers.get("stripe-signature")!

  let event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    console.error("Webhook signature verification failed:", err)
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object
    const meta = session.metadata!

    // Save booking to Supabase
    try {
      await supabaseAdmin.from("bookings").insert({
        guest_name: meta.guestName,
        guest_email: session.customer_email,
        guest_phone: meta.guestPhone,
        check_in: meta.checkIn,
        check_out: meta.checkOut,
        nights: Number(meta.nights),
        guests: Number(meta.guests),
        payment_type: meta.paymentType,
        total_amount: Number(meta.totalAmount) / 100,
        deposit_amount: Number(meta.depositAmount) / 100,
        status: "confirmed",
        stripe_session_id: session.id,
        notes: meta.notes || null,
      })
    } catch (err) {
      console.error("Failed to save booking to Supabase:", err)
    }

    // Send confirmation email to guest
    try {
      await resend.emails.send({
        from: `${OWNER_NAME} <${FROM_EMAIL}>`,
        to: session.customer_email!,
        subject: `Booking Confirmed — Katerina's House, ${meta.checkIn}`,
        html: `
          <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #2C2C2C;">
            <div style="background: #5C6B3A; padding: 32px; text-align: center;">
              <h1 style="color: white; font-weight: 300; margin: 0; font-size: 28px;">Booking Confirmed</h1>
            </div>
            <div style="padding: 32px;">
              <p>Dear ${meta.guestName},</p>
              <p>Your booking at <strong>Katerina's House</strong> is confirmed! We can't wait to welcome you.</p>
              <div style="background: #F5EFE0; padding: 20px; margin: 24px 0; border-left: 3px solid #5C6B3A;">
                <h3 style="margin: 0 0 12px; font-weight: 400;">Booking Details</h3>
                <p style="margin: 4px 0;"><strong>Check-in:</strong> ${meta.checkIn}</p>
                <p style="margin: 4px 0;"><strong>Check-out:</strong> ${meta.checkOut}</p>
                <p style="margin: 4px 0;"><strong>Nights:</strong> ${meta.nights}</p>
                <p style="margin: 4px 0;"><strong>Guests:</strong> ${meta.guests}</p>
                <p style="margin: 4px 0;"><strong>Payment:</strong> ${meta.paymentType === "deposit" ? `Deposit paid — €${Number(meta.depositAmount) / 100} (remainder due on arrival)` : "Paid in full"}</p>
              </div>
              <p>We will be in touch with check-in instructions closer to your arrival date.</p>
              <p>If you have any questions in the meantime, don't hesitate to reach out:</p>
              <p>📱 WhatsApp: <a href="https://wa.me/306976935469">+30 6976 935 469</a></p>
              <p>📧 Email: <a href="mailto:${OWNER_EMAIL}">${OWNER_EMAIL}</a></p>
              <p style="margin-top: 32px;">See you in Kalamata!<br/>Katerina's House Team</p>
            </div>
          </div>
        `,
      })
    } catch (err) {
      console.error("Failed to send guest confirmation email:", err)
    }

    // Notify owner
    try {
      await resend.emails.send({
        from: `Booking System <${FROM_EMAIL}>`,
        to: OWNER_EMAIL,
        subject: `New Booking — ${meta.guestName} · ${meta.checkIn}`,
        html: `
          <p><strong>New booking received!</strong></p>
          <ul>
            <li>Guest: ${meta.guestName}</li>
            <li>Email: ${session.customer_email}</li>
            <li>Phone: ${meta.guestPhone}</li>
            <li>Check-in: ${meta.checkIn}</li>
            <li>Check-out: ${meta.checkOut}</li>
            <li>Nights: ${meta.nights} · Guests: ${meta.guests}</li>
            <li>Payment type: ${meta.paymentType}</li>
            <li>Notes: ${meta.notes || "None"}</li>
          </ul>
        `,
      })
    } catch (err) {
      console.error("Failed to send owner notification:", err)
    }
  }

  return NextResponse.json({ received: true })
}
