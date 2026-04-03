"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { property } from "@/lib/mockData"
import { Phone, Mail, MapPin, MessageSquare, Loader2, CheckCircle } from "lucide-react"

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setSent(true)
      setForm({ name: "", email: "", phone: "", message: "" })
    } catch {
      setError("Something went wrong. Please email us directly.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-cream min-h-screen pt-24">
      <div className="section-padding container-wide">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="label-eyebrow">
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="heading-xl text-charcoal mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-charcoal/60 leading-relaxed"
          >
            Questions about the property, availability, or anything else — we&apos;re here to help.
            We typically respond within a few hours.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact details sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {[
              {
                icon: <MessageSquare size={18} />,
                label: "WhatsApp",
                value: property.phone,
                href: property.whatsapp,
                description: "Fastest response — usually within minutes",
              },
              {
                icon: <Phone size={18} />,
                label: "Phone",
                value: property.phone,
                href: `tel:${property.phone}`,
                description: "Call us directly",
              },
              {
                icon: <Mail size={18} />,
                label: "Email",
                value: property.email,
                href: `mailto:${property.email}`,
                description: "For detailed enquiries and quotes",
              },
              {
                icon: <MapPin size={18} />,
                label: "Address",
                value: property.address,
                description: "Kalamata, Greece",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 bg-white border border-sand/40 p-5">
                <div
                  className="w-9 h-9 flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: "rgba(92,107,58,0.1)", color: "var(--olive)" }}
                >
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-charcoal/40 mb-1">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm font-medium text-charcoal hover:text-olive transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-charcoal">{item.value}</p>
                  )}
                  <p className="text-xs text-charcoal/40 mt-0.5">{item.description}</p>
                </div>
              </div>
            ))}

            {/* Airbnb link */}
            <div className="bg-charcoal text-white p-6 mt-2">
              <p className="text-sm text-white/60 mb-3">Also find us on Airbnb</p>
              <a
                href={property.airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-sm font-medium hover:text-white/80 transition-colors"
              >
                View Listing & Reviews →
              </a>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="bg-white border border-sand/40 p-8">
              <h2 className="text-2xl text-charcoal mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Send a Message
              </h2>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <CheckCircle size={48} className="text-olive" />
                  <h3
                    className="text-2xl text-charcoal"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-charcoal/60 max-w-sm">
                    Thank you — we&apos;ll get back to you as soon as possible, usually within a few hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-ghost mt-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 234 567 8900"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                      Message *
                    </label>
                    <textarea
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your trip, ask about availability..."
                      rows={5}
                      className="input-field resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-500 bg-red-50 border border-red-200 px-4 py-3">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <><Loader2 size={16} className="animate-spin" /> Sending...</>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
