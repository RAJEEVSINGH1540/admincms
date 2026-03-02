import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import RichTextEditor from '../../editor/RichTextEditor'

const HeroModal = ({ data, onSave, onClose, saving }) => {
  const [heading1, setHeading1] = useState(data?.heading1 || '')
  const [heading2, setHeading2] = useState(data?.heading2 || '')
  const [images, setImages] = useState([...(data?.images || [])])
  const [newUrl, setNewUrl] = useState('')

  const handleAdd = () => {
    const trimmed = newUrl.trim()
    if (trimmed && images.length < 5) {
      setImages((prev) => [...prev, trimmed])
      setNewUrl('')
    }
  }

  const handleRemove = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  return (
    <ModalWrapper
      title="Edit Hero Crawler Section"
      onClose={onClose}
      onSave={() => onSave({ images, heading1, heading2 })}
      saving={saving}
      size="xl"
    >
      <div className="space-y-6">
        {/* Heading 1 — Always Rich Text */}
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
            Heading 1 (Optional)
          </label>
          <RichTextEditor
            value={heading1}
            onChange={setHeading1}
            placeholder="e.g. GET IN TOUCH"
            height="80px"
          />
        </div>

        {/* Heading 2 — Always Rich Text */}
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
            Heading 2 (Optional)
          </label>
          <RichTextEditor
            value={heading2}
            onChange={setHeading2}
            placeholder="Sub heading (optional)"
            height="80px"
          />
        </div>

        {/* Add Image URL */}
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
            Crawler Images ({images.length}/5)
          </label>

          {images.length < 5 && (
            <div className="flex gap-2 mb-4">
              <input
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all"
                placeholder="Paste image URL and press Enter or click Add..."
              />
              <button
                onClick={handleAdd}
                disabled={!newUrl.trim()}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-redrose-600 text-white rounded-xl text-sm font-semibold hover:bg-redrose-700 disabled:opacity-40 transition-all cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add
              </button>
            </div>
          )}

          {/* Image Grid */}
          {images.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {images.map((url, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-xl overflow-hidden group relative"
                >
                  <img
                    src={url}
                    alt={`Hero ${idx + 1}`}
                    className="w-full h-28 object-cover"
                    onError={(e) => {
                      e.target.src =
                        'https://placehold.co/400x200/fef2f2/e11d48?text=Invalid+URL'
                    }}
                  />
                  <button
                    onClick={() => handleRemove(idx)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all cursor-pointer shadow-sm"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                  <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                    {idx + 1}
                  </div>
                  <div className="px-2.5 py-2 bg-white border-t border-gray-100">
                    <p
                      className="text-[10px] text-gray-400 truncate"
                      title={url}
                    >
                      {url}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl">
              <p className="text-gray-400 text-sm">
                No images. Paste URLs above to add crawler images.
              </p>
            </div>
          )}
        </div>
      </div>
    </ModalWrapper>
  )
}

export default HeroModal