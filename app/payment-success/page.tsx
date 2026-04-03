"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { motion } from "framer-motion"
import { Suspense } from "react"

function SuccessContent() {
  useSearchParams() // session_id available but not needed client-side

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full text-center"
      >
        <div className="bg-white border border-sand/40 p-10 md:p-14">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ backgroundColor: "rgba(92,107,58,0.1)" }}
          >
            <CheckCircle size={32} className="text-olive" />
          </div>
          <h1
            className="text-4xl text-charcoal mb-4 font-light"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Booking Confirmed!
          </h1>
          <p className="text-charcoal/60 leading-relaxed mb-8">
            Thank you for booking Katerina&apos;s House! A confirmation email has been sent to you.
            We&apos;ll be in touch with check-in details closer to your arrival.
          </p>
          <div className="bg-cream-dark px-6 py-4 mb-8 text-sm text-charcoal/60">
            <p>📱 WhatsApp: <a href="https://wa.me/306976935469" className="text-olive">+30 6976 935 469</a></p>
            <p className="mt-1">We&apos;re here if you have any questions!</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary">Return Home</Link>
            <Link href="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  )
}
