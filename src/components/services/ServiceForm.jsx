// src/components/services/ServiceForm.jsx
import { useState, useRef } from 'react'
import serviceApi from '../../api/serviceApi'

const ServiceForm = ({ initialData, onSubmit, onCancel, isEditing = false }) => {
  const [title, setTitle] = useState(initialData?.title || '')
  const [paragraphs, setParagraphs] = useState(
    initialData?.paragraphs?.length > 0 ? initialData.paragraphs : ['']
  )
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(
    initialData?.imageUrl ? serviceApi.getImageUrl(initialData.imageUrl) : null
  )
  const [submitting, setSubmitting] = useState(false)
  const fileInputRef = useRef(null)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert('Image must be less than 10MB')
        return
      }
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => setImagePreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const addParagraph = () => {
    setParagraphs([...paragraphs, ''])
  }

  const updateParagraph = (index, value) => {
    const updated = [...paragraphs]
    updated[index] = value
    setParagraphs(updated)
  }

  const removeParagraph = (index) => {
    if (paragraphs.length === 1) {
      setParagraphs([''])
      return
    }
    setParagraphs(paragraphs.filter((_, i) => i !== index))
  }

  const moveParagraph = (index, direction) => {
    const newIndex = index + direction
    if (newIndex < 0 || newIndex >= paragraphs.length) return
    const updated = [...paragraphs]
    const temp = updated[index]
    updated[index] = updated[newIndex]
    updated[newIndex] = temp
    setParagraphs(updated)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      alert('Title is required')
      return
    }

    const filteredParagraphs = paragraphs.filter((p) => p.trim() !== '')

    setSubmitting(true)
    try {
      await onSubmit({
        title: title.trim(),
        paragraphs: filteredParagraphs,
        image: imageFile,
      })
    } catch (err) {
      // handled by parent
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Service Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter service title..."
          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm
                     focus:outline-none focus:ring-2 focus:ring-redrose-500 focus:border-transparent
                     transition-all duration-200"
          required
        />
      </div>

      {/* Image Upload */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Service Image
        </label>

        {imagePreview ? (
          <div className="relative group">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full max-h-64 object-cover rounded-xl border border-gray-200"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity 
                            rounded-xl flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-white text-gray-900 rounded-lg text-sm font-medium 
                           hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={removeImage}
                className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium 
                           hover:bg-red-600 transition-colors cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center 
                       hover:border-redrose-400 hover:bg-redrose-50/30 transition-all duration-200 cursor-pointer"
          >
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm font-medium text-gray-600">Click to upload image</p>
            <p className="text-xs text-gray-400 mt-1">PNG, JPG, WebP up to 10MB</p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />
      </div>

      {/* Paragraphs */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <label className="text-sm font-semibold text-gray-700">
            Paragraphs ({paragraphs.filter((p) => p.trim()).length})
          </label>
          <button
            type="button"
            onClick={addParagraph}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-redrose-600 
                       bg-redrose-50 rounded-lg hover:bg-redrose-100 transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Paragraph
          </button>
        </div>

        <div className="space-y-3">
          {paragraphs.map((para, index) => (
            <div key={index} className="group relative">
              <div className="flex items-start gap-2">
                {/* Drag / Order buttons */}
                <div className="flex flex-col gap-1 pt-2.5 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => moveParagraph(index, -1)}
                    disabled={index === 0}
                    className="w-6 h-6 flex items-center justify-center rounded text-gray-400 
                               hover:text-gray-600 hover:bg-gray-100 disabled:opacity-30 
                               disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => moveParagraph(index, 1)}
                    disabled={index === paragraphs.length - 1}
                    className="w-6 h-6 flex items-center justify-center rounded text-gray-400 
                               hover:text-gray-600 hover:bg-gray-100 disabled:opacity-30 
                               disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>

                {/* Number badge */}
                <span className="w-7 h-7 flex items-center justify-center bg-gray-100 rounded-lg 
                                 text-xs font-bold text-gray-500 mt-2.5 flex-shrink-0">
                  {index + 1}
                </span>

                {/* Textarea */}
                <textarea
                  value={para}
                  onChange={(e) => updateParagraph(index, e.target.value)}
                  placeholder={`Paragraph ${index + 1}...`}
                  rows={3}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-sm resize-y
                             focus:outline-none focus:ring-2 focus:ring-redrose-500 focus:border-transparent
                             transition-all duration-200 min-h-[80px]"
                />

                {/* Delete */}
                <button
                  type="button"
                  onClick={() => removeParagraph(index)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 
                             hover:text-red-500 hover:bg-red-50 transition-colors mt-2.5 
                             flex-shrink-0 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl 
                     hover:bg-gray-200 transition-colors disabled:opacity-50 cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting || !title.trim()}
          className="px-6 py-2.5 text-sm font-medium text-white bg-redrose-600 rounded-xl 
                     hover:bg-redrose-700 transition-colors disabled:opacity-50 
                     shadow-lg shadow-redrose-600/20 flex items-center gap-2 cursor-pointer"
        >
          {submitting && (
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          )}
          {isEditing ? 'Update Service' : 'Create Service'}
        </button>
      </div>
    </form>
  )
}

export default ServiceForm