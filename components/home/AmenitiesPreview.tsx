"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { amenities } from "@/lib/mockData"

export default function AmenitiesPreview() {
  const preview = amenities.slice(0, 6)

  return (
    <section className="section-padding bg-cream-dark">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="label-eyebrow"
            >
              Amenities
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="heading-lg text-charcoal mb-6"
            >
              Everything You Need,
              <br />
              <span style={{ fontStyle: "italic", color: "var(--olive)" }}>Nothing You Don&apos;t</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-charcoal/60 leading-relaxed mb-8"
            >
              From SUP boards and beach equipment to a fully equipped kitchen and private garden —
              Katerina&apos;s House has been thoughtfully prepared for a perfect Greek summer.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link href="/amenities" className="btn-ghost flex items-center gap-2">
                View all amenities <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>

          {/* Right: amenity grid */}
          <div className="grid grid-cols-2 gap-4">
            {preview.map((amenity, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
                className="bg-white p-5 border border-sand/40 flex items-start gap-4 group hover:border-olive/30 transition-colors duration-300"
              >
                <span className="text-2xl mt-0.5">{amenity.icon}</span>
                <div>
                  <p className="text-sm font-medium text-charcoal mb-1">{amenity.label}</p>
                  <p className="text-xs text-charcoal/50 leading-relaxed hidden group-hover:block">
                    {amenity.description}
                  </p>
                  <p className="text-xs text-charcoal/50 leading-relaxed group-hover:hidden">
                    {amenity.group}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
