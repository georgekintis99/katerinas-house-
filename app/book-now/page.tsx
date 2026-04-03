import type { Metadata } from "next"
import BookingForm from "@/components/booking/BookingForm"
import { property } from "@/lib/mockData"

export const metadata: Metadata = {
  title: "Book Direct",
  description:
    "Book Katerina's House directly and save on Airbnb fees. Check availability, select dates, and pay securely online.",
  alternates: { canonical: "https://katerinashouse.com/book-now" },
}

export default function BookNowPage() {
  return (
    <div className="bg-cream min-h-screen pt-24">
      <div className="section-padding container-wide">
        <div className="max-w-2xl mb-12">
          <p className="label-eyebrow">Direct Booking</p>
          <h1 className="heading-xl text-charcoal mb-4">Book Your Stay</h1>
          <p className="text-charcoal/60 leading-relaxed">
            Book directly with us and avoid the Airbnb service fee. Same house, same host —
            just a better deal for both of us.
          </p>
        </div>

        <BookingForm />

        {/* Contact fallback */}
        <div className="mt-16 bg-cream-dark border border-sand/40 p-8 text-center">
          <p className="text-charcoal/60 mb-4">
            Have a question before booking? We&apos;re happy to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={property.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
              WhatsApp Us
            </a>
            <a href={`mailto:${property.email}`} className="btn-outline">
              Send Email
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
