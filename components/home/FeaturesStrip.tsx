"use client"

import { motion } from "framer-motion"
import { features } from "@/lib/mockData"

export default function FeaturesStrip() {
  return (
    <section className="bg-charcoal py-8 md:py-10 overflow-hidden">
      <div className="container-wide px-6 md:px-12">
        <div className="flex flex-wrap justify-center items-center gap-0 divide-x divide-white/10">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-3 px-6 md:px-10 py-3"
            >
              <span className="text-xl">{feature.icon}</span>
              <span className="text-xs tracking-[0.15em] uppercase text-white/70 font-medium whitespace-nowrap">
                {feature.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
