"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { reviews, property } from "@/lib/mockData"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function ReviewsCarousel() {
  const autoplay = useRef(Autoplay({ delay: 5000, stopOnInteraction: true }))
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [autoplay.current]
  )

  return (
    <section className="section-padding bg-cream overflow-hidden">
      <div className="container-wide">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="label-eyebrow"
            >
              Guest Reviews
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="heading-lg text-charcoal"
            >
              What Our Guests Say
            </motion.h2>
          </div>
          {/* Rating summary */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 bg-charcoal text-white px-6 py-4 self-start md:self-auto"
          >
            <div className="text-center">
              <p className="text-4xl font-light" style={{ fontFamily: "var(--font-heading)" }}>
                {property.rating}
              </p>
              <div className="text-yellow-400 text-sm mt-1">★★★★★</div>
            </div>
            <div className="border-l border-white/20 pl-4">
              <p className="text-sm text-white/70">Guest Favourite</p>
              <p className="text-xs text-white/40">{property.reviewCount} reviews · Top 5%</p>
              <a
                href={property.airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/40 hover:text-white/70 transition-colors mt-1 block"
              >
                View on Airbnb →
              </a>
            </div>
          </motion.div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex-none w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="bg-white border border-sand/40 p-8 h-full flex flex-col">
                  {/* Stars */}
                  <div className="text-yellow-400 text-sm mb-4">★★★★★</div>
                  {/* Review text */}
                  <p className="text-charcoal/70 text-sm leading-relaxed flex-1 mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  {/* Author */}
                  <div className="border-t border-sand/40 pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-charcoal">{review.author}</p>
                      <p className="text-xs text-charcoal/40">{review.country} · {review.date}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-olive/10 flex items-center justify-center">
                      <span className="text-xs font-medium text-olive">
                        {review.author[0]}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nav buttons */}
        <div className="flex justify-center gap-3 mt-8">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            className="w-10 h-10 border border-charcoal/20 flex items-center justify-center text-charcoal/50 hover:border-olive hover:text-olive transition-colors"
            aria-label="Previous review"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            className="w-10 h-10 border border-charcoal/20 flex items-center justify-center text-charcoal/50 hover:border-olive hover:text-olive transition-colors"
            aria-label="Next review"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
