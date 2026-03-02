import { useState } from 'react'
import RichTextEditor from '../editor/RichTextEditor'

const INPUT_CLASS = 'w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-redrose-600 focus:ring-2 focus:ring-redrose-600/20 transition-all text-sm sm:text-base'

const GalleryCategoryModal = ({ data, onSave, onClose, saving }) => {
  const [title, setTitle] = useState(data?.title || '')
  const [coverImage, setCoverImage] = useState(data?.coverImage || '')
  const [error, setError] = useState(null)
  const [imgError, setImgError] = useState(false)

  const isEdit = !!data

  const handleSubmit = () => {
    if (!title?.replace(/<[^>]*>/g, '').trim()) { setError('Title is required'); return }
    onSave({ title, coverImage, images: data?.images || [], displayOrder: data?.displayOrder || 0 })
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-60 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-lg max-h-[95vh] overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className={`size-8 sm:size-10 rounded-xl flex items-center justify-center ${isEdit ? 'bg-redrose-50' : 'bg-green-50'}`}>
              <svg className={`size-4 sm:size-5 ${isEdit ? 'text-redrose-600' : 'text-green-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isEdit ? 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' : 'M12 4v16m8-8H4'} />
              </svg>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-black">{isEdit ? 'Edit Category' : 'New Category'}</h3>
          </div>
          <button onClick={onClose} disabled={saving} className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-100 cursor-pointer disabled:opacity-50">
            <svg className="size-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto max-h-[calc(95vh-8rem)]">
          {error && (
            <div className="p-3 bg-redrose-50 border border-redrose-200 rounded-xl text-sm text-redrose-600">{error}</div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-black">Title <span className="text-redrose-600">*</span></label>
            <RichTextEditor value={title} onChange={(val) => { setTitle(val); if (error) setError(null) }} placeholder="e.g. Diwali Celebration 2024" height="80px" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-black">Cover Image URL</label>
            <input type="text" value={coverImage} onChange={(e) => { setCoverImage(e.target.value); setImgError(false) }} className={INPUT_CLASS} placeholder="https://example.com/cover.jpg" />
            {coverImage?.trim() && (
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                {!imgError ? (
                  <img src={coverImage} alt="Cover Preview" className="w-full h-32 sm:h-40 object-cover block" onError={() => setImgError(true)} />
                ) : (
                  <div className="w-full h-32 bg-gray-100 flex items-center justify-center">
                    <p className="text-xs text-gray-400">Failed to load</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 bg-gray-50">
          <button onClick={onClose} disabled={saving} className="px-4 sm:px-5 py-2 sm:py-2.5 text-sm bg-white hover:bg-gray-100 text-gray-600 border border-gray-200 rounded-xl cursor-pointer disabled:opacity-50">Cancel</button>
          <button onClick={handleSubmit} disabled={saving} className="px-4 sm:px-5 py-2 sm:py-2.5 text-sm bg-redrose-600 hover:bg-redrose-700 disabled:opacity-50 text-white rounded-xl cursor-pointer flex items-center gap-2 shadow-md shadow-redrose-600/25">
            {saving ? (<><div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>) : (<>{isEdit ? 'Update' : 'Create'}</>)}
          </button>
        </div>
      </div>
    </div>
  )
}

export default GalleryCategoryModal