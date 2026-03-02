import { useState } from 'react'
import { getSectionTitle } from '../../constants/sectionTitles'
import { getValidator, validateBullet } from '../../utils/validators'
import RichTextEditor from '../editor/RichTextEditor'

const MAX_HEADINGS = 2
const MAX_PARAGRAPHS = 2

const INPUT_BASE =
  'w-full px-4 py-3 bg-gray-50 border rounded-xl text-black placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-200 text-sm sm:text-base'

const getInputClass = (hasError) =>
  `${INPUT_BASE} ${hasError ? 'border-redrose-600 focus:border-redrose-600 focus:ring-redrose-600/20' : 'border-gray-200 focus:border-redrose-600 focus:ring-redrose-600/20'}`

const FieldLabel = ({ icon, label, extra }) => (
  <label className="text-sm font-medium text-black flex items-center gap-2 flex-wrap">
    <svg className="size-4 text-redrose-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
    </svg>
    <span>{label}</span>
    {extra && <span className="text-xs text-gray-400 font-normal">{extra}</span>}
  </label>
)

const RemoveFieldButton = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="text-xs text-redrose-600 hover:text-redrose-700 flex items-center gap-1 cursor-pointer px-2 py-1 rounded-lg hover:bg-redrose-50 transition-colors"
  >
    <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
    Remove
  </button>
)

