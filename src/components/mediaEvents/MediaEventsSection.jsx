// src/components/mediaEvents/MediaEventsSection.jsx
import { useState, useEffect, useCallback } from 'react'
import { mediaEventsApi } from '../../api/mediaEventsApi'
import HeroCard from './cards/HeroCard'
import PressCard from './cards/PressCard'
import EventsCard from './cards/EventsCard'
import AwardsCard from './cards/AwardsCard'
import CoverageCard from './cards/CoverageCard'
import CTACard from './cards/CTACard'
import HeroModal from './modals/HeroModal'
import PressModal from './modals/PressModal'
import EventsModal from './modals/EventsModal'
import AwardsModal from './modals/AwardsModal'
import CoverageModal from './modals/CoverageModal'
import CTAModal from './modals/CTAModal'

const MediaEventsSection = () => {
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
      const data = await mediaEventsApi.get()
      setPageData(data && data.id ? data : null)
    } catch { setPageData(null) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const handleCreate = async () => {
    try {
      setSaving(true)
      const res = await mediaEventsApi.create({
        heroBadgeText: '', heroHeading1: '', heroHighlightWord: '', heroSubtitle: '', heroScrollText: '',
        pressBadge: '', pressHeading: '', pressSubtitle: '',
        eventsBadge: '', eventsHeading: '', eventsSubtitle: '',
        awardsBadge: '', awardsHeading: '', awardsSubtitle: '',
        coverageBadge: '', coverageHeading: '', coverageSubtitle: '',
        ctaHeading: '', ctaHighlightText: '', ctaDescription: '', ctaButtonText: '', ctaPlaceholder: '',
        pressReleases: [], events: [], awards: [], coverages: [], isActive: true,
      })
      if (res?.id) { setPageData(res); showToast('Page created!') }
    } catch (err) { showToast(err.message, 'error') }
    finally { setSaving(false) }
  }

  const handleUpdate = async (fields) => {
    if (!pageData?.id) return
    try {
      setSaving(true)
      const payload = {
        ...pageData,
        pressReleases: pageData.pressReleases || [], events: pageData.events || [],
        awards: pageData.awards || [], coverages: pageData.coverages || [],
        ...fields,
      }
      const res = await mediaEventsApi.update(pageData.id, payload)
      if (res?.id) { setPageData(res); setActiveModal(null); showToast('Updated!') }
    } catch (err) { showToast(err.message, 'error') }
    finally { setSaving(false) }
  }

  const handleDelete = async () => {
    if (!pageData?.id || !confirm('Delete the entire Media & Events page?')) return
    try { setSaving(true); await mediaEventsApi.delete(pageData.id); setPageData(null); showToast('Deleted') }
    catch (err) { showToast(err.message, 'error') }
    finally { setSaving(false) }
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-gray-200 border-t-redrose-600 mx-auto mb-3" />
        <p className="text-sm text-gray-400">Loading...</p>
      </div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {toast && (
        <div className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-[slideUp_0.3s_ease] ${
          toast.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
        }`}>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d={toast.type === 'error' ? 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' : 'M5 13l4 4L19 7'} />
            </svg>
            {toast.message}
          </div>
        </div>
      )}

      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-black">Media & Events</h1>
            <p className="text-sm text-gray-500 mt-1">Manage press releases, events, awards, and media coverage</p>
          </div>
          {pageData && (
            <div className="flex items-center gap-3">
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${pageData.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {pageData.isActive ? 'Active' : 'Inactive'}
              </span>
              <button onClick={handleDelete} disabled={saving} className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all disabled:opacity-40 cursor-pointer">
                Delete Page
              </button>
            </div>
          )}
        </div>
      </div>

      {!pageData ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-redrose-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-black mb-2">No Media & Events Page Found</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">Create the page and manage all sections.</p>
          <button onClick={handleCreate} disabled={saving} className="bg-redrose-600 hover:bg-redrose-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm">
            {saving ? <span className="flex items-center gap-2"><span className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />Creating...</span> : 'Create Page'}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <HeroCard data={pageData} onEdit={() => setActiveModal('hero')} disabled={saving} />
          <PressCard data={pageData} onEdit={() => setActiveModal('press')} disabled={saving} />
          <EventsCard data={pageData} onEdit={() => setActiveModal('events')} disabled={saving} />
          <AwardsCard data={pageData} onEdit={() => setActiveModal('awards')} disabled={saving} />
          <CoverageCard data={pageData} onEdit={() => setActiveModal('coverage')} disabled={saving} />
          <CTACard data={pageData} onEdit={() => setActiveModal('cta')} disabled={saving} />
        </div>
      )}

      {activeModal === 'hero' && <HeroModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />}
      {activeModal === 'press' && <PressModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />}
      {activeModal === 'events' && <EventsModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />}
      {activeModal === 'awards' && <AwardsModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />}
      {activeModal === 'coverage' && <CoverageModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />}
      {activeModal === 'cta' && <CTAModal data={pageData} onSave={handleUpdate} onClose={() => setActiveModal(null)} saving={saving} />}
    </div>
  )
}

export default MediaEventsSection