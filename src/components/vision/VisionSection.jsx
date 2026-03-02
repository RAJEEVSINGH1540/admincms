// src/components/vision/VisionSection.jsx
import { useState, useEffect, useCallback } from 'react'
import { visionApi } from '../../api/visionApi'
import HeroCard from './cards/HeroCard'
import VisionMissionCard from './cards/VisionMissionCard'
import CoreValuesCard from './cards/CoreValuesCard'
import TimelineCard from './cards/TimelineCard'
import StatsCard from './cards/StatsCard'
import CommitmentCard from './cards/CommitmentCard'
import CTACard from './cards/CTACard'
import HeroModal from './modals/HeroModal'
import VisionMissionModal from './modals/VisionMissionModal'
import CoreValuesModal from './modals/CoreValuesModal'
import TimelineModal from './modals/TimelineModal'
import StatsModal from './modals/StatsModal'
import CommitmentModal from './modals/CommitmentModal'
import CTAModal from './modals/CTAModal'

const VisionSection = () => {
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const data = await visionApi.get()
      // data can be null (no page exists) or the page object
      if (data && data.id) {
        setPageData(data)
      } else {
        setPageData(null)
      }
    } catch (err) {
      console.error('Fetch error:', err)
      setPageData(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleCreate = async () => {
    try {
      setSaving(true)
      const res = await visionApi.create({
        heroBadgeText: '',
        heroHeading1: '',
        heroHighlightWord: '',
        heroHeading2: '',
        heroSubtitle: '',
        heroScrollText: '',
        visionLabel: '',
        visionHeading: '',
        visionDescription: '',
        missionLabel: '',
        missionHeading: '',
        missionDescription: '',
        coreValuesBadge: '',
        coreValuesHeading: '',
        coreValuesSubtitle: '',
        timelineBadge: '',
        timelineHeading: '',
        timelineSubtitle: '',
        statsBadge: '',
        statsHeading: '',
        statsSubtitle: '',
        commitmentBadge: '',
        commitmentHeading: '',
        commitmentSubtitle: '',
        commitmentQuote: '',
        commitmentQuoteAuthor: '',
        ctaHeading1: '',
        ctaHighlightText: '',
        ctaDescription: '',
        ctaPrimaryButtonText: '',
        ctaPrimaryButtonLink: '',
        ctaSecondaryButtonText: '',
        ctaSecondaryButtonLink: '',
        ctaTrustLabel: '',
        visionPillars: [],
        missionMetrics: [],
        coreValues: [],
        milestones: [],
        stats: [],
        commitments: [],
        trustBadges: [],
        isActive: true,
      })
      if (res && res.id) {
        setPageData(res)
        showToast('Vision page created!')
      }
    } catch (err) {
      showToast(err.message || 'Failed to create', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleUpdate = async (updatedFields) => {
    if (!pageData?.id) return
    try {
      setSaving(true)
      const payload = {
        heroBadgeText: pageData.heroBadgeText || '',
        heroHeading1: pageData.heroHeading1 || '',
        heroHighlightWord: pageData.heroHighlightWord || '',
        heroHeading2: pageData.heroHeading2 || '',
        heroSubtitle: pageData.heroSubtitle || '',
        heroScrollText: pageData.heroScrollText || '',
        visionLabel: pageData.visionLabel || '',
        visionHeading: pageData.visionHeading || '',
        visionDescription: pageData.visionDescription || '',
        missionLabel: pageData.missionLabel || '',
        missionHeading: pageData.missionHeading || '',
        missionDescription: pageData.missionDescription || '',
        coreValuesBadge: pageData.coreValuesBadge || '',
        coreValuesHeading: pageData.coreValuesHeading || '',
        coreValuesSubtitle: pageData.coreValuesSubtitle || '',
        timelineBadge: pageData.timelineBadge || '',
        timelineHeading: pageData.timelineHeading || '',
        timelineSubtitle: pageData.timelineSubtitle || '',
        statsBadge: pageData.statsBadge || '',
        statsHeading: pageData.statsHeading || '',
        statsSubtitle: pageData.statsSubtitle || '',
        commitmentBadge: pageData.commitmentBadge || '',
        commitmentHeading: pageData.commitmentHeading || '',
        commitmentSubtitle: pageData.commitmentSubtitle || '',
        commitmentQuote: pageData.commitmentQuote || '',
        commitmentQuoteAuthor: pageData.commitmentQuoteAuthor || '',
        ctaHeading1: pageData.ctaHeading1 || '',
        ctaHighlightText: pageData.ctaHighlightText || '',
        ctaDescription: pageData.ctaDescription || '',
        ctaPrimaryButtonText: pageData.ctaPrimaryButtonText || '',
        ctaPrimaryButtonLink: pageData.ctaPrimaryButtonLink || '',
        ctaSecondaryButtonText: pageData.ctaSecondaryButtonText || '',
        ctaSecondaryButtonLink: pageData.ctaSecondaryButtonLink || '',
        ctaTrustLabel: pageData.ctaTrustLabel || '',
        visionPillars: pageData.visionPillars || [],
        missionMetrics: pageData.missionMetrics || [],
        coreValues: pageData.coreValues || [],
        milestones: pageData.milestones || [],
        stats: pageData.stats || [],
        commitments: pageData.commitments || [],
        trustBadges: pageData.trustBadges || [],
        isActive: pageData.isActive !== undefined ? pageData.isActive : true,
        ...updatedFields,
      }
      const res = await visionApi.update(pageData.id, payload)
      if (res && res.id) {
        setPageData(res)
        setActiveModal(null)
        showToast('Updated successfully!')
      }
    } catch (err) {
      showToast(err.message || 'Failed to update', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!pageData?.id) return
    if (!confirm('Delete the entire vision page?')) return
    try {
      setSaving(true)
      await visionApi.delete(pageData.id)
      setPageData(null)
      showToast('Vision page deleted')
    } catch (err) {
      showToast(err.message || 'Failed to delete', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-gray-200 border-t-redrose-600 mx-auto mb-3" />
          <p className="text-sm text-gray-400">Loading vision page...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-[slideUp_0.3s_ease] ${
            toast.type === 'error'
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-green-50 text-green-700 border border-green-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === 'error' ? (
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
            {toast.message}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-black">Vision & Mission</h1>
            <p className="text-sm text-gray-500 mt-1">
              Manage vision page content and sections
            </p>
          </div>
          {pageData && (
            <div className="flex items-center gap-3">
              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${
                  pageData.isActive
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {pageData.isActive ? 'Active' : 'Inactive'}
              </span>
              <button
                onClick={handleDelete}
                disabled={saving}
                className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all disabled:opacity-40 cursor-pointer"
              >
                Delete Page
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      {!pageData ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-redrose-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-redrose-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-black mb-2">No Vision Page Found</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
            Create a vision page and fill in sections as needed.
          </p>
          <button
            onClick={handleCreate}
            disabled={saving}
            className="bg-redrose-600 hover:bg-redrose-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm"
          >
            {saving ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />
                Creating...
              </span>
            ) : (
              'Create Vision Page'
            )}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <HeroCard data={pageData} onEdit={() => setActiveModal('hero')} disabled={saving} />
          <VisionMissionCard data={pageData} onEdit={() => setActiveModal('visionMission')} disabled={saving} />
          <CoreValuesCard data={pageData} onEdit={() => setActiveModal('coreValues')} disabled={saving} />
          <TimelineCard data={pageData} onEdit={() => setActiveModal('timeline')} disabled={saving} />
          <StatsCard data={pageData} onEdit={() => setActiveModal('stats')} disabled={saving} />
          <CommitmentCard data={pageData} onEdit={() => setActiveModal('commitment')} disabled={saving} />
          <CTACard data={pageData} onEdit={() => setActiveModal('cta')} disabled={saving} />
        </div>
      )}

      {/* Modals */}
      {activeModal === 'hero' && (
        <HeroModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />
      )}
      {activeModal === 'visionMission' && (
        <VisionMissionModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />
      )}
      {activeModal === 'coreValues' && (
        <CoreValuesModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />
      )}
      {activeModal === 'timeline' && (
        <TimelineModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />
      )}
      {activeModal === 'stats' && (
        <StatsModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />
      )}
      {activeModal === 'commitment' && (
        <CommitmentModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />
      )}
      {activeModal === 'cta' && (
        <CTAModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />
      )}
    </div>
  )
}

export default VisionSection