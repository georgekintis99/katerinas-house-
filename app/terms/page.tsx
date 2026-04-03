import type { Metadata } from "next"
import { property } from "@/lib/mockData"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for booking Katerina's House in Kalamata, Greece.",
  robots: { index: false },
}

export default function TermsPage() {
  return (
    <div className="bg-cream min-h-screen pt-24">
      <div className="section-padding container-narrow">
        <h1 className="heading-xl text-charcoal mb-4">Terms & Conditions</h1>
        <p className="text-charcoal/50 text-sm mb-12">Last updated: January 2025</p>

        <div className="prose max-w-none" style={{ color: "var(--charcoal)", lineHeight: "1.8" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 300, marginBottom: "1rem" }}>1. Booking & Payment</h2>
          <p>A booking is confirmed upon receipt of the deposit payment. The deposit amount is €{property.deposit}. The remaining balance is due upon arrival unless the &quot;full payment&quot; option was selected at checkout.</p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 300, margin: "2rem 0 1rem" }}>2. Cancellation Policy</h2>
          <p>Full refund if cancelled 5 or more days before check-in. 50% refund if cancelled within 5 days of check-in. No refund for no-shows.</p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 300, margin: "2rem 0 1rem" }}>3. House Rules</h2>
          <ul style={{ paddingLeft: "1.5rem", color: "var(--charcoal-light)" }}>
            <li>Maximum {property.maxGuests} guests</li>
            <li>No smoking inside the property</li>
            <li>Pets considered on request</li>
            <li>Check-in: 3pm · Check-out: 11am</li>
            <li>Quiet hours: 11pm – 8am</li>
            <li>Please treat the property with respect</li>
          </ul>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 300, margin: "2rem 0 1rem" }}>4. Liability</h2>
          <p>The owner is not responsible for loss, damage, or injury to guests or their belongings during the stay. Guests are responsible for any damage caused to the property during their stay.</p>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 300, margin: "2rem 0 1rem" }}>5. Contact</h2>
          <p>For any questions regarding these terms, please contact us at <a href={`mailto:${property.email}`} style={{ color: "var(--olive)" }}>{property.email}</a></p>
        </div>
      </div>
    </div>
  )
}
