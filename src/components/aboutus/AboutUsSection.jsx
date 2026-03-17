// src/components/aboutus/AboutUsSection.jsx
import { useState, useEffect, useCallback } from 'react'
import aboutUsApi from '../../api/aboutUsApi'
import GlanceEditor from './GlanceEditor'
import ThinkingBigEditor from './ThinkingBigEditor'
import VerticalsEditor from './VerticalsEditor'

const TABS = [
  {
    id: 'glance',
    label: 'At A Glance',
    icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
  },
  {
    id: 'thinking',
    label: 'Thinking Big',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
  },
  {
    id: 'verticals',
    label: 'Business Verticals',
    icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z',
  },
]

export default function AboutUsSection() {
  const [activeTab, setActiveTab] = useState('glance')
  const [glanceData, setGlanceData] = useState(null)
  const [thinkingData, setThinkingData] = useState(null)
  const [verticalsData, setVerticalsData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const [glanceRes, thinkingRes, verticalsRes] = await Promise.all([
        aboutUsApi.getGlance(),
        aboutUsApi.getThinking(),
        aboutUsApi.getVerticals(),
      ])
      setGlanceData(glanceRes.data)
      setThinkingData(thinkingRes.data)
      setVerticalsData(verticalsRes.data)
    } catch (err) {
      setError(err.message || 'Failed to load About Us data')
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchGlance = useCallback(async () => {
    try {
      const res = await aboutUsApi.getGlance()
      setGlanceData(res.data)
    } catch (err) {
      console.error('Failed to refresh glance:', err)
    }
  }, [])

  const fetchThinking = useCallback(async () => {
    try {
      const res = await aboutUsApi.getThinking()
      setThinkingData(res.data)
    } catch (err) {
      console.error('Failed to refresh thinking:', err)
    }
  }, [])

  const fetchVerticals = useCallback(async () => {
    try {
      const res = await aboutUsApi.getVerticals()
      setVerticalsData(res.data)
    } catch (err) {
      console.error('Failed to refresh verticals:', err)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-48" />
          <div className="h-12 bg-gray-200 rounded" />
          <div className="h-96 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
          <svg className="size-12 text-red-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <p className="text-red-700 font-medium mb-2">Failed to load data</p>
          <p className="text-red-500 text-sm mb-4">{error}</p>
          <button
            onClick={fetchAll}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">About Us</h1>
        <p className="text-gray-500 mt-1 text-sm">Manage the About Us page content across three sections</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
              activeTab === tab.id
                ? 'bg-redrose-600 text-white shadow-lg shadow-redrose-600/25'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={tab.icon} />
            </svg>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
        {activeTab === 'glance' && <GlanceEditor data={glanceData} onRefresh={fetchGlance} />}
        {activeTab === 'thinking' && <ThinkingBigEditor data={thinkingData} onRefresh={fetchThinking} />}
        {activeTab === 'verticals' && <VerticalsEditor data={verticalsData} onRefresh={fetchVerticals} />}
      </div>
    </div>
  )
}