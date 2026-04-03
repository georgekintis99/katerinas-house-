"use client"

import Link from "next/link"
import { XCircle } from "lucide-react"
import { motion } from "framer-motion"

export default function PaymentCancelPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-lg w-full text-center"
      >
        <div className="bg-white border border-sand/40 p-10 md:p-14">
          <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-8">
            <XCircle size={32} className="text-red-400" />
          </div>
          <h1
            className="text-4xl text-charcoal mb-4 font-light"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Payment Cancelled
          </h1>
          <p className="text-charcoal/60 leading-relaxed mb-8">
            Your payment was cancelled — no charge was made. You can try again, or reach out to us
            directly if you&apos;d prefer to book another way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book-now" className="btn-primary">Try Again</Link>
            <Link href="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
