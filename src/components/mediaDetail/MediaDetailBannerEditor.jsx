// src/components/mediaDetail/MediaDetailBannerEditor.jsx
import { useRef } from 'react'

const BASE_URL = 'http://localhost:8080'

const MediaDetailBannerEditor = ({
  data,
  setData,
  bannerImageFile,
  setBannerImageFile,
  cardImageFile,
  setCardImageFile,
}) => {
  const bannerInputRef = useRef(null)
  const cardInputRef = useRef(null)

  const handleBannerImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setBannerImageFile(file)
      const previewUrl = URL.createObjectURL(file)
      setData((prev) => ({ ...prev, bannerImageUrl: previewUrl }))
    }
  }

  const handleCardImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setCardImageFile(file)
      const previewUrl = URL.createObjectURL(file)
      setData((prev) => ({ ...prev, cardImageUrl: previewUrl }))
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

  return (
    <div className="space-y-8">
      {/* Section Title */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <div className="w-10 h-10 rounded-xl bg-redrose-50 flex items-center justify-center">
          <svg className="w-5 h-5 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-black">Banner & Overlay Card</h2>
          <p className="text-sm text-gray-500">Configure the hero banner image and the floating overlay card</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Banner Image */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-black">Banner Background Image</label>
          <div
            onClick={() => bannerInputRef.current?.click()}
            className="relative w-full h-56 rounded-xl border-2 border-dashed border-gray-300 hover:border-redrose-400 transition-colors cursor-pointer overflow-hidden bg-gray-50 group"
          >
            {getImageSrc(data.bannerImageUrl) ? (
              <>
                <img
                  src={getImageSrc(data.bannerImageUrl)}
                  alt="Banner preview"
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
                <span className="text-sm">Click to upload banner image</span>
              </div>
            )}
          </div>
          <input ref={bannerInputRef} type="file" accept="image/*" className="hidden" onChange={handleBannerImageChange} />
          {bannerImageFile && (
            <p className="text-xs text-green-600 font-medium">✓ New file selected: {bannerImageFile.name}</p>
          )}
        </div>

        {/* Card Image */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-black">Card Thumbnail Image</label>
          <div
            onClick={() => cardInputRef.current?.click()}
            className="relative w-full h-56 rounded-xl border-2 border-dashed border-gray-300 hover:border-redrose-400 transition-colors cursor-pointer overflow-hidden bg-gray-50 group"
          >
            {getImageSrc(data.cardImageUrl) ? (
              <>
                <img
                  src={getImageSrc(data.cardImageUrl)}
                  alt="Card preview"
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
                <span className="text-sm">Click to upload card image</span>
              </div>
            )}
          </div>
          <input ref={cardInputRef} type="file" accept="image/*" className="hidden" onChange={handleCardImageChange} />
          {cardImageFile && (
            <p className="text-xs text-green-600 font-medium">✓ New file selected: {cardImageFile.name}</p>
          )}
        </div>
      </div>

      {/* Card Date */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-black">Card Date</label>
        <input
          type="text"
          value={data.cardDate || ''}
          onChange={(e) => handleFieldChange('cardDate', e.target.value)}
          placeholder="e.g. 24 Feb 2026"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-redrose-500/20 focus:border-redrose-500 outline-none transition-all text-sm"
        />
      </div>

      {/* Card Description */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-black">Card Description</label>
        <textarea
          value={data.cardDescription || ''}
          onChange={(e) => handleFieldChange('cardDescription', e.target.value)}
          rows={4}
          placeholder="Short description displayed on the overlay card..."
          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-redrose-500/20 focus:border-redrose-500 outline-none transition-all text-sm resize-none"
        />
      </div>
    </div>
  )
}

export default MediaDetailBannerEditor