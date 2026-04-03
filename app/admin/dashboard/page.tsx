"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

import { LogOut, RefreshCw, CheckCircle, XCircle, Clock, Plus, Trash2 } from "lucide-react"
import type { Booking, BlockedDate } from "@/lib/supabase"

export default function AdminDashboard() {
  const router = useRouter()
  const [token, setToken] = useState<string | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"bookings" | "calendar" | "contacts">("bookings")
  const [newBlock, setNewBlock] = useState({ startDate: "", endDate: "", reason: "" })

  useEffect(() => {
    const t = sessionStorage.getItem("admin_token")
    if (!t) {
      router.push("/admin/login")
      return
    }
    setToken(t)
    fetchData(t)
  }, [])

  const fetchData = async (t: string) => {
    setLoading(true)
    try {
      const [bRes, bdRes] = await Promise.all([
        fetch("/api/admin/bookings", { headers: { "x-admin-token": t } }),
        fetch("/api/admin/block-dates", { headers: { "x-admin-token": t } }),
      ])
      if (!bRes.ok) { router.push("/admin/login"); return }
      const bData = await bRes.json()
      const bdData = await bdRes.json()
      setBookings(bData.bookings || [])
      setBlockedDates(bdData.blockedDates || [])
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

  const addBlockedDate = async () => {
    if (!token || !newBlock.startDate || !newBlock.endDate) return
    await fetch("/api/admin/block-dates", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-token": token },
      body: JSON.stringify(newBlock),
    })
    setNewBlock({ startDate: "", endDate: "", reason: "" })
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

  const signOut = () => {
    sessionStorage.removeItem("admin_token")
    router.push("/admin/login")
  }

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

  const confirmedBookings = bookings.filter((b) => b.status === "confirmed").length
  const pendingBookings = bookings.filter((b) => b.status === "pending").length
  const totalRevenue = bookings
    .filter((b) => b.status === "confirmed")
    .reduce((sum, b) => sum + (b.total_amount || 0), 0)

  return (
    <div className="min-h-screen bg-cream-dark">
      {/* Admin navbar */}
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
        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Confirmed Bookings", value: confirmedBookings, icon: "✅" },
            { label: "Pending Bookings", value: pendingBookings, icon: "⏳" },
            { label: "Total Revenue", value: `€${totalRevenue.toFixed(0)}`, icon: "💶" },
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-sand/40 p-6">
              <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-2">{stat.icon} {stat.label}</p>
              <p className="text-3xl font-light text-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-0 mb-6 border-b border-sand/40">
          {(["bookings", "calendar"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm tracking-wider uppercase capitalize transition-all border-b-2 -mb-px ${
                activeTab === tab
                  ? "border-olive text-olive font-medium"
                  : "border-transparent text-charcoal/50 hover:text-charcoal"
              }`}
            >
              {tab === "bookings" ? "Bookings" : "Block Dates"}
            </button>
          ))}
        </div>

        {/* Bookings tab */}
        {activeTab === "bookings" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl text-charcoal" style={{ fontFamily: "var(--font-heading)" }}>
                All Bookings
              </h2>
              <button onClick={() => token && fetchData(token)} className="flex items-center gap-2 text-sm text-charcoal/50 hover:text-charcoal transition-colors">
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
                      {/* Status actions */}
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

        {/* Block dates tab */}
        {activeTab === "calendar" && (
          <div>
            <h2 className="text-xl text-charcoal mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              Manually Block / Unblock Dates
            </h2>

            {/* Add new block */}
            <div className="bg-white border border-sand/40 p-6 mb-6">
              <h3 className="text-base font-medium text-charcoal mb-4">Add Blocked Period</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">Start Date</label>
                  <input
                    type="date"
                    value={newBlock.startDate}
                    onChange={(e) => setNewBlock({ ...newBlock, startDate: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">End Date</label>
                  <input
                    type="date"
                    value={newBlock.endDate}
                    onChange={(e) => setNewBlock({ ...newBlock, endDate: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-wider uppercase text-charcoal/50 mb-2 block">Reason (optional)</label>
                  <input
                    type="text"
                    value={newBlock.reason}
                    onChange={(e) => setNewBlock({ ...newBlock, reason: e.target.value })}
                    placeholder="Maintenance, personal use..."
                    className="input-field"
                  />
                </div>
              </div>
              <button onClick={addBlockedDate} className="btn-primary flex items-center gap-2">
                <Plus size={14} /> Block These Dates
              </button>
            </div>

            {/* Existing blocks */}
            {blockedDates.length === 0 ? (
              <div className="bg-white border border-sand/40 p-8 text-center text-charcoal/40 text-sm">
                No manually blocked dates
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {blockedDates.map((block) => (
                  <div key={block.id} className="bg-white border border-sand/40 px-5 py-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-charcoal">
                        {block.start_date} → {block.end_date}
                      </p>
                      {block.reason && (
                        <p className="text-xs text-charcoal/40">{block.reason}</p>
                      )}
                      <p className="text-xs text-charcoal/30 mt-0.5 uppercase tracking-wider">{block.source}</p>
                    </div>
                    {block.source === "manual" && (
                      <button
                        onClick={() => deleteBlockedDate(block.id)}
                        className="text-red-400 hover:text-red-600 transition-colors p-2"
                        aria-label="Delete blocked period"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
