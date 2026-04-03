"use client"

import { motion } from "framer-motion"
import { nearbyPlaces, property } from "@/lib/mockData"
import { MapPin, Navigation } from "lucide-react"

export default function LocationPage() {
  const mapsEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || ""}&q=${property.coordinates.lat},${property.coordinates.lng}&zoom=15`
  const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${property.coordinates.lat},${property.coordinates.lng}`

  return (
    <div className="bg-cream min-h-screen pt-24">
      {/* Header */}
      <div className="section-padding pb-0 container-wide">
        <div className="max-w-2xl">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="label-eyebrow">
            Find Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="heading-xl text-charcoal mb-4"
          >
            Location
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-start gap-2 text-charcoal/60"
          >
            <MapPin size={16} className="mt-1 flex-shrink-0" style={{ color: "var(--terracotta)" }} />
            <p className="leading-relaxed">{property.address}</p>
          </motion.div>
        </div>
      </div>

      <div className="section-padding container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            {process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ? (
              <div className="w-full overflow-hidden border border-sand/40" style={{ height: "480px" }}>
                <iframe
                  src={mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Katerina's House location"
                />
              </div>
            ) : (
              /* Fallback static map placeholder */
              <div
                className="w-full bg-sand-light border border-sand/40 flex flex-col items-center justify-center gap-4"
                style={{ height: "480px" }}
              >
                <MapPin size={40} className="text-olive opacity-40" />
                <p className="text-charcoal/50 text-sm text-center px-8">
                  Interactive map will appear here once the Google Maps API key is configured.
                </p>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Open in Google Maps
                </a>
              </div>
            )}

            {/* Directions link */}
            <div className="mt-4 flex gap-4">
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex items-center gap-2"
              >
                <Navigation size={14} /> Get Directions
              </a>
            </div>
          </motion.div>

          {/* Nearby places sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <h2
              className="text-2xl text-charcoal mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Nearby Highlights
            </h2>
            <div className="flex flex-col gap-3">
              {nearbyPlaces.map((place, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-center justify-between bg-white border border-sand/40 px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{place.icon}</span>
                    <span className="text-sm text-charcoal">{place.label}</span>
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--olive)" }}
                  >
                    {place.distance}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Address card */}
            <div className="mt-8 bg-charcoal text-white p-6">
              <h3
                className="text-lg font-light mb-3 text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Address
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">{property.address}</p>
              <div className="text-xs text-white/40 font-mono">
                {property.coordinates.lat}°N, {property.coordinates.lng}°E
              </div>
            </div>
          </motion.div>
        </div>

        {/* How to get there */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { icon: "✈️", title: "By Air", desc: "Kalamata Airport (KLX) is 12km away. Taxis available, approx. €25–30." },
            { icon: "🚂", title: "By Train / Bus", desc: "Regular KTEL bus services from Athens (3.5 hrs). The station is 1.5km from the house." },
            { icon: "🚗", title: "By Car", desc: "From Athens: A7 motorway south to Kalamata, approx. 2.5 hrs. Free parking on site." },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-sand/40 p-6">
              <span className="text-3xl mb-4 block">{item.icon}</span>
              <h3
                className="text-lg text-charcoal mb-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {item.title}
              </h3>
              <p className="text-sm text-charcoal/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
