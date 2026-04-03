"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { property } from "@/lib/mockData"

export default function BookingCTA() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://customer-assets.emergentagent.com/job_beach-rental-gr/artifacts/6ocpjhpr_1F2D904B-0CD0-4077-A93C-67C0318EA0DD.jpg"
          alt="Kalamata coastline aerial"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/75" />
      </div>

      <div className="relative z-10 section-padding text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-white/50 mb-4">Available This Season</p>
          <h2
            className="text-white mb-6"
            style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 300, lineHeight: 1.1 }}
          >
            Book Direct &amp; Save
          </h2>
          <p className="text-white/60 text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Skip the Airbnb service fee. Book directly with us and get the same trusted experience
            at a better price — with direct contact all the way.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/book-now" className="btn-primary">
              Check Availability
            </Link>
            <a
              href={property.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white"
            >
              WhatsApp Us
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex items-center gap-2 text-white/50">
              <span className="text-yellow-400">★★★★★</span>
              <span>{property.reviewCount} Reviews</span>
            </div>
            <div className="text-white/50">
              <span>🔒 Secure Payment</span>
            </div>
            <div className="text-white/50">
              <span>💬 Fast Response</span>
            </div>
            <div className="text-white/50">
              <span>🌊 {property.distanceToBeach} to Beach</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
