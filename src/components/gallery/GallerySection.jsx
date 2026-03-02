import { useEffect, useState } from 'react'
import useGalleryData from '../../hooks/useGalleryData'
import useToast from '../../hooks/useToast'
import GalleryCategoryCard from './GalleryCategoryCard'
import GalleryCategoryModal from './GalleryCategoryModal'
import GalleryImagesModal from './GalleryImagesModal'
import DeleteConfirmModal from '../modals/DeleteConfirmModal'
import Loader from '../ui/Loader'
import ErrorState from '../ui/ErrorState'
import Toast from '../ui/Toast'

const GallerySection = () => {
  const {
    categories, loading, saving, error,
    fetchData, createCategory, updateCategory, deleteCategory,
    addImage, removeImage,
  } = useGalleryData()

  const { toast, showToast } = useToast()
  const [categoryModal, setCategoryModal] = useState({ open: false, data: null })
  const [imagesModal, setImagesModal] = useState({ open: false, category: null })
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null })

  useEffect(() => { fetchData() }, [fetchData])

  const handleCreateCategory = async (data) => {
    const result = await createCategory(data)
    if (result.success) { setCategoryModal({ open: false, data: null }); showToast('Category created!', 'success') }
    else showToast(result.error || 'Failed', 'error')
  }

  const handleUpdateCategory = async (id, data) => {
    const result = await updateCategory(id, data)
    if (result.success) { setCategoryModal({ open: false, data: null }); showToast('Category updated!', 'success') }
    else showToast(result.error || 'Failed', 'error')
  }

  const handleDeleteCategory = async () => {
    const result = await deleteCategory(deleteModal.id)
    if (result.success) { setDeleteModal({ open: false, id: null }); showToast('Category deleted!', 'delete') }
    else showToast(result.error || 'Failed', 'error')
  }

  const handleAddImage = async (id, url) => {
    const result = await addImage(id, url)
    if (result.success) showToast('Image added!', 'success')
    else showToast(result.error || 'Failed', 'error')
  }

  const handleRemoveImage = async (id, index) => {
    const result = await removeImage(id, index)
    if (result.success) showToast('Image removed!', 'delete')
    else showToast(result.error || 'Failed', 'error')
  }

  if (loading) return <Loader message="Loading gallery..." />
  if (error) return <ErrorState message={error} onRetry={fetchData} />

  return (
    <div className="max-w-6xl mx-auto p-3 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-black">
            Photo Gallery <span className="text-redrose-600">CMS</span>
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Manage photo gallery categories and images</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={fetchData} disabled={saving} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50 text-sm">
            <svg className={`size-4 text-gray-500 ${saving ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="text-gray-600 hidden sm:inline">Refresh</span>
          </button>
          <button onClick={() => setCategoryModal({ open: true, data: null })} disabled={saving} className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-redrose-600 hover:bg-redrose-700 disabled:opacity-50 text-white rounded-lg transition-colors cursor-pointer text-xs sm:text-sm font-medium shadow-sm shadow-redrose-600/20">
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Category
          </button>
        </div>
      </div>

      {/* Categories Grid */}
      {categories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <GalleryCategoryCard
              key={cat.id}
              category={cat}
              onEdit={() => setCategoryModal({ open: true, data: cat })}
              onDelete={() => setDeleteModal({ open: true, id: cat.id })}
              onManageImages={() => setImagesModal({ open: true, category: cat })}
              disabled={saving}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
          <svg className="size-16 mx-auto mb-4 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-gray-400 mb-4">No gallery categories yet</p>
          <button onClick={() => setCategoryModal({ open: true, data: null })} className="px-6 py-2.5 bg-redrose-600 hover:bg-redrose-700 text-white rounded-lg text-sm font-medium cursor-pointer shadow-sm shadow-redrose-600/20">
            Create First Category
          </button>
        </div>
      )}

      {/* Modals */}
      {categoryModal.open && (
        <GalleryCategoryModal
          data={categoryModal.data}
          onSave={categoryModal.data ? (data) => handleUpdateCategory(categoryModal.data.id, data) : handleCreateCategory}
          onClose={() => setCategoryModal({ open: false, data: null })}
          saving={saving}
        />
      )}
      {imagesModal.open && (
        <GalleryImagesModal
          category={imagesModal.category}
          categories={categories}
          onAddImage={handleAddImage}
          onRemoveImage={handleRemoveImage}
          onClose={() => { setImagesModal({ open: false, category: null }); fetchData() }}
          saving={saving}
        />
      )}
      {deleteModal.open && (
        <DeleteConfirmModal onConfirm={handleDeleteCategory} onCancel={() => setDeleteModal({ open: false, id: null })} saving={saving} isSection={true} />
      )}
      {toast.show && <Toast message={toast.message} type={toast.type} />}
    </div>
  )
}

export default GallerySection