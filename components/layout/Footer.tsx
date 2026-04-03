import Link from "next/link"
import Image from "next/image"
import { property } from "@/lib/mockData"
import { MapPin, Phone, Mail } from "lucide-react"

const footerLinks = {
  explore: [
    { href: "/gallery", label: "Photo Gallery" },
    { href: "/amenities", label: "Amenities" },
    { href: "/location", label: "Location & Map" },
    { href: "/contact", label: "Contact Us" },
  ],
  book: [
    { href: "/book-now", label: "Book Direct" },
    { href: property.airbnbUrl, label: "Book on Airbnb", external: true },
    { href: "/terms", label: "Terms & Conditions" },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80">
      {/* Top section */}
      <div className="section-padding container-wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Image
              src="/images/logo.png"
              alt="Katerina's House"
              width={160}
              height={56}
              className="h-10 w-auto object-contain brightness-0 invert mb-6"
            />
            <p className="text-sm leading-relaxed text-white/60 max-w-sm mb-6">
              A private 2-bedroom holiday home in Kalamata, Greece — 100m from the Mediterranean,
              rated 5 stars on Airbnb.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`tel:${property.phone}`}
                className="flex items-center gap-3 text-white/60 hover:text-white transition-colors"
              >
                <Phone size={14} />
                {property.phone}
              </a>
              <a
                href={`mailto:${property.email}`}
                className="flex items-center gap-3 text-white/60 hover:text-white transition-colors"
              >
                <Mail size={14} />
                {property.email}
              </a>
              <div className="flex items-center gap-3 text-white/60">
                <MapPin size={14} />
                <span>{property.city}, {property.region}, {property.country}</span>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-white/40 mb-6">Explore</h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Book */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-white/40 mb-6">Book</h3>
            <ul className="flex flex-col gap-3 mb-8">
              {footerLinks.book.map((link) => (
                <li key={link.href}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label} ↗
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2.5">
              <span className="text-yellow-400 text-sm">★★★★★</span>
              <span className="text-xs text-white/70">
                {property.rating} · {property.reviewCount} reviews
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 md:px-12 lg:px-20 py-6">
        <div className="container-wide flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Katerina&apos;s House. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href={property.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={property.airbnbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Airbnb
            </a>
            <Link href="/admin/login" className="hover:text-white transition-colors">
              Owner Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
