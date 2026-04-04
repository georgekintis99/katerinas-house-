"use client"

import { useState, useEffect } from "react"
import { type DateRange } from "react-day-picker"
import { format } from "date-fns"
import BookingCalendar from "./BookingCalendar"
import PricingSummary from "./PricingSummary"
import { property } from "@/lib/mockData"
import { ChevronRight, Loader2 } from "lucide-react"

type FormData = {
  guestName: string
  guestEmail: string
  guestPhone: string
  guests: number
  paymentType: "deposit" | "full"
  notes: string
}

type PriceData = {
  breakdown: { pricePerNight: number; nights: number; subtotal: number; label?: string }[]
  totalAccommodation: number
  totalAmount: number
  depositAmount: number
  discountPct?: number
  discountAmount?: number
}

export default function BookingForm() {

  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [nights, setNights] = useState(0)
  const [priceData, setPriceData] = useState<PriceData | null>(null)
  const [minStayNights, setMinStayNights] = useState(1)
  const [form, setForm] = useState<FormData>({
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    guests: 2,
    paymentType: "deposit",
    notes: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("/api/settings").then(r => r.json()).then(s => setMinStayNights(s.minStayNights || 1)).catch(() => {})
  }, [])

  const totalAmount = priceData?.totalAmount ?? (nights * property.pricePerNight + property.cleaningFee)
  const depositAmount = priceData?.depositAmount ?? property.deposit
  const chargeAmount = form.paymentType === "deposit" ? depositAmount : totalAmount

  const handleRangeSelect = (range: DateRange | undefined, n: number) => {
    setDateRange(range)
    setNights(n)
    if (range?.from && range?.to && n > 0) {
      fetch(`/api/pricing?checkIn=${format(range.from, "yyyy-MM-dd")}&checkOut=${format(range.to, "yyyy-MM-dd")}`)
        .then(r => r.json())
        .then(setPriceData)
        .catch(() => setPriceData(null))
    } else {
      setPriceData(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!dateRange?.from || !dateRange?.to || nights < 1) {
      setError("Please select valid check-in and check-out dates.")
      return
    }
    if (nights < minStayNights) {
      setError(`Minimum stay is ${minStayNights} night${minStayNights !== 1 ? "s" : ""}.`)
      return
    }
    setError("")
    setLoading(true)

    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName: form.guestName,
          guestEmail: form.guestEmail,
          guestPhone: form.guestPhone,
          checkIn: format(dateRange.from, "yyyy-MM-dd"),
          checkOut: format(dateRange.to, "yyyy-MM-dd"),
          nights,
          guests: form.guests,
          paymentType: form.paymentType,
          totalAmount: totalAmount * 100,
          depositAmount: depositAmount * 100,
          notes: form.notes,
        }),
      })

      if (!res.ok) throw new Error("Checkout session failed")
      const { url } = await res.json()
      if (url) window.location.href = url
    } catch {
      setError("Something went wrong. Please try again or contact us directly.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      {/* Left: form */}
      <div className="lg:col-span-3">
        {/* Step 1: Dates */}
        <div className="bg-white border border-sand/40 p-8 mb-6">
          <h2 className="text-xl text-charcoal mb-6" style={{ fontFamily: "var(--font-heading)" }}>
            1. Select Dates
          </h2>
          <BookingCalendar onRangeSelect={handleRangeSelect} />
          {dateRange?.from && dateRange?.to && (
            <div className="mt-4 flex items-center gap-4 text-sm bg-olive/5 border border-olive/20 px-4 py-3">
              <span className="text-charcoal/60">
                {format(dateRange.from, "EEE, d MMM yyyy")} →{" "}
                {format(dateRange.to, "EEE, d MMM yyyy")}
              </span>
              <span className="text-olive font-medium ml-auto">{nights} night{nights !== 1 ? "s" : ""}</span>
            </div>
          )}
        </div>

        {/* Step 2: Guest details */}
        <form onSubmit={handleSubmit} className="bg-white border border-sand/40 p-8">
          <h2 className="text-xl text-charcoal mb-6" style={{ fontFamily: "var(--font-heading)" }}>
            2. Your Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={form.guestName}
                onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                placeholder="Your full name"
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
                value={form.guestEmail}
                onChange={(e) => setForm({ ...form, guestEmail: e.target.value })}
                placeholder="your@email.com"
                className="input-field"
              />
            </div>
            <div>
              <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                value={form.guestPhone}
                onChange={(e) => setForm({ ...form, guestPhone: e.target.value })}
                placeholder="+1 234 567 8900"
                className="input-field"
              />
            </div>
            <div>
              <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                Number of Guests *
              </label>
              <select
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                className="input-field"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} guest{n !== 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mb-6">
            <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
              Notes (optional)
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Arrival time, special requests..."
              rows={3}
              className="input-field resize-none"
            />
          </div>

          {/* Payment type */}
          <div className="mb-6">
            <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-3 block">
              Payment Option *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  value: "deposit",
                  label: "Pay Deposit",
                  desc: `€${depositAmount} now, rest on arrival`,
                },
                {
                  value: "full",
                  label: "Pay in Full",
                  desc: `€${totalAmount} total`,
                },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-start gap-3 border p-4 cursor-pointer transition-all duration-200 ${
                    form.paymentType === opt.value
                      ? "border-olive bg-olive/5"
                      : "border-sand/40 hover:border-olive/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentType"
                    value={opt.value}
                    checked={form.paymentType === opt.value}
                    onChange={() =>
                      setForm({ ...form, paymentType: opt.value as "deposit" | "full" })
                    }
                    className="mt-0.5 accent-olive"
                  />
                  <div>
                    <p className="text-sm font-medium text-charcoal">{opt.label}</p>
                    <p className="text-xs text-charcoal/50">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-500 mb-4 bg-red-50 border border-red-200 px-4 py-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !dateRange?.from || !dateRange?.to}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Processing...
              </>
            ) : (
              <>
                Proceed to Payment — €{chargeAmount}
                <ChevronRight size={16} />
              </>
            )}
          </button>
          <p className="text-xs text-charcoal/40 text-center mt-3">
            🔒 Secure payment via Stripe. Your card details are never stored.
          </p>
        </form>
      </div>

      {/* Right: pricing summary */}
      <div className="lg:col-span-2">
        <PricingSummary
          nights={nights}
          dateRange={dateRange}
          guests={form.guests}
          paymentType={form.paymentType}
          totalAmount={totalAmount}
          depositAmount={depositAmount}
          chargeAmount={chargeAmount}
          breakdown={priceData?.breakdown}
          discountPct={priceData?.discountPct}
          discountAmount={priceData?.discountAmount}
          minStayNights={minStayNights}
        />
      </div>
    </div>
  )
}
