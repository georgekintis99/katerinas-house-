"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/amenities", label: "Amenities" },
  { href: "/location", label: "Location" },
  { href: "/contact", label: "Contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const isTransparent = isHome && !scrolled && !mobileOpen

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isTransparent
            ? "bg-transparent"
            : "bg-cream/95 backdrop-blur-sm border-b border-sand/30 shadow-sm"
        }`}
      >
        <div className="container-wide px-6 md:px-12">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/images/logo.png"
                alt="Katerina's House"
                width={160}
                height={56}
                className={`h-10 md:h-12 w-auto object-contain transition-all duration-300 ${
                  isTransparent ? "brightness-0 invert" : ""
                }`}
                priority
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs tracking-[0.18em] uppercase font-medium transition-all duration-200 ${
                    pathname === link.href
                      ? isTransparent
                        ? "text-white border-b border-white"
                        : "text-olive border-b border-olive"
                      : isTransparent
                      ? "text-white/80 hover:text-white"
                      : "text-charcoal/70 hover:text-charcoal"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Book Now CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/book-now"
                className={`text-xs tracking-[0.2em] uppercase font-medium px-6 py-2.5 transition-all duration-300 ${
                  isTransparent
                    ? "border border-white text-white hover:bg-white hover:text-charcoal"
                    : "bg-olive text-white hover:bg-olive-dark"
                }`}
              >
                Book Direct
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className={`md:hidden p-2 transition-colors ${
                isTransparent ? "text-white" : "text-charcoal"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-cream pt-20 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-1 mt-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={link.href}
                    className={`block py-4 border-b text-2xl transition-colors ${
                      pathname === link.href
                        ? "text-olive border-olive/30"
                        : "text-charcoal border-sand/40 hover:text-olive"
                    }`}
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-8"
            >
              <Link
                href="/book-now"
                className="btn-primary w-full text-center"
              >
                Book Direct & Save
              </Link>
            </motion.div>
            <div className="mt-6 text-sm text-charcoal-light text-center">
              <p>Questions? WhatsApp us:</p>
              <a
                href="https://wa.me/306976935469"
                className="text-olive font-medium"
              >
                +30 6976 935 469
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
