import { useState, useEffect, useCallback } from 'react'
import { homeApi } from '../../api/homeApi'
import HeroVideoCard from './cards/HeroVideoCard'
import ContentVideoCard from './cards/ContentVideoCard'
import HeroVideoModal from './modals/HeroVideoModal'
import ContentVideoModal from './modals/ContentVideoModal'

const HomeSection = () => {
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
      const response = await homeApi.getAll()
      const list = response?.data || response
      if (Array.isArray(list) && list.length > 0) {
        setPageData(list[0])
      } else if (list && !Array.isArray(list) && list.id) {
        setPageData(list)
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

  useEffect(() => { fetchData() }, [fetchData])

  const handleCreate = async () => {
    try {
      setSaving(true)
      const response = await homeApi.create({ heroHeading: '', heroParagraph: '', isActive: true })
      setPageData(response?.data || response)
      showToast('Home page created!')
    } catch (err) {
      showToast(err.message || 'Failed to create', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleUpdateHeroVideo = async (modalData) => {
    if (!pageData?.id) return
    try {
      setSaving(true)
      const payload = {
        heroHeading: modalData.heading,
        heroParagraph: modalData.paragraph,
        isActive: pageData.isActive ?? true,
      }

      if (modalData.videoFile) {
        payload.heroVideo = modalData.videoFile
      } else if (modalData.existingVideoUrl) {
        payload.heroVideoUrl = modalData.existingVideoUrl
      } else if (modalData.removeVideo) {
        payload.heroVideoUrl = ''
      }

      if (pageData.contentVideoUrl) {
        payload.contentVideoUrl = pageData.contentVideoUrl
      }

      const response = await homeApi.update(pageData.id, payload)
      setPageData(response?.data || response)
      setActiveModal(null)
      showToast('Hero video updated!')
    } catch (err) {
      showToast(err.message || 'Failed to update', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleUpdateContentVideo = async (modalData) => {
    if (!pageData?.id) return
    try {
      setSaving(true)
      const payload = {
        heroHeading: pageData.heroHeading || '',
        heroParagraph: pageData.heroParagraph || '',
        isActive: pageData.isActive ?? true,
      }

      if (pageData.heroVideoUrl) {
        payload.heroVideoUrl = pageData.heroVideoUrl
      }

      if (modalData.videoFile) {
        payload.contentVideo = modalData.videoFile
      } else if (modalData.existingVideoUrl) {
        payload.contentVideoUrl = modalData.existingVideoUrl
      } else if (modalData.removeVideo) {
        payload.contentVideoUrl = ''
      }

      const response = await homeApi.update(pageData.id, payload)
      setPageData(response?.data || response)
      setActiveModal(null)
      showToast('Content video updated!')
    } catch (err) {
      showToast(err.message || 'Failed to update', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDeletePage = async () => {
    if (!pageData?.id) return
    if (!confirm('Delete the entire home page?')) return
    try {
      setSaving(true)
      await homeApi.delete(pageData.id)
      setPageData(null)
      showToast('Home page deleted')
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
          <p className="text-sm text-gray-400">Loading home page...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-20 right-4 z-[80] px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-[slideUp_0.3s_ease] ${
          toast.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
        }`}>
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
            <h1 className="text-2xl font-bold text-black">Home Page</h1>
            <p className="text-sm text-gray-500 mt-1">Manage hero video and content video sections</p>
          </div>
          {pageData && (
            <div className="flex items-center gap-3">
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                pageData.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
              }`}>
                {pageData.isActive ? 'Active' : 'Inactive'}
              </span>
              <button onClick={handleDeletePage} disabled={saving}
                className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all disabled:opacity-40 cursor-pointer">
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
            <svg className="w-8 h-8 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-black mb-2">No Home Page Found</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
            Create the home page to manage hero video and content video sections.
          </p>
          <button onClick={handleCreate} disabled={saving}
            className="bg-redrose-600 hover:bg-redrose-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm">
            {saving ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />
                Creating...
              </span>
            ) : 'Create Home Page'}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <HeroVideoCard
            data={{ videoUrl: pageData.heroVideoUrl || '', heading: pageData.heroHeading || '', paragraph: pageData.heroParagraph || '' }}
            onEdit={() => setActiveModal('heroVideo')}
            disabled={saving}
          />
          <ContentVideoCard
            data={{ videoUrl: pageData.contentVideoUrl || '' }}
            onEdit={() => setActiveModal('contentVideo')}
            disabled={saving}
          />
        </div>
      )}

      {/* Modals */}
      {activeModal === 'heroVideo' && (
        <HeroVideoModal
          data={{ videoUrl: pageData?.heroVideoUrl || '', heading: pageData?.heroHeading || '', paragraph: pageData?.heroParagraph || '' }}
          onSave={handleUpdateHeroVideo}
          onClose={() => setActiveModal(null)}
          saving={saving}
        />
      )}
      {activeModal === 'contentVideo' && (
        <ContentVideoModal
          data={{ videoUrl: pageData?.contentVideoUrl || '' }}
          onSave={handleUpdateContentVideo}
          onClose={() => setActiveModal(null)}
          saving={saving}
        />
      )}
    </div>
  )
}

export default HomeSection