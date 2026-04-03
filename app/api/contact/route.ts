import { NextResponse } from "next/server"
import { resend, OWNER_EMAIL, FROM_EMAIL, OWNER_NAME } from "@/lib/resend"
import { supabaseAdmin } from "@/lib/supabase"

export async function POST(req: Request) {
  try {
    const { name, email, phone, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Save to Supabase
    try {
      await supabaseAdmin.from("contact_submissions").insert({
        name,
        email,
        phone: phone || null,
        message,
        read: false,
      })
    } catch {
      // Non-fatal if Supabase not configured
    }

    // Email owner
    await resend.emails.send({
      from: `${OWNER_NAME} <${FROM_EMAIL}>`,
      to: OWNER_EMAIL,
      replyTo: email,
      subject: `New Enquiry from ${name} — Katerina's House`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; color: #2C2C2C;">
          <h2 style="font-weight: 400;">New Website Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ""}
          <div style="background: #F5EFE0; padding: 16px; margin-top: 16px; border-left: 3px solid #5C6B3A;">
            <p style="margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="color: #888; font-size: 12px; margin-top: 20px;">Sent via katerinashouse.com contact form</p>
        </div>
      `,
    })

    // Auto-reply to guest
    await resend.emails.send({
      from: `${OWNER_NAME} <${FROM_EMAIL}>`,
      to: email,
      subject: "We received your message — Katerina's House",
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; color: #2C2C2C;">
          <div style="background: #5C6B3A; padding: 24px; text-align: center;">
            <h2 style="color: white; font-weight: 300; margin: 0;">Message Received</h2>
          </div>
          <div style="padding: 24px;">
            <p>Hi ${name},</p>
            <p>Thank you for your message! We'll get back to you as soon as possible — usually within a few hours.</p>
            <p>In the meantime, you're welcome to reach us directly:</p>
            <p>📱 WhatsApp: <a href="https://wa.me/306976935469">+30 6976 935 469</a></p>
            <p>Katerina's House Team</p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Contact form error:", err)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
