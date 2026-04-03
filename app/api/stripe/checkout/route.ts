import { NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"

export async function POST(req: Request) {
  try {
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
      notes,
    } = await req.json()

    const chargeAmount = paymentType === "deposit" ? depositAmount : totalAmount
    const chargeLabel =
      paymentType === "deposit"
        ? `Deposit — ${nights} nights at Katerina's House`
        : `Full payment — ${nights} nights at Katerina's House`

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: guestEmail,
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: chargeLabel,
              description: `${checkIn} → ${checkOut} · ${guests} guest${guests !== 1 ? "s" : ""}`,
              images: [
                "https://customer-assets.emergentagent.com/job_beach-rental-gr/artifacts/oaoojceu_IMG_3748.jpg",
              ],
            },
            unit_amount: chargeAmount,
          },
          quantity: 1,
        },
      ],
      metadata: {
        guestName,
        guestPhone,
        checkIn,
        checkOut,
        nights: String(nights),
        guests: String(guests),
        paymentType,
        totalAmount: String(totalAmount),
        depositAmount: String(depositAmount),
        notes: notes || "",
      },
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/payment-cancel`,
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    console.error("Stripe checkout error:", err)
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 })
  }
}
