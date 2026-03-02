import { useState } from 'react'
import RichTextEditor from '../editor/RichTextEditor'
import { validateBullet } from '../../utils/validators'

const INPUT_CLASS =
  'w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-redrose-600 focus:ring-2 focus:ring-redrose-600/20 transition-all duration-200 text-sm sm:text-base'

const AddSectionModal = ({ onSave, onClose, saving, existingSections }) => {
  const [formData, setFormData] = useState({
    image: '',
    heading: '',
    bullets: [],
  })
  const [newBullet, setNewBullet] = useState('')
  const [bulletError, setBulletError] = useState(null)
  const [error, setError] = useState(null)
  const [imgError, setImgError] = useState(false)

  const generateSectionKey = () => {
    const existing = existingSections || []
    let counter = existing.length + 1
    let key = `section${counter}`
    while (existing.includes(key)) {
      counter++
      key = `section${counter}`
    }
    return key
  }

  const handleAddBullet = () => {
    const err = validateBullet(newBullet)
    if (err) { setBulletError(err); return }
    setBulletError(null)
    setFormData((prev) => ({ ...prev, bullets: [...prev.bullets, newBullet.trim()] }))
    setNewBullet('')
  }

  const handleRemoveBullet = (index) => {
    setFormData((prev) => ({ ...prev, bullets: prev.bullets.filter((_, i) => i !== index) }))
  }

  const handleSubmit = () => {
    const hasImage = formData.image?.trim()
    const hasHeading = formData.heading?.replace(/<[^>]*>/g, '').trim()
    const hasBullets = formData.bullets.length > 0

    if (!hasImage && !hasHeading && !hasBullets) {
      setError('Please add at least one field')
      return
    }
    onSave(generateSectionKey(), formData)
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-60 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="size-8 sm:size-10 rounded-xl bg-green-50 flex items-center justify-center">
              <svg className="size-4 sm:size-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-black">Add New Section</h3>
              <p className="text-xs text-gray-500">Create a new bullet section</p>
            </div>
          </div>
          <button onClick={onClose} disabled={saving} className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50">
            <svg className="size-5 text-gray-400 hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto max-h-[calc(95vh-8rem)] sm:max-h-[calc(90vh-8rem)]">
          {error && (
            <div className="p-3 bg-redrose-50 border border-redrose-200 rounded-xl text-sm text-redrose-600 flex items-center gap-2">
              <svg className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              {error}
            </div>
          )}

          {/* Image URL */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-black flex items-center gap-2">
              <svg className="size-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Image URL
            </label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) => { setFormData((prev) => ({ ...prev, image: e.target.value })); setImgError(false); if (error) setError(null) }}
              className={INPUT_CLASS}
              placeholder="https://example.com/image.jpg"
            />
            {formData.image?.trim() && (
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                {!imgError ? (
                  <img src={formData.image} alt="Preview" className="w-full h-32 sm:h-40 object-cover block" onError={() => setImgError(true)} />
                ) : (
                  <div className="w-full h-32 sm:h-40 bg-gray-100 flex flex-col items-center justify-center gap-2">
                    <svg className="size-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-xs text-gray-400">Failed to load image</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-black flex items-center gap-2">
              <svg className="size-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              Heading
            </label>
            <RichTextEditor value={formData.heading} onChange={(val) => { setFormData((prev) => ({ ...prev, heading: val })); if (error) setError(null) }} placeholder="Enter section heading..." height="80px" />
          </div>

          {/* Bullets */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-black flex items-center gap-2">
              <svg className="size-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              Bullet Points
              <span className="text-xs text-gray-400 font-normal">({formData.bullets.length})</span>
            </label>

            {formData.bullets.length > 0 && (
              <div className="space-y-2">
                {formData.bullets.map((bullet, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 w-5 text-right shrink-0">{index + 1}.</span>
                    <div className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-black text-sm truncate">{bullet}</div>
                    <button type="button" onClick={() => handleRemoveBullet(index)} className="size-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-gray-400 hover:text-redrose-600 transition-colors cursor-pointer shrink-0">
                      <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div>
              <div className="flex items-center gap-2">
                <span className="w-5 shrink-0" />
                <input type="text" value={newBullet} onChange={(e) => { setNewBullet(e.target.value); if (bulletError) setBulletError(null) }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddBullet() } }} className={`flex-1 px-3 py-2.5 bg-gray-50 border rounded-lg text-black text-sm focus:outline-none focus:ring-2 transition-all ${bulletError ? 'border-redrose-600 focus:ring-redrose-600/20' : 'border-gray-200 focus:border-redrose-600 focus:ring-redrose-600/20'}`} placeholder="Type bullet and press Enter..." />
                <button type="button" onClick={handleAddBullet} className="px-3 sm:px-4 py-2.5 bg-redrose-50 hover:bg-redrose-100 text-redrose-600 border border-redrose-200 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-1 shrink-0">
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="hidden sm:inline">Add</span>
                </button>
              </div>
              {bulletError && <p className="text-xs text-redrose-600 ml-7 mt-1">{bulletError}</p>}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 bg-gray-50">
          <button onClick={onClose} disabled={saving} className="px-4 sm:px-5 py-2 sm:py-2.5 text-sm bg-white hover:bg-gray-100 text-gray-600 border border-gray-200 rounded-xl transition-colors cursor-pointer disabled:opacity-50">Cancel</button>
          <button onClick={handleSubmit} disabled={saving} className="px-4 sm:px-5 py-2 sm:py-2.5 text-sm bg-redrose-600 hover:bg-redrose-700 disabled:opacity-50 text-white rounded-xl transition-colors cursor-pointer flex items-center gap-2 shadow-md shadow-redrose-600/25">
            {saving ? (<><div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating...</>) : (<><svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>Create Section</>)}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddSectionModal