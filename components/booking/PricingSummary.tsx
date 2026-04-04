"use client"

import Image from "next/image"
import { format } from "date-fns"
import { type DateRange } from "react-day-picker"
import { property } from "@/lib/mockData"

type Props = {
  nights: number
  dateRange: DateRange | undefined
  guests: number
  paymentType: "deposit" | "full"
  totalAmount: number
  depositAmount: number
  chargeAmount: number
  breakdown?: { pricePerNight: number; nights: number; subtotal: number; label?: string }[]
  discountPct?: number
  discountAmount?: number
  minStayNights?: number
}

export default function PricingSummary({
  nights,
  dateRange,
  guests,
  paymentType,
  totalAmount,
  depositAmount,
  chargeAmount,
  breakdown,
  discountPct,
  discountAmount,
  minStayNights,
}: Props) {
  return (
    <div className="sticky top-28">
      {/* Property card */}
      <div className="bg-white border border-sand/40 overflow-hidden mb-4">
        <div className="relative h-48">
          <Image
            src="https://customer-assets.emergentagent.com/job_beach-rental-gr/artifacts/qywcec4r_IMG_1032.jpg"
            alt="Katerina's House"
            fill
            className="object-cover"
            sizes="400px"
          />
        </div>
        <div className="p-5">
          <h3
            className="text-lg text-charcoal mb-1"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {property.name}
          </h3>
          <div className="flex items-center gap-1 text-sm text-charcoal/50">
            <span className="text-yellow-500">★</span>
            <span>{property.rating}</span>
            <span className="mx-1">·</span>
            <span>{property.reviewCount} reviews</span>
          </div>
        </div>
      </div>

      {/* Pricing breakdown */}
      <div className="bg-white border border-sand/40 p-6">
        <h3
          className="text-lg text-charcoal mb-5"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Price Summary
        </h3>

        {nights > 0 ? (
          <>
            <div className="flex flex-col gap-3 text-sm mb-5">
              {/* Dates */}
              {dateRange?.from && dateRange?.to && (
                <div className="bg-cream-dark px-4 py-3 mb-2">
                  <p className="text-xs text-charcoal/50 uppercase tracking-wider mb-1">Your stay</p>
                  <p className="text-charcoal text-sm">
                    {format(dateRange.from, "d MMM")} — {format(dateRange.to, "d MMM yyyy")}
                  </p>
                  <p className="text-xs text-charcoal/50">{nights} nights · {guests} guest{guests !== 1 ? "s" : ""}</p>
                </div>
              )}

              {breakdown && breakdown.length > 0 ? (
                breakdown.map((item, i) => (
                  <div key={i} className="flex justify-between text-charcoal/70">
                    <span>
                      €{item.pricePerNight} × {item.nights} night{item.nights !== 1 ? "s" : ""}
                      {item.label ? <span className="text-xs text-olive ml-1">({item.label})</span> : null}
                    </span>
                    <span>€{item.subtotal}</span>
                  </div>
                ))
              ) : (
                <div className="flex justify-between text-charcoal/70">
                  <span>€{property.pricePerNight} × {nights} night{nights !== 1 ? "s" : ""}</span>
                  <span>€{property.pricePerNight * nights}</span>
                </div>
              )}
              <div className="flex justify-between text-charcoal/70">
                <span>Cleaning fee</span>
                <span>€{property.cleaningFee}</span>
              </div>
              {discountAmount && discountAmount > 0 ? (
                <div className="flex justify-between text-green-700">
                  <span>{discountPct}% discount</span>
                  <span>−€{discountAmount}</span>
                </div>
              ) : null}
              <div className="h-px bg-sand/40 my-1" />
              <div className="flex justify-between font-medium text-charcoal">
                <span>Total</span>
                <span>€{totalAmount}</span>
              </div>

              {paymentType === "deposit" && (
                <>
                  <div className="h-px bg-sand/40 my-1" />
                  <div className="flex justify-between text-sm">
                    <span className="text-charcoal/60">Due today (deposit)</span>
                    <span className="font-medium text-olive">€{depositAmount}</span>
                  </div>
                  <div className="flex justify-between text-sm text-charcoal/50">
                    <span>Remaining on arrival</span>
                    <span>€{totalAmount - depositAmount}</span>
                  </div>
                </>
              )}
            </div>

            {/* Due now box */}
            <div className="bg-charcoal text-white px-4 py-3 flex justify-between items-center">
              <span className="text-sm text-white/70">Due now</span>
              <span className="text-lg font-light" style={{ fontFamily: "var(--font-heading)" }}>
                €{chargeAmount}
              </span>
            </div>
          </>
        ) : (
          <div className="text-center py-6">
            <p className="text-sm text-charcoal/40">
              Select dates to see the price breakdown.
            </p>
            {minStayNights && minStayNights > 1 ? (
              <p className="text-xs text-charcoal/30 mt-2">
                Minimum stay: {minStayNights} nights
              </p>
            ) : null}
          </div>
        )}
      </div>

      {/* Cancellation policy */}
      <div className="mt-4 bg-olive/5 border border-olive/20 p-4 text-xs text-charcoal/60 leading-relaxed">
        <p className="font-medium text-charcoal/70 mb-1">Cancellation Policy</p>
        Full refund if cancelled 5+ days before check-in. 50% refund within 5 days.
      </div>

      {/* Airbnb fallback */}
      <div className="mt-4 text-center">
        <p className="text-xs text-charcoal/40 mb-2">Prefer to book through Airbnb?</p>
        <a
          href={property.airbnbUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-olive underline hover:no-underline"
        >
          View on Airbnb →
        </a>
      </div>
    </div>
  )
}
