// src/components/mediaDetail/MediaDetailArticleEditor.jsx
import { useRef } from 'react'

const BASE_URL = 'http://localhost:8080'

const MediaDetailArticleEditor = ({ data, setData, contentImageFile, setContentImageFile }) => {
  const contentImageRef = useRef(null)

  const handleContentImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setContentImageFile(file)
      const previewUrl = URL.createObjectURL(file)
      setData((prev) => ({ ...prev, contentImageUrl: previewUrl }))
    }
  }

  const getImageSrc = (url) => {
    if (!url) return null
    if (url.startsWith('blob:') || url.startsWith('http')) return url
    return `${BASE_URL}${url}`
  }

  const handleFieldChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }))
  }

  const handleParagraphChange = (field, index, value) => {
    setData((prev) => {
      const updated = [...(prev[field] || [])]
      updated[index] = value
      return { ...prev, [field]: updated }
    })
  }

  const addParagraph = (field) => {
    setData((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), ''],
    }))
  }

  const removeParagraph = (field, index) => {
    setData((prev) => {
      const updated = [...(prev[field] || [])]
      updated.splice(index, 1)
      return { ...prev, [field]: updated }
    })
  }

  const renderParagraphEditor = (field, label, description) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <label className="block text-sm font-semibold text-black">{label}</label>
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        </div>
        <button
          onClick={() => addParagraph(field)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-redrose-600 bg-redrose-50 rounded-lg hover:bg-redrose-100 transition-colors cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add Paragraph
        </button>
      </div>

      {(data[field] || []).map((para, index) => (
        <div key={index} className="relative group">
          <div className="flex items-start gap-3">
            <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-500 mt-2">
              {index + 1}
            </span>
            <textarea
              value={para}
              onChange={(e) => handleParagraphChange(field, index, e.target.value)}
              rows={4}
              placeholder={`Paragraph ${index + 1} content...`}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-redrose-500/20 focus:border-redrose-500 outline-none transition-all text-sm resize-none"
            />
            {(data[field] || []).length > 1 && (
              <button
                onClick={() => removeParagraph(field, index)}
                className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center mt-2 transition-colors cursor-pointer"
                title="Remove paragraph"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Section Title */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
          <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-black">Article Content</h2>
          <p className="text-sm text-gray-500">Edit the main article title, paragraphs, images, and date</p>
        </div>
      </div>

      {/* Article Title */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-black">Article Title</label>
        <textarea
          value={data.articleTitle || ''}
          onChange={(e) => handleFieldChange('articleTitle', e.target.value)}
          rows={3}
          placeholder="Main article heading..."
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-redrose-500/20 focus:border-redrose-500 outline-none transition-all text-sm resize-none"
        />
      </div>

      {/* Article Paragraphs (above image) */}
      {renderParagraphEditor(
        'articleParagraphs',
        'Article Paragraphs (Above Image)',
        'These paragraphs appear before the content image'
      )}

      {/* Content Image */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-black">Content Image (In-Article)</label>
        <div
          onClick={() => contentImageRef.current?.click()}
          className="relative w-full h-48 rounded-xl border-2 border-dashed border-gray-300 hover:border-redrose-400 transition-colors cursor-pointer overflow-hidden bg-gray-50 group"
        >
          {getImageSrc(data.contentImageUrl) ? (
            <>
              <img
                src={getImageSrc(data.contentImageUrl)}
                alt="Content preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-sm font-medium">Click to change</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <svg className="w-12 h-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span className="text-sm">Click to upload content image</span>
            </div>
          )}
        </div>
        <input ref={contentImageRef} type="file" accept="image/*" className="hidden" onChange={handleContentImageChange} />
        {contentImageFile && (
          <p className="text-xs text-green-600 font-medium">✓ New file selected: {contentImageFile.name}</p>
        )}
      </div>

      {/* Paragraphs Below Image */}
      {renderParagraphEditor(
        'imageBelowParagraphs',
        'Article Paragraphs (Below Image)',
        'These paragraphs appear after the content image'
      )}

      {/* Article Date */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-black">Article Date</label>
        <input
          type="text"
          value={data.articleDate || ''}
          onChange={(e) => handleFieldChange('articleDate', e.target.value)}
          placeholder="e.g. 24 Feb 2026"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-redrose-500/20 focus:border-redrose-500 outline-none transition-all text-sm"
        />
      </div>
    </div>
  )
}

export default MediaDetailArticleEditor