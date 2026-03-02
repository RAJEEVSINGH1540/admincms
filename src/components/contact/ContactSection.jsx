import { useState, useEffect, useCallback } from 'react'
import { contactApi } from '../../api/contactApi'
import HeroCard from './cards/HeroCard'
import LocationCard from './cards/LocationCard'
import ContentImageCard from './cards/ContentImageCard'
import FormCard from './cards/FormCard'
import SubmissionsPanel from './SubmissionsPanel'
import HeroModal from './modals/HeroModal'
import LocationModal from './modals/LocationModal'
import ContentImageModal from './modals/ContentImageModal'
import FormModal from './modals/FormModal'

const ContactSection = () => {
  const [pageData, setPageData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [activeTab, setActiveTab] = useState('content')
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const data = await contactApi.getAll()
      if (Array.isArray(data) && data.length > 0) {
        setPageData(data[0])
      } else if (data && !Array.isArray(data) && data.id) {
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
      const res = await contactApi.create({
        heroImages: [],
        heroHeading1: '',
        heroHeading2: '',
        locations: [],
        contentImage: '',
        welcomeQuote1: '',
        welcomeQuote2: '',
        formBackgroundImage: '',
        formHeading: '',
        formFields: [],
        topicOptions: [],
        isActive: true,
      })
      setPageData(res)
      showToast('Contact page created!')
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
        heroImages: pageData.heroImages || [],
        heroHeading1: pageData.heroHeading1 || '',
        heroHeading2: pageData.heroHeading2 || '',
        locations: pageData.locations || [],
        contentImage: pageData.contentImage || '',
        welcomeQuote1: pageData.welcomeQuote1 || '',
        welcomeQuote2: pageData.welcomeQuote2 || '',
        formBackgroundImage: '',
        formHeading: pageData.formHeading || '',
        formFields: pageData.formFields || [],
        topicOptions: pageData.topicOptions || [],
        isActive: pageData.isActive !== undefined ? pageData.isActive : true,
        ...updatedFields,
      }
      const res = await contactApi.update(pageData.id, payload)
      setPageData(res)
      setActiveModal(null)
      showToast('Updated successfully!')
    } catch (err) {
      showToast(err.message || 'Failed to update', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDeletePage = async () => {
    if (!pageData?.id) return
    if (!confirm('Are you sure you want to delete the entire contact page?')) return
    try {
      setSaving(true)
      await contactApi.delete(pageData.id)
      setPageData(null)
      showToast('Contact page deleted')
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
          <p className="text-sm text-gray-400">Loading contact page...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-[slideUp_0.3s_ease] ${
          toast.type === 'error'
            ? 'bg-red-50 text-red-700 border border-red-200'
            : 'bg-green-50 text-green-700 border border-green-200'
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
            <h1 className="text-2xl font-bold text-black">Contact Us</h1>
            <p className="text-sm text-gray-500 mt-1">Manage contact page content and form submissions</p>
          </div>
          <div className="flex items-center gap-3">
            {pageData && (
              <>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                  pageData.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {pageData.isActive ? 'Active' : 'Inactive'}
                </span>
                <button onClick={handleDeletePage} disabled={saving}
                  className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all disabled:opacity-40 cursor-pointer">
                  Delete Page
                </button>
              </>
            )}
          </div>
        </div>

        {pageData && (
          <div className="flex gap-1 mt-5 border-b border-gray-200">
            {[
              { key: 'content', label: 'Page Content' },
              { key: 'submissions', label: 'Submissions' },
            ].map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-2.5 text-sm font-medium transition-all cursor-pointer border-b-2 -mb-px ${
                  activeTab === tab.key
                    ? 'border-redrose-600 text-redrose-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      {!pageData ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-redrose-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-black mb-2">No Contact Page Found</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
            Create an empty contact page and fill in sections as needed. Everything is optional.
          </p>
          <button onClick={handleCreate} disabled={saving}
            className="bg-redrose-600 hover:bg-redrose-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm">
            {saving ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />
                Creating...
              </span>
            ) : 'Create Contact Page'}
          </button>
        </div>
      ) : activeTab === 'content' ? (
        <div className="space-y-6 mt-6">
          <HeroCard
            data={{
              images: pageData.heroImages || [],
              heading1: pageData.heroHeading1,
              heading2: pageData.heroHeading2,
            }}
            onEdit={() => setActiveModal('hero')}
            disabled={saving}
          />
          <LocationCard
            data={pageData.locations || []}
            onEdit={() => setActiveModal('location')}
            disabled={saving}
          />
          <ContentImageCard
            data={{
              image: pageData.contentImage,
              quote1: pageData.welcomeQuote1,
              quote2: pageData.welcomeQuote2,
            }}
            onEdit={() => setActiveModal('contentImage')}
            disabled={saving}
          />
          <FormCard
            data={{
              heading: pageData.formHeading,
              fields: pageData.formFields || [],
              topicOptions: pageData.topicOptions || [],
            }}
            onEdit={() => setActiveModal('form')}
            disabled={saving}
          />
        </div>
      ) : (
        <div className="mt-6">
          <SubmissionsPanel />
        </div>
      )}

      {/* Modals */}
      {activeModal === 'hero' && (
        <HeroModal
          data={{
            images: pageData?.heroImages || [],
            heading1: pageData?.heroHeading1 || '',
            heading2: pageData?.heroHeading2 || '',
          }}
          onSave={(d) => handleUpdate({
            heroImages: d.images,
            heroHeading1: d.heading1,
            heroHeading2: d.heading2,
          })}
          onClose={() => setActiveModal(null)}
          saving={saving}
        />
      )}
      {activeModal === 'location' && (
        <LocationModal
          data={pageData?.locations || []}
          onSave={(locations) => handleUpdate({ locations })}
          onClose={() => setActiveModal(null)}
          saving={saving}
        />
      )}
      {activeModal === 'contentImage' && (
        <ContentImageModal
          data={{
            image: pageData?.contentImage || '',
            quote1: pageData?.welcomeQuote1 || '',
            quote2: pageData?.welcomeQuote2 || '',
          }}
          onSave={(d) => handleUpdate({
            contentImage: d.image,
            welcomeQuote1: d.quote1,
            welcomeQuote2: d.quote2,
          })}
          onClose={() => setActiveModal(null)}
          saving={saving}
        />
      )}
      {activeModal === 'form' && (
        <FormModal
          data={{
            heading: pageData?.formHeading || '',
            fields: pageData?.formFields || [],
            topicOptions: pageData?.topicOptions || [],
          }}
          onSave={(d) => handleUpdate({
            formHeading: d.heading,
            formBackgroundImage: '',
            formFields: d.fields,
            topicOptions: d.topicOptions,
          })}
          onClose={() => setActiveModal(null)}
          saving={saving}
        />
      )}
    </div>
  )
}

export default ContactSection