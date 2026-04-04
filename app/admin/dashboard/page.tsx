"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { DayPicker, type DateRange } from "react-day-picker"
import { format, differenceInDays, subDays, addDays } from "date-fns"
import "react-day-picker/dist/style.css"
import { LogOut, RefreshCw, CheckCircle, XCircle, Clock, Trash2, Euro, Save } from "lucide-react"
import type { Booking, BlockedDate, PricingOverride } from "@/lib/supabase"

const parseLocalDate = (dateStr: string) => {
  const [y, m, d] = dateStr.split("-").map(Number)
  return new Date(y, m - 1, d)
}

const ADMIN_CAL_STYLES = `
  .admin-cal-wrap .rdp {
    --rdp-cell-size: 40px;
    --rdp-accent-color: #5c6b3a;
    --rdp-background-color: rgba(92,107,58,0.1);
    margin: 0; font-size: 0.85rem; width: 100%;
  }
  .admin-cal-wrap .rdp-months { display: flex; gap: 2rem; flex-wrap: wrap; }
  .admin-cal-wrap .rdp-month { flex: 1; min-width: 240px; }
  .admin-cal-wrap .rdp-table { width: 100%; }
  .admin-cal-wrap .rdp-head_cell { color: #888; font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 500; }
  .admin-cal-wrap .rdp-day { border-radius: 0 !important; color: #2c2c2c; }
  .admin-cal-wrap .rdp-caption_label { font-size: 1rem; color: #2c2c2c; font-weight: 400; }
  .admin-cal-wrap .rdp-nav_button { color: #5c6b3a; }
  .admin-cal-wrap .rdp-day_selected { background-color: #5c6b3a !important; color: white !important; }
  .admin-cal-wrap .rdp-day_range_middle { background-color: rgba(92,107,58,0.12) !important; color: #2c2c2c !important; border-radius: 0 !important; }
  .admin-cal-wrap .rdp-day_range_start, .admin-cal-wrap .rdp-day_range_end { background-color: #5c6b3a !important; color: white !important; border-radius: 0 !important; }
  .admin-cal-wrap .day-blocked { background-color: rgba(239,68,68,0.18) !important; color: #b91c1c !important; }
  .admin-cal-wrap .day-booked { background-color: rgba(59,130,246,0.15) !important; color: #1d4ed8 !important; }
  .admin-cal-wrap .day-priced { background-color: rgba(34,197,94,0.13) !important; color: #15803d !important; }
`