const EditModal = ({ sectionKey, data, onSave, onClose, saving }) => {
  const [formData, setFormData] = useState({ ...data })
  const [errors, setErrors] = useState({})
  const [newBullet, setNewBullet] = useState('')
  const [bulletError, setBulletError] = useState(null)

  const isBanner = sectionKey === 'banner'
  const isContentImage = sectionKey === 'contentImage'
  const supportsExtraFields = isBanner || isContentImage

  // Track if extra fields are visible
  const [showHeading2, setShowHeading2] = useState(!!formData.heading2?.replace(/<[^>]*>/g, '').trim())
  const [showParagraph2, setShowParagraph2] = useState(!!formData.paragraph2?.replace(/<[^>]*>/g, '').trim())

  const headingCount = ['heading' in formData && formData.heading?.replace(/<[^>]*>/g, '').trim(), showHeading2 && formData.heading2?.replace(/<[^>]*>/g, '').trim()].filter(Boolean).length
  const paragraphCount = ['paragraph' in formData && formData.paragraph?.replace(/<[^>]*>/g, '').trim(), showParagraph2 && formData.paragraph2?.replace(/<[^>]*>/g, '').trim()].filter(Boolean).length

  const canAddHeading = supportsExtraFields && !showHeading2 && headingCount < MAX_HEADINGS
  const canAddParagraph = supportsExtraFields && !showParagraph2 && paragraphCount < MAX_PARAGRAPHS

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => { const n = { ...prev }; delete n[field]; return n })
    }
  }

  const handleAddHeading2 = () => {
    setShowHeading2(true)
    setFormData((prev) => ({ ...prev, heading2: '' }))
  }

  const handleRemoveHeading2 = () => {
    setShowHeading2(false)
    setFormData((prev) => ({ ...prev, heading2: '' }))
  }

  const handleAddParagraph2 = () => {
    setShowParagraph2(true)
    setFormData((prev) => ({ ...prev, paragraph2: '' }))
  }

  const handleRemoveParagraph2 = () => {
    setShowParagraph2(false)
    setFormData((prev) => ({ ...prev, paragraph2: '' }))
  }

  const handleAddBullet = () => {
    const err = validateBullet(newBullet)
    if (err) { setBulletError(err); return }
    setBulletError(null)
    setFormData((prev) => ({ ...prev, bullets: [...(prev.bullets || []), newBullet.trim()] }))
    setNewBullet('')
  }

  const handleRemoveBullet = (index) => {
    setFormData((prev) => ({ ...prev, bullets: prev.bullets.filter((_, i) => i !== index) }))
  }

  const handleUpdateBullet = (index, value) => {
    setFormData((prev) => ({ ...prev, bullets: prev.bullets.map((b, i) => (i === index ? value : b)) }))
    if (errors.bullets) {
      setErrors((prev) => { const n = { ...prev }; delete n.bullets; return n })
    }
  }

  const handleSubmit = (e) => {
    e?.preventDefault()
    const validate = getValidator(sectionKey)
    const validationErrors = validate(formData)
    if (validationErrors) { setErrors(validationErrors); return }

    // Clean up hidden extra fields
    const submitData = { ...formData }
    if (supportsExtraFields) {
      if (!showHeading2) submitData.heading2 = ''
      if (!showParagraph2) submitData.paragraph2 = ''
    }

    setErrors({})
    onSave(sectionKey, submitData)
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-60 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="size-8 sm:size-10 rounded-xl bg-redrose-50 flex items-center justify-center shrink-0">
              <svg className="size-4 sm:size-5 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-black truncate">Edit Content</h3>
              <p className="text-xs text-gray-500 truncate">{getSectionTitle(sectionKey)}</p>
            </div>
          </div>
          <button onClick={onClose} disabled={saving} className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50 shrink-0">
            <svg className="size-5 text-gray-400 hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-5 overflow-y-auto max-h-[calc(95vh-8rem)] sm:max-h-[calc(90vh-8rem)]">

          {/* Image URL - plain input, no rich editor */}
          {'image' in formData && (
            <div className="space-y-1.5">
              <FieldLabel icon="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" label="Image URL" />
              <input
                type="text"
                value={formData.image || ''}
                onChange={(e) => handleChange('image', e.target.value)}
                className={getInputClass(errors.image)}
                placeholder="https://example.com/image.jpg"
              />
              {errors.image && <p className="text-xs text-redrose-600">{errors.image}</p>}
              {formData.image?.trim() && !errors.image && (
                <div className="rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                  <img src={formData.image} alt="Preview" className="w-full h-24 sm:h-32 object-cover block" onError={(e) => (e.target.style.display = 'none')} />
                </div>
              )}
            </div>
          )}

          {/* Heading 1 - Rich Text */}
          {'heading' in formData && (
            <div className="space-y-1.5">
              <FieldLabel icon="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" label="Heading" extra={supportsExtraFields ? `(${headingCount}/${MAX_HEADINGS})` : ''} />
              <RichTextEditor value={formData.heading || ''} onChange={(val) => handleChange('heading', val)} placeholder="Enter heading..." height="80px" />
              {errors.heading && <p className="text-xs text-redrose-600">{errors.heading}</p>}
            </div>
          )}

          {/* Paragraph 1 - Rich Text */}
          {'paragraph' in formData && (
            <div className="space-y-1.5">
              <FieldLabel icon="M4 6h16M4 12h16M4 18h7" label="Paragraph" extra={supportsExtraFields ? `(${paragraphCount}/${MAX_PARAGRAPHS})` : ''} />
              <RichTextEditor value={formData.paragraph || ''} onChange={(val) => handleChange('paragraph', val)} placeholder="Enter paragraph..." height="150px" />
              {errors.paragraph && <p className="text-xs text-redrose-600">{errors.paragraph}</p>}
            </div>
          )}

          {/* ====== EXTRA FIELDS - ONLY FOR BANNER & CONTENT IMAGE ====== */}

          {/* Heading 2 */}
          {supportsExtraFields && showHeading2 && (
            <div className="space-y-1.5 pt-3 border-t border-dashed border-redrose-200">
              <div className="flex items-center justify-between">
                <FieldLabel icon="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" label="Heading 2" extra="(Additional)" />
                <RemoveFieldButton onClick={handleRemoveHeading2} />
              </div>
              <RichTextEditor value={formData.heading2 || ''} onChange={(val) => handleChange('heading2', val)} placeholder="Enter additional heading..." height="80px" />
            </div>
          )}

          {/* Paragraph 2 */}
          {supportsExtraFields && showParagraph2 && (
            <div className="space-y-1.5 pt-3 border-t border-dashed border-blue-200">
              <div className="flex items-center justify-between">
                <FieldLabel icon="M4 6h16M4 12h16M4 18h7" label="Paragraph 2" extra="(Additional)" />
                <RemoveFieldButton onClick={handleRemoveParagraph2} />
              </div>
              <RichTextEditor value={formData.paragraph2 || ''} onChange={(val) => handleChange('paragraph2', val)} placeholder="Enter additional paragraph..." height="150px" />
            </div>
          )}

          {/* Add Heading / Paragraph Buttons - ONLY for banner & contentImage */}
          {supportsExtraFields && (canAddHeading || canAddParagraph) && (
            <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-400 w-full mb-1">Add additional fields:</p>
              {canAddHeading && (
                <button type="button" onClick={handleAddHeading2} className="flex items-center gap-1.5 px-3 py-2 bg-redrose-50 hover:bg-redrose-100 text-redrose-600 border border-redrose-200 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer">
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Heading
                </button>
              )}
              {canAddParagraph && (
                <button type="button" onClick={handleAddParagraph2} className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer">
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Paragraph
                </button>
              )}
            </div>
          )}

          {/* Bullets - for section types only */}
          {'bullets' in formData && (
            <div className="space-y-3">
              <FieldLabel icon="M4 6h16M4 10h16M4 14h16M4 18h16" label="Bullet Points" extra={`(${(formData.bullets || []).length} items)`} />

              <div className="space-y-2">
                {formData.bullets?.map((bullet, index) => {
                  const bulletErr = errors.bullets?.find((e) => e.index === index)
                  return (
                    <div key={index}>
                      <div className="flex items-start gap-2">
                        <span className="text-xs text-gray-400 w-5 text-right shrink-0 pt-2.5">{index + 1}.</span>
                        <div className="flex-1">
                          <RichTextEditor value={bullet} onChange={(val) => handleUpdateBullet(index, val)} placeholder="Bullet point..." height="60px" />
                        </div>
                        <button type="button" onClick={() => handleRemoveBullet(index)} className="size-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-gray-400 hover:text-redrose-600 transition-colors cursor-pointer shrink-0 mt-1">
                          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                      {bulletErr && <p className="text-xs text-redrose-600 ml-7 mt-1">{bulletErr.message}</p>}
                    </div>
                  )
                })}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="w-5 shrink-0" />
                  <input type="text" value={newBullet} onChange={(e) => { setNewBullet(e.target.value); if (bulletError) setBulletError(null) }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddBullet() } }} className={getInputClass(bulletError)} placeholder="Type bullet and press Enter..." />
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
          )}
        </form>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 bg-gray-50">
          <div>
            {Object.keys(errors).length > 0 && (
              <p className="text-xs text-redrose-600 flex items-center gap-1">
                <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                Fix errors above
              </p>
            )}
          </div>
          <div className="flex gap-2 sm:gap-3">
            <button type="button" onClick={onClose} disabled={saving} className="px-4 sm:px-5 py-2 sm:py-2.5 text-sm bg-white hover:bg-gray-100 text-gray-600 border border-gray-200 rounded-xl transition-colors cursor-pointer disabled:opacity-50">Cancel</button>
            <button type="button" onClick={handleSubmit} disabled={saving} className="px-4 sm:px-5 py-2 sm:py-2.5 text-sm bg-redrose-600 hover:bg-redrose-700 disabled:opacity-50 text-white rounded-xl transition-colors cursor-pointer flex items-center gap-2 shadow-md shadow-redrose-600/25">
              {saving ? (<><div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>) : (<><svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Save</>)}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditModal