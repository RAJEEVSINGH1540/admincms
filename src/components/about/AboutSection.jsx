import { useEffect, useState } from 'react'
import useAboutData from '../../hooks/useAboutData'
import useToast from '../../hooks/useToast'
import BannerCard from './BannerCard'
import ContentImageCard from './ContentImageCard'
import FeatureImageCard from './FeatureImageCard'
import BulletSectionCard from './BulletSectionCard'
import EditModal from '../modals/EditModal'
import DeleteConfirmModal from '../modals/DeleteConfirmModal'
import AddSectionModal from '../modals/AddSectionModal'
import Loader from '../ui/Loader'
import ErrorState from '../ui/ErrorState'
import Toast from '../ui/Toast'

const AboutSection = () => {
  const {
    aboutData, loading, saving, error,
    fetchData, saveSection, clearField, removeBullet,
    createNewSection, removeSection, getSectionData,
  } = useAboutData()

  const { toast, showToast } = useToast()
  const [editModal, setEditModal] = useState({ open: false, section: null, data: null })
  const [deleteModal, setDeleteModal] = useState({ open: false, section: null, field: null, isSection: false })
  const [addSectionModal, setAddSectionModal] = useState(false)

  useEffect(() => { fetchData() }, [fetchData])

  const openEdit = (key) => setEditModal({ open: true, section: key, data: getSectionData(key) })
  const closeEdit = () => setEditModal({ open: false, section: null, data: null })

  const handleSave = async (key, data) => {
    const result = await saveSection(key, data)
    if (result.success) { closeEdit(); showToast('Content updated!', 'success') }
    else showToast(result.error || 'Failed to save', 'error')
  }

  const openDelete = (key, field, isSection = false) => {
    setDeleteModal({ open: true, section: key, field, isSection })
  }
  const closeDelete = () => setDeleteModal({ open: false, section: null, field: null, isSection: false })

  const handleDelete = async () => {
    const { section, field, isSection } = deleteModal
    let result
    if (isSection) {
      result = await removeSection(section)
    } else {
      result = await clearField(section, field)
    }
    if (result.success) { closeDelete(); showToast(isSection ? 'Section deleted!' : 'Content cleared!', 'delete') }
    else showToast(result.error || 'Failed', 'error')
  }

  const handleDeleteBullet = async (key, index) => {
    const result = await removeBullet(key, index)
    if (result.success) showToast('Bullet removed!', 'delete')
    else showToast(result.error || 'Failed', 'error')
  }

  const handleAddSection = async (key, data) => {
    const result = await createNewSection(key, data)
    if (result.success) { setAddSectionModal(false); showToast('Section created!', 'success') }
    else showToast(result.error || 'Failed', 'error')
  }

  const sections = aboutData?.sections || []
  const existingSectionKeys = sections.map((s) => s.sectionKey)

  if (loading) return <Loader message="Loading about page data..." />
  if (error) return <ErrorState message={error} onRetry={fetchData} />

  return (
    <div className="max-w-6xl mx-auto p-3 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-black">
            About Section <span className="text-redrose-600">CMS</span>
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Manage your About page content</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={fetchData} disabled={saving} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50 text-sm">
            <svg className={`size-4 text-gray-500 ${saving ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="text-gray-600 hidden sm:inline">Refresh</span>
          </button>
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-sm">
            <div className="size-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-gray-500">Connected</span>
          </div>
        </div>
      </div>

      <BannerCard data={aboutData?.banner} onEdit={() => openEdit('banner')} onDelete={() => openDelete('banner', 'all')} disabled={saving} />
      <ContentImageCard data={aboutData?.contentImage} onEdit={() => openEdit('contentImage')} onDelete={() => openDelete('contentImage', 'all')} disabled={saving} />
      <FeatureImageCard data={aboutData?.featureImage} onEdit={() => openEdit('featureImage')} onDelete={() => openDelete('featureImage', 'image')} disabled={saving} />

      {/* Sections Header */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="size-3 rounded-full bg-redrose-600" />
          <h2 className="text-lg sm:text-xl font-bold text-black">Bullet Sections</h2>
          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{sections.length}</span>
        </div>
        <button onClick={() => setAddSectionModal(true)} disabled={saving} className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-redrose-600 hover:bg-redrose-700 disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer text-xs sm:text-sm font-medium shadow-sm shadow-redrose-600/20">
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Section
        </button>
      </div>

      {/* All Sections */}
      {sections.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {sections.map((section, index) => (
            <BulletSectionCard
              key={section.sectionKey}
              title={`Section ${index + 1} (${section.sectionKey})`}
              data={section}
              onEdit={() => openEdit(section.sectionKey)}
              onDelete={() => openDelete(section.sectionKey, 'bullets')}
              onDeleteBullet={(i) => handleDeleteBullet(section.sectionKey, i)}
              onDeleteSection={() => openDelete(section.sectionKey, null, true)}
              disabled={saving}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
          <svg className="size-12 mx-auto mb-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <p className="text-gray-400 text-sm">No sections yet. Click "Add Section" to create one.</p>
        </div>
      )}

      {editModal.open && <EditModal sectionKey={editModal.section} data={editModal.data} onSave={handleSave} onClose={closeEdit} saving={saving} />}
      {deleteModal.open && <DeleteConfirmModal onConfirm={handleDelete} onCancel={closeDelete} saving={saving} isSection={deleteModal.isSection} />}
      {addSectionModal && <AddSectionModal onSave={handleAddSection} onClose={() => setAddSectionModal(false)} saving={saving} existingSections={existingSectionKeys} />}
      {toast.show && <Toast message={toast.message} type={toast.type} />}
    </div>
  )
}

export default AboutSection