export default function AdminDashboard() {
  const router = useRouter()
  const [token, setToken] = useState<string | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([])
  const [pricingOverrides, setPricingOverrides] = useState<PricingOverride[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"bookings" | "calendar" | "pricing" | "settings">("bookings")

  // Calendar tab state
  const [calendarRange, setCalendarRange] = useState<DateRange | undefined>()
  const [blockReason, setBlockReason] = useState("")

  // Pricing tab state
  const [pricingRange, setPricingRange] = useState<DateRange | undefined>()
  const [newPriceAmount, setNewPriceAmount] = useState("")
  const [newPriceLabel, setNewPriceLabel] = useState("")

  // Settings tab state
  const [minStayNights, setMinStayNights] = useState("1")
  const [weeklyDiscountPct, setWeeklyDiscountPct] = useState("0")
  const [monthlyDiscountPct, setMonthlyDiscountPct] = useState("0")
  const [settingsSaving, setSettingsSaving] = useState(false)
  const [settingsSaved, setSettingsSaved] = useState(false)

  useEffect(() => {
    const t = sessionStorage.getItem("admin_token")
    if (!t) { router.push("/admin/login"); return }
    setToken(t)
    fetchData(t)
  }, [])

  const fetchData = async (t: string) => {
    setLoading(true)
    try {
      const [bRes, bdRes, prRes, stRes] = await Promise.all([
        fetch("/api/admin/bookings", { headers: { "x-admin-token": t } }),
        fetch("/api/admin/block-dates", { headers: { "x-admin-token": t } }),
        fetch("/api/admin/pricing", { headers: { "x-admin-token": t } }),
        fetch("/api/admin/settings", { headers: { "x-admin-token": t } }),
      ])
      if (!bRes.ok) { router.push("/admin/login"); return }
      const [bData, bdData, prData, stData] = await Promise.all([bRes.json(), bdRes.json(), prRes.json(), stRes.json()])
      setBookings(bData.bookings || [])
      setBlockedDates(bdData.blockedDates || [])
      setPricingOverrides(prData.pricingOverrides || [])
      if (stData.settings) {
        setMinStayNights(stData.settings.min_stay_nights || "1")
        setWeeklyDiscountPct(stData.settings.weekly_discount_pct || "0")
        setMonthlyDiscountPct(stData.settings.monthly_discount_pct || "0")
      }
    } catch {}
    setLoading(false)
  }

  const updateBookingStatus = async (id: string, status: string) => {
    if (!token) return
    await fetch("/api/admin/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({ id, status }),
    })
    fetchData(token)
  }

  const deleteBlockedDate = async (id: string) => {
    if (!token) return
    await fetch("/api/admin/block-dates", {
      method: "DELETE",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({ id }),
    })
    fetchData(token)
  }

  const blockSelectedRange = async () => {
    if (!token || !calendarRange?.from || !calendarRange?.to) return
    const startDate = format(calendarRange.from, "yyyy-MM-dd")
    // end_date is exclusive — add 1 day so the last selected night is included
    const endDate = format(addDays(calendarRange.to, 1), "yyyy-MM-dd")
    await fetch("/api/admin/block-dates", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({ startDate, endDate, reason: blockReason }),
    })
    setCalendarRange(undefined)
    setBlockReason("")
    fetchData(token)
  }

  const unblockSelectedRange = async () => {
    if (!token || !calendarRange?.from || !calendarRange?.to) return
    const rangeStart = format(calendarRange.from, "yyyy-MM-dd")
    const rangeEnd = format(addDays(calendarRange.to, 1), "yyyy-MM-dd")
    const overlapping = blockedDates.filter(
      b => b.source === "manual" && b.start_date < rangeEnd && b.end_date > rangeStart
    )
    await Promise.all(
      overlapping.map(b =>
        fetch("/api/admin/block-dates", {
          method: "DELETE",
          headers: { "Content-Type": "application/json", "x-admin-token": token! },
          body: JSON.stringify({ id: b.id }),
        })
      )
    )
    setCalendarRange(undefined)
    fetchData(token)
  }

  const addPricingOverride = async () => {
    if (!token || !pricingRange?.from || !pricingRange?.to || !newPriceAmount) return
    const startDate = format(pricingRange.from, "yyyy-MM-dd")
    const endDate = format(addDays(pricingRange.to, 1), "yyyy-MM-dd")
    await fetch("/api/admin/pricing", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({
        startDate,
        endDate,
        pricePerNight: parseInt(newPriceAmount),
        label: newPriceLabel || undefined,
      }),
    })
    setPricingRange(undefined)
    setNewPriceAmount("")
    setNewPriceLabel("")
    fetchData(token)
  }

  const deletePricingOverride = async (id: string) => {
    if (!token) return
    await fetch("/api/admin/pricing", {
      method: "DELETE",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({ id }),
    })
    fetchData(token)
  }

  const saveSettings = async () => {
    if (!token) return
    setSettingsSaving(true)
    await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify({
        min_stay_nights: minStayNights,
        weekly_discount_pct: weeklyDiscountPct,
        monthly_discount_pct: monthlyDiscountPct,
      }),
    })
    setSettingsSaving(false)
    setSettingsSaved(true)
    setTimeout(() => setSettingsSaved(false), 3000)
  }

  const signOut = () => {
    sessionStorage.removeItem("admin_token")
    router.push("/admin/login")
  }

  // DayPicker modifier ranges
  const blockedRanges = blockedDates.map(b => ({
    from: parseLocalDate(b.start_date),
    to: subDays(parseLocalDate(b.end_date), 1),
  }))
  const bookedRanges = bookings
    .filter(b => b.status === "confirmed")
    .map(b => ({
      from: parseLocalDate(b.check_in),
      to: subDays(parseLocalDate(b.check_out), 1),
    }))
  const pricedRanges = pricingOverrides.map(p => ({
    from: parseLocalDate(p.start_date),
    to: subDays(parseLocalDate(p.end_date), 1),
  }))

  const statusColors: Record<string, string> = {
    confirmed: "bg-green-50 text-green-700 border-green-200",
    pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
    cancelled: "bg-red-50 text-red-700 border-red-200",
  }
  const statusIcons: Record<string, React.ReactNode> = {
    confirmed: <CheckCircle size={12} />,
    pending: <Clock size={12} />,
    cancelled: <XCircle size={12} />,
  }

  const confirmedBookings = bookings.filter(b => b.status === "confirmed").length
  const pendingBookings = bookings.filter(b => b.status === "pending").length
  const totalRevenue = bookings
    .filter(b => b.status === "confirmed")
    .reduce((sum, b) => sum + (b.total_amount || 0), 0)

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="flex items-center gap-3 text-charcoal/50">
          <RefreshCw size={18} className="animate-spin" />
          Loading dashboard...
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-dark">
      {/* Navbar */}
      <div className="bg-charcoal text-white px-6 md:px-12 py-4 flex items-center justify-between">
        <h1 className="text-sm font-medium tracking-wider">KATERINA&apos;S HOUSE · ADMIN</h1>
        <button
          onClick={signOut}
          className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
        >
          <LogOut size={14} /> Sign out
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Confirmed Bookings", value: confirmedBookings, icon: "✅" },
            { label: "Pending Bookings", value: pendingBookings, icon: "⏳" },
            { label: "Total Revenue", value: `€${totalRevenue.toFixed(0)}`, icon: "💶" },
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-sand/40 p-6">
              <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-2">
                {stat.icon} {stat.label}
              </p>
              <p className="text-3xl font-light text-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-0 mb-6 border-b border-sand/40">
          {(["bookings", "calendar", "pricing", "settings"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm tracking-wider uppercase transition-all border-b-2 -mb-px ${
                activeTab === tab
                  ? "border-olive text-olive font-medium"
                  : "border-transparent text-charcoal/50 hover:text-charcoal"
              }`}
            >
              {tab === "bookings" ? "Bookings" : tab === "calendar" ? "Block Dates" : tab === "pricing" ? "Pricing" : "Settings"}
            </button>
          ))}
        </div>

        {/* ── Bookings Tab ── */}
        {activeTab === "bookings" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl text-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
                All Bookings
              </h2>
              <button
                onClick={() => token && fetchData(token)}
                className="flex items-center gap-2 text-sm text-charcoal/50 hover:text-charcoal transition-colors"
              >
                <RefreshCw size={14} /> Refresh
              </button>
            </div>

            {bookings.length === 0 ? (
              <div className="bg-white border border-sand/40 p-12 text-center text-charcoal/40">
                No bookings yet
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {bookings.map((booking) => (
                  <div key={booking.id} className="bg-white border border-sand/40 p-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="font-medium text-charcoal">{booking.guest_name}</h3>
                          <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 border ${statusColors[booking.status]}`}>
                            {statusIcons[booking.status]} {booking.status}
                          </span>
                          <span className="text-xs text-charcoal/40 uppercase tracking-wider">
                            {booking.payment_type}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-charcoal/60">
                          <div><p className="text-xs text-charcoal/30 mb-0.5">Check-in</p><p>{booking.check_in}</p></div>
                          <div><p className="text-xs text-charcoal/30 mb-0.5">Check-out</p><p>{booking.check_out}</p></div>
                          <div><p className="text-xs text-charcoal/30 mb-0.5">Guests</p><p>{booking.guests}</p></div>
                          <div><p className="text-xs text-charcoal/30 mb-0.5">Total</p><p className="text-olive font-medium">€{booking.total_amount}</p></div>
                        </div>
                        <div className="mt-2 text-xs text-charcoal/40">
                          {booking.guest_email} · {booking.guest_phone}
                        </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        {booking.status !== "confirmed" && (
                          <button
                            onClick={() => updateBookingStatus(booking.id, "confirmed")}
                            className="text-xs px-3 py-2 bg-green-600 text-white hover:bg-green-700 transition-colors"
                          >
                            Confirm
                          </button>
                        )}
                        {booking.status !== "cancelled" && (
                          <button
                            onClick={() => updateBookingStatus(booking.id, "cancelled")}
                            className="text-xs px-3 py-2 bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Calendar / Block Dates Tab ── */}
        {activeTab === "calendar" && (
          <div>
            <h2 className="text-xl text-charcoal mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Block / Unblock Dates
            </h2>
            <p className="text-sm text-charcoal/50 mb-5">
              Click and drag on the calendar to select a range, then block or unblock it.
            </p>

            {/* Legend */}
            <div className="flex flex-wrap gap-5 mb-5 text-xs text-charcoal/60">
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 inline-block" style={{ background: "rgba(239,68,68,0.22)" }} />
                Blocked (manual)
              </span>
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 inline-block" style={{ background: "rgba(59,130,246,0.18)" }} />
                Confirmed booking
              </span>
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 inline-block" style={{ background: "rgba(34,197,94,0.18)" }} />
                Price override active
              </span>
            </div>

            {/* Visual calendar */}
            <div className="bg-white border border-sand/40 p-6 mb-5 overflow-x-auto">
              <style>{ADMIN_CAL_STYLES}</style>
              <div className="admin-cal-wrap">
                <DayPicker
                  mode="range"
                  selected={calendarRange}
                  onSelect={setCalendarRange}
                  numberOfMonths={2}
                  showOutsideDays={false}
                  modifiers={{
                    "day-blocked": blockedRanges,
                    "day-booked": bookedRanges,
                    "day-priced": pricedRanges,
                  }}
                  modifiersClassNames={{
                    "day-blocked": "day-blocked",
                    "day-booked": "day-booked",
                    "day-priced": "day-priced",
                  }}
                />
              </div>
            </div>

            {/* Action panel — shown when a range is selected */}
            {calendarRange?.from && calendarRange?.to && (
              <div className="bg-olive/5 border border-olive/20 p-5 mb-6">
                <p className="text-sm font-medium text-charcoal mb-0.5">
                  Selected: {format(calendarRange.from, "d MMM yyyy")} → {format(calendarRange.to, "d MMM yyyy")}
                </p>
                <p className="text-xs text-charcoal/50 mb-4">
                  {differenceInDays(calendarRange.to, calendarRange.from) + 1} night
                  {differenceInDays(calendarRange.to, calendarRange.from) + 1 !== 1 ? "s" : ""} selected
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Reason (optional — e.g. Personal use)"
                    value={blockReason}
                    onChange={e => setBlockReason(e.target.value)}
                    className="input-field flex-1"
                  />
                  <button onClick={blockSelectedRange} className="btn-primary whitespace-nowrap">
                    Block These Dates
                  </button>
                  <button
                    onClick={unblockSelectedRange}
                    className="px-4 py-2 text-sm border border-red-200 text-red-600 hover:bg-red-50 transition-colors whitespace-nowrap"
                  >
                    Remove Blocks in Range
                  </button>
                </div>
              </div>
            )}

            {/* Manual blocks list */}
            <h3 className="text-base font-medium text-charcoal mb-3">Manual Blocks</h3>
            {blockedDates.filter(b => b.source === "manual").length === 0 ? (
              <div className="bg-white border border-sand/40 p-8 text-center text-charcoal/40 text-sm">
                No manually blocked dates
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {blockedDates
                  .filter(b => b.source === "manual")
                  .map(block => {
                    const start = parseLocalDate(block.start_date)
                    const end = subDays(parseLocalDate(block.end_date), 1)
                    const nights = differenceInDays(parseLocalDate(block.end_date), start)
                    return (
                      <div key={block.id} className="bg-white border border-sand/40 px-5 py-4 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-charcoal">
                            {format(start, "d MMM yyyy")} → {format(end, "d MMM yyyy")}
                            <span className="text-xs font-normal text-charcoal/40 ml-2">
                              ({nights} night{nights !== 1 ? "s" : ""})
                            </span>
                          </p>
                          {block.reason && (
                            <p className="text-xs text-charcoal/50 mt-0.5">{block.reason}</p>
                          )}
                        </div>
                        <button
                          onClick={() => deleteBlockedDate(block.id)}
                          className="text-red-400 hover:text-red-600 transition-colors p-2"
                          aria-label="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )
                  })}
              </div>
            )}

            {/* Synced blocks (read-only) */}
            {blockedDates.filter(b => b.source !== "manual").length > 0 && (
              <>
                <h3 className="text-base font-medium text-charcoal mt-6 mb-3 text-charcoal/50">
                  Synced Blocks (Airbnb / Booking.com)
                </h3>
                <div className="flex flex-col gap-2">
                  {blockedDates
                    .filter(b => b.source !== "manual")
                    .map(block => (
                      <div key={block.id} className="bg-white border border-sand/30 px-5 py-4 opacity-60">
                        <p className="text-sm text-charcoal">
                          {block.start_date} → {block.end_date}
                        </p>
                        <p className="text-xs text-charcoal/40 uppercase tracking-wider mt-0.5">
                          {block.source}
                        </p>
                      </div>
                    ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* ── Settings Tab ── */}
        {activeTab === "settings" && (
          <div>
            <h2 className="text-xl text-charcoal mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Booking Settings
            </h2>
            <p className="text-sm text-charcoal/50 mb-8">
              Configure minimum stay requirements and length-of-stay discounts.
            </p>

            <div className="bg-white border border-sand/40 p-8 flex flex-col gap-8 max-w-xl">
              {/* Min stay */}
              <div>
                <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                  Minimum Stay (nights)
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={minStayNights}
                  onChange={e => setMinStayNights(e.target.value)}
                  className="input-field w-32"
                />
                <p className="text-xs text-charcoal/40 mt-1">
                  Guests cannot book fewer than this many nights.
                </p>
              </div>

              {/* Weekly discount */}
              <div>
                <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                  Weekly Discount — 7+ nights (%)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={weeklyDiscountPct}
                    onChange={e => setWeeklyDiscountPct(e.target.value)}
                    className="input-field w-32"
                  />
                  <span className="text-sm text-charcoal/50">%</span>
                </div>
                <p className="text-xs text-charcoal/40 mt-1">
                  Set to 0 to disable. Applied to accommodation total (not cleaning fee).
                </p>
              </div>

              {/* Monthly discount */}
              <div>
                <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">
                  Monthly Discount — 28+ nights (%)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={monthlyDiscountPct}
                    onChange={e => setMonthlyDiscountPct(e.target.value)}
                    className="input-field w-32"
                  />
                  <span className="text-sm text-charcoal/50">%</span>
                </div>
                <p className="text-xs text-charcoal/40 mt-1">
                  Set to 0 to disable. Overrides weekly discount for 28+ night bookings.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={saveSettings}
                  disabled={settingsSaving}
                  className="btn-primary flex items-center gap-2 disabled:opacity-50"
                >
                  <Save size={14} />
                  {settingsSaving ? "Saving..." : "Save Settings"}
                </button>
                {settingsSaved && (
                  <span className="text-sm text-green-600 flex items-center gap-1">
                    <CheckCircle size={14} /> Saved
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── Pricing Tab ── */}
        {activeTab === "pricing" && (
          <div>
            <h2 className="text-xl text-charcoal mb-1" style={{ fontFamily: "var(--font-heading)" }}>
              Custom Pricing
            </h2>
            <p className="text-sm text-charcoal/50 mb-5">
              Set a custom price per night for specific date ranges (e.g. high season). Guests will see the correct price automatically.
            </p>

            {/* Pricing calendar */}
            <div className="bg-white border border-sand/40 p-6 mb-5 overflow-x-auto">
              <style>{ADMIN_CAL_STYLES}</style>
              <div className="admin-cal-wrap">
                <DayPicker
                  mode="range"
                  selected={pricingRange}
                  onSelect={setPricingRange}
                  numberOfMonths={2}
                  showOutsideDays={false}
                  modifiers={{ "day-priced": pricedRanges }}
                  modifiersClassNames={{ "day-priced": "day-priced" }}
                />
              </div>
            </div>

            {/* Set price panel */}
            {pricingRange?.from && pricingRange?.to && (
              <div className="bg-olive/5 border border-olive/20 p-5 mb-6">
                <p className="text-sm font-medium text-charcoal mb-0.5">
                  Selected: {format(pricingRange.from, "d MMM yyyy")} → {format(pricingRange.to, "d MMM yyyy")}
                </p>
                <p className="text-xs text-charcoal/50 mb-4">
                  {differenceInDays(pricingRange.to, pricingRange.from) + 1} night
                  {differenceInDays(pricingRange.to, pricingRange.from) + 1 !== 1 ? "s" : ""} at this price
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex items-center gap-2 border border-sand/60 bg-white px-3 py-2">
                    <Euro size={14} className="text-charcoal/40 flex-shrink-0" />
                    <input
                      type="number"
                      min="1"
                      placeholder="Price / night"
                      value={newPriceAmount}
                      onChange={e => setNewPriceAmount(e.target.value)}
                      className="w-28 outline-none text-sm text-charcoal bg-transparent"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Label (e.g. Summer Peak)"
                    value={newPriceLabel}
                    onChange={e => setNewPriceLabel(e.target.value)}
                    className="input-field flex-1"
                  />
                  <button
                    onClick={addPricingOverride}
                    disabled={!newPriceAmount}
                    className="btn-primary whitespace-nowrap disabled:opacity-50"
                  >
                    Set Price
                  </button>
                </div>
              </div>
            )}

            {/* Price overrides list */}
            <h3 className="text-base font-medium text-charcoal mb-3">Active Price Overrides</h3>
            {pricingOverrides.length === 0 ? (
              <div className="bg-white border border-sand/40 p-8 text-center text-charcoal/40 text-sm">
                No price overrides — all dates use the default price of €95/night
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {pricingOverrides.map(override => {
                  const start = parseLocalDate(override.start_date)
                  const end = subDays(parseLocalDate(override.end_date), 1)
                  const nights = differenceInDays(parseLocalDate(override.end_date), start)
                  return (
                    <div key={override.id} className="bg-white border border-sand/40 px-5 py-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-charcoal">
                          {format(start, "d MMM yyyy")} → {format(end, "d MMM yyyy")}
                          <span className="ml-2 text-olive font-medium">€{override.price_per_night}/night</span>
                          <span className="text-xs font-normal text-charcoal/40 ml-2">
                            ({nights} night{nights !== 1 ? "s" : ""})
                          </span>
                        </p>
                        {override.label && (
                          <p className="text-xs text-charcoal/50 mt-0.5">{override.label}</p>
                        )}
                      </div>
                      <button
                        onClick={() => deletePricingOverride(override.id)}
                        className="text-red-400 hover:text-red-600 transition-colors p-2"
                        aria-label="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
