"use client"

import { motion } from "framer-motion"
import { amenities, amenityGroups } from "@/lib/mockData"
import Link from "next/link"

export default function AmenitiesPage() {
  return (
    <div className="bg-cream min-h-screen pt-24">
      {/* Header */}
      <div className="section-padding pb-0 container-wide">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="label-eyebrow"
          >
            What&apos;s Included
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="heading-xl text-charcoal mb-4"
          >
            Amenities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-charcoal/60 leading-relaxed text-lg"
          >
            Everything thoughtfully prepared for your perfect Greek summer holiday.
          </motion.p>
        </div>
      </div>

      {/* Amenity groups */}
      <div className="section-padding container-wide">
        <div className="flex flex-col gap-16">
          {amenityGroups.map((group, gi) => {
            const groupAmenities = amenities.filter((a) => a.group === group)
            if (!groupAmenities.length) return null
            return (
              <motion.div
                key={group}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.1 }}
              >
                {/* Group header */}
                <div className="flex items-center gap-4 mb-8">
                  <h2
                    className="text-2xl text-charcoal"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {group}
                  </h2>
                  <div className="flex-1 h-px bg-sand/50" />
                </div>

                {/* Amenity cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupAmenities.map((amenity, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06 }}
                      className="bg-white border border-sand/40 p-6 flex gap-4 items-start hover:border-olive/30 hover:shadow-md transition-all duration-300 group"
                    >
                      <span className="text-3xl flex-shrink-0 mt-0.5">{amenity.icon}</span>
                      <div>
                        <h3 className="text-sm font-medium text-charcoal mb-2">{amenity.label}</h3>
                        <p className="text-xs text-charcoal/50 leading-relaxed">{amenity.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-charcoal text-white p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h2
              className="text-3xl md:text-4xl font-light text-white mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Ready to Book?
            </h2>
            <p className="text-white/60">
              Check availability and book directly — no Airbnb fees.
            </p>
          </div>
          <Link href="/book-now" className="btn-outline-white flex-shrink-0">
            Check Availability
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
