// src/components/aboutus/VerticalsEditor.jsx
import { useState, useRef } from 'react'
import aboutUsApi from '../../api/aboutUsApi'

const IMAGE_SLOTS = [
  { num: 1, label: 'Image 1', urlKey: 'image1Url', altKey: 'image1Alt' },
  { num: 2, label: 'Image 2', urlKey: 'image2Url', altKey: 'image2Alt' },
  { num: 3, label: 'Image 3', urlKey: 'image3Url', altKey: 'image3Alt' },
]

export default function VerticalsEditor({ data, onRefresh }) {
  const [title, setTitle] = useState(data?.title || '')
  const [alt1, setAlt1] = useState(data?.image1Alt || '')
  const [alt2, setAlt2] = useState(data?.image2Alt || '')
  const [alt3, setAlt3] = useState(data?.image3Alt || '')
  const [saving, setSaving] = useState(false)
  const [uploadingSlot, setUploadingSlot] = useState(null)
  const [toast, setToast] = useState(null)
  const fileInputRefs = useRef({})

  const altStates = { 1: alt1, 2: alt2, 3: alt3 }
  const altSetters = { 1: setAlt1, 2: setAlt2, 3: setAlt3 }

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      await aboutUsApi.updateVerticals({
        title,
        image1Alt: alt1,
        image2Alt: alt2,
        image3Alt: alt3,
      })
      showToast('Business Verticals updated successfully!')
      onRefresh()
    } catch (err) {
      showToast(err.message || 'Failed to save', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleImageUpload = async (imageNumber, e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      showToast('Please select an image file', 'error')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast('Image must be less than 10MB', 'error')
      return
    }

    try {
      setUploadingSlot(imageNumber)
      await aboutUsApi.uploadVerticalsImage(imageNumber, file)
      showToast(`Image ${imageNumber} uploaded successfully!`)
      onRefresh()
    } catch (err) {
      showToast(err.message || 'Failed to upload image', 'error')
    } finally {
      setUploadingSlot(null)
      const ref = fileInputRefs.current[imageNumber]
      if (ref) ref.value = ''
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 animate-[slideUp_0.3s_ease-out] ${
            toast.type === 'error'
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-green-50 text-green-700 border border-green-200'
          }`}
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {toast.type === 'error' ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            )}
          </svg>
          {toast.message}
        </div>
      )}

      {/* Section Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
        <div className="size-10 rounded-xl bg-blue-50 flex items-center justify-center">
          <svg className="size-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Business Verticals</h2>
          <p className="text-sm text-gray-500">Title and three vertical images</p>
        </div>
      </div>

      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Section Title</label>
        <textarea
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. We are actively involved in three main business verticals, namely"
          rows={2}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-redrose-500/20 focus:border-redrose-500 outline-none transition-all text-sm resize-none"
        />
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {IMAGE_SLOTS.map((slot) => (
          <div key={slot.num} className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">{slot.label}</label>

            {/* Image Preview */}
            <div className="w-full aspect-[3/4] rounded-xl border-2 border-dashed border-gray-200 overflow-hidden bg-gray-50 flex items-center justify-center relative group">
              {data?.[slot.urlKey] ? (
                <>
                  <img
                    src={data[slot.urlKey]}
                    alt={data[slot.altKey] || slot.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => fileInputRefs.current[slot.num]?.click()}
                      disabled={uploadingSlot === slot.num}
                      className="px-3 py-2 bg-white text-gray-800 rounded-lg text-xs font-medium hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      {uploadingSlot === slot.num ? 'Uploading...' : 'Replace'}
                    </button>
                  </div>
                </>
              ) : (
                <div
                  className="text-center p-4 cursor-pointer w-full h-full flex flex-col items-center justify-center"
                  onClick={() => fileInputRefs.current[slot.num]?.click()}
                >
                  <svg className="size-10 text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                  <p className="text-xs text-gray-400">Click to upload</p>
                </div>
              )}
            </div>

            {/* Hidden File Input */}
            <input
              ref={(el) => (fileInputRefs.current[slot.num] = el)}
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(slot.num, e)}
              className="hidden"
            />

            {/* Upload button if image exists */}
            {data?.[slot.urlKey] && (
              <button
                onClick={() => fileInputRefs.current[slot.num]?.click()}
                disabled={uploadingSlot === slot.num}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-xl text-xs font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {uploadingSlot === slot.num ? (
                  <>
                    <svg className="size-3 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Uploading...
                  </>
                ) : (
                  <>
                    <svg className="size-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                    Change Image
                  </>
                )}
              </button>
            )}

            {/* Alt Text */}
            <input
              type="text"
              value={altStates[slot.num]}
              onChange={(e) => altSetters[slot.num](e.target.value)}
              placeholder="Image alt text..."
              className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-redrose-500/20 focus:border-redrose-500 outline-none transition-all text-xs"
            />
          </div>
        ))}
      </div>

      {/* Save */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 bg-redrose-600 text-white rounded-xl text-sm font-medium hover:bg-redrose-700 transition-colors disabled:opacity-50 shadow-lg shadow-redrose-600/25 cursor-pointer"
        >
          {saving ? (
            <>
              <svg className="size-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Saving...
            </>
          ) : (
            <>
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Save Changes
            </>
          )}
        </button>
      </div>

      {/* Preview */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <h3 className="text-sm font-medium text-gray-500 mb-4 flex items-center gap-2">
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Live Preview
        </h3>
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 text-center">
          <h2 className="text-lg font-serif text-black mb-6" style={{ fontSize: 'clamp(18px, 2.5vw, 28px)' }}>
            {title || 'Section title goes here'}
          </h2>
          <div className="grid grid-cols-3 gap-4">
            {IMAGE_SLOTS.map((slot) => (
              <div key={slot.num} className="aspect-[3/4] bg-gray-200 rounded-lg overflow-hidden">
                {data?.[slot.urlKey] ? (
                  <img src={data[slot.urlKey]} alt={altStates[slot.num] || slot.label} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}