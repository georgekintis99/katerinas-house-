"use client"

import { useState, useEffect } from "react"
import { DayPicker, type DateRange } from "react-day-picker"
import { differenceInDays } from "date-fns"
import "react-day-picker/dist/style.css"

type BlockedPeriod = { start: string; end: string }

type Props = {
  onRangeSelect: (range: DateRange | undefined, nights: number) => void
}

export default function BookingCalendar({ onRangeSelect }: Props) {
  const [selected, setSelected] = useState<DateRange | undefined>(undefined)
  const [blockedPeriods, setBlockedPeriods] = useState<BlockedPeriod[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/availability")
      .then((r) => r.json())
      .then((data) => {
        setBlockedPeriods(data.blockedPeriods || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const parseLocalDate = (dateStr: string): Date => {
    const [year, month, day] = dateStr.split("-").map(Number)
    return new Date(year, month - 1, day)
  }

  const isDateDisabled = (date: Date): boolean => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (date < today) return true

    return blockedPeriods.some((p) => {
      const start = parseLocalDate(p.start)
      const end = parseLocalDate(p.end)
      return date >= start && date < end
    })
  }

  const handleSelect = (range: DateRange | undefined) => {
    setSelected(range)
    const nights =
      range?.from && range?.to
        ? differenceInDays(range.to, range.from)
        : 0
    onRangeSelect(range, nights)
  }

  return (
    <div className="w-full">
      {loading ? (
        <div className="flex items-center justify-center py-12 text-charcoal/40 text-sm">
          Loading availability...
        </div>
      ) : (
        <style>{`
          .rdp {
            --rdp-cell-size: 44px;
            --rdp-accent-color: var(--olive);
            --rdp-background-color: rgba(92,107,58,0.1);
            --rdp-outline: 2px solid var(--olive);
            --rdp-outline-selected: 2px solid var(--olive);
            margin: 0;
            font-family: var(--font-body);
            font-size: 0.875rem;
            width: 100%;
          }
          .rdp-months { width: 100%; }
          .rdp-month { width: 100%; }
          .rdp-table { width: 100%; }
          .rdp-head_cell { color: var(--charcoal-light); font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; font-weight: 500; }
          .rdp-day { font-size: 0.875rem; color: var(--charcoal); border-radius: 0 !important; }
          .rdp-day_disabled { color: rgba(44,44,44,0.25) !important; text-decoration: line-through; }
          .rdp-day_selected { background-color: var(--olive) !important; color: white !important; }
          .rdp-day_range_middle { background-color: rgba(92,107,58,0.12) !important; color: var(--charcoal) !important; border-radius: 0 !important; }
          .rdp-day_range_start, .rdp-day_range_end { background-color: var(--olive) !important; color: white !important; border-radius: 0 !important; }
          .rdp-nav_button { color: var(--olive); }
          .rdp-caption_label { font-family: var(--font-heading); font-size: 1.1rem; font-weight: 400; color: var(--charcoal); }
        `}</style>
      )}
      {!loading && (
        <DayPicker
          mode="range"
          selected={selected}
          onSelect={handleSelect}
          disabled={isDateDisabled}
          numberOfMonths={1}
          fromDate={new Date()}
          showOutsideDays={false}
        />
      )}
    </div>
  )
}
