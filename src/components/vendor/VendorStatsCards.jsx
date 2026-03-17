import { useState, useEffect } from 'react'
import { getVendorStats } from '../../api/vendorApi'

const VendorStatsCards = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await getVendorStats()
      setStats(res.data)
    } catch (err) {
      console.error('Failed to fetch stats:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-20 mb-2" />
            <div className="h-8 bg-gray-200 rounded w-12" />
          </div>
        ))}
      </div>
    )
  }

  if (!stats) return null

  const cards = [
    { label: 'Total Vendors', value: stats.totalVendors, color: 'text-gray-900', bg: 'bg-gray-50' },
    { label: 'Pending', value: stats.pendingVerification, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Verified', value: stats.verified, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Rejected', value: stats.rejected, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Unread Alerts', value: stats.unreadNotifications, color: 'text-blue-600', bg: 'bg-blue-50' },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, i) => (
        <div key={i} className={`${card.bg} border border-gray-200 rounded-xl p-4`}>
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{card.label}</p>
          <p className={`text-2xl font-bold mt-1 ${card.color}`}>{card.value}</p>
        </div>
      ))}
    </div>
  )
}

export default VendorStatsCards