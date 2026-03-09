// src/components/journey/MilestoneFormModal.jsx
import { useState, useEffect } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const resolveUrl = (path) => {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return `${API_BASE}${path}`
}

const INPUT_CLASS =
  'w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-redrose-600 focus:ring-2 focus:ring-redrose-600/20 transition-all text-sm'

const MilestoneFormModal = ({ milestone, onSave, onClose, saving, existingCount }) => {
  const [form, setForm] = useState({
    era: '',
    year: '',
    title: '',
    description: '',
    displayOrder: existingCount + 1,
    active: true,
    image: '',
  })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (milestone) {
      setForm({
        era: milestone.era || '',
        year: milestone.year || '',
        title: milestone.title || '',
        description: milestone.description || '',
        displayOrder: milestone.displayOrder || 1,
        active: milestone.active !== undefined ? milestone.active : true,
        image: milestone.image || '',
      })
      setImagePreview(resolveUrl(milestone.image))
    }
  }, [milestone])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setImageFile(file)
      setImagePreview(URL.createObjectURL(file))
      setForm((p) => ({ ...p, image: '' }))
    }
  }

  const clearImage = () => {
    setImageFile(null)
    setImagePreview('')
    setForm((p) => ({ ...p, image: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.era.trim()) errs.era = 'Era is required'
    if (!form.year.trim()) errs.year = 'Year is required'
    if (!form.title.trim()) errs.title = 'Title is required'
    if (!form.description.trim()) errs.description = 'Description is required'
    if (!form.displayOrder || form.displayOrder < 1) errs.displayOrder = 'Valid order required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const formData = new FormData()
    formData.append('era', form.era.trim())
    formData.append('year', form.year.trim())
    formData.append('title', form.title.trim())
    formData.append('description', form.description.trim())
    formData.append('displayOrder', form.displayOrder)
    formData.append('active', form.active)

    if (imageFile) {
      formData.append('imageFile', imageFile)
    } else if (form.image) {
      formData.append('image', form.image)
    }

    onSave(formData)
  }

  const FieldError = ({ field }) =>
    errors[field] ? <p className="text-xs text-redrose-600 mt-1">{errors[field]}</p> : null

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-60 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className={`size-10 rounded-xl flex items-center justify-center ${milestone ? 'bg-redrose-50' : 'bg-green-50'}`}>
              <svg className={`size-5 ${milestone ? 'text-redrose-600' : 'text-green-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={milestone ? 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' : 'M12 4v16m8-8H4'} />
              </svg>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-black">
                {milestone ? 'Edit Milestone' : 'Add New Milestone'}
              </h3>
              <p className="text-xs text-gray-500">
                {milestone ? `Editing: ${milestone.title}` : 'Create a new timeline entry'}
              </p>
            </div>
          </div>
          <button onClick={onClose} disabled={saving} className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50">
            <svg className="size-5 text-gray-400 hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-5 overflow-y-auto max-h-[calc(95vh-10rem)] sm:max-h-[calc(90vh-10rem)]">
          {/* Image Upload */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <svg className="size-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Milestone Image
            </label>

            {imagePreview ? (
              <div className="relative rounded-xl overflow-hidden border border-gray-200">
                <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover" onError={(e) => (e.target.style.display = 'none')} />
                <button type="button" onClick={clearImage} className="absolute top-2 right-2 size-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer shadow-lg">
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl hover:border-redrose-400 hover:bg-redrose-50/30 transition-all cursor-pointer">
                <svg className="size-12 text-gray-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-gray-500 font-medium">Click to upload image</span>
                <span className="text-xs text-gray-400 mt-1">JPG, PNG, WebP up to 20MB</span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            )}

            {!imageFile && (
              <div className="mt-2">
                <label className="block text-xs font-medium text-gray-400 mb-1">Or paste image URL</label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => {
                    setForm({ ...form, image: e.target.value })
                    setImagePreview(e.target.value)
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-black focus:outline-none focus:border-redrose-600 focus:ring-2 focus:ring-redrose-600/20 transition-all bg-gray-50"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            )}
          </div>

          {/* Era & Year */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">Era / Period</label>
              <input
                type="text"
                value={form.era}
                onChange={(e) => { setForm({ ...form, era: e.target.value }); if (errors.era) setErrors((p) => { const n = { ...p }; delete n.era; return n }) }}
                className={`${INPUT_CLASS} ${errors.era ? '!border-redrose-600' : ''}`}
                placeholder="e.g. 2005–2010"
              />
              <FieldError field="era" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">Year</label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => { setForm({ ...form, year: e.target.value }); if (errors.year) setErrors((p) => { const n = { ...p }; delete n.year; return n }) }}
                className={`${INPUT_CLASS} ${errors.year ? '!border-redrose-600' : ''}`}
                placeholder="e.g. 2008"
              />
              <FieldError field="year" />
            </div>
          </div>

          {/* Title */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => { setForm({ ...form, title: e.target.value }); if (errors.title) setErrors((p) => { const n = { ...p }; delete n.title; return n }) }}
              className={`${INPUT_CLASS} ${errors.title ? '!border-redrose-600' : ''}`}
              placeholder="Enter milestone title..."
            />
            <FieldError field="title" />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => { setForm({ ...form, description: e.target.value }); if (errors.description) setErrors((p) => { const n = { ...p }; delete n.description; return n }) }}
              rows={5}
              className={`${INPUT_CLASS} resize-none ${errors.description ? '!border-redrose-600' : ''}`}
              placeholder="Describe this milestone in detail..."
            />
            <FieldError field="description" />
            <p className="text-xs text-gray-400 text-right">{form.description.length} characters</p>
          </div>

          {/* Order & Active */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-700">Display Order</label>
              <input
                type="number"
                value={form.displayOrder}
                onChange={(e) => setForm({ ...form, displayOrder: parseInt(e.target.value) || 1 })}
                className={`${INPUT_CLASS} ${errors.displayOrder ? '!border-redrose-600' : ''}`}
                min={1}
              />
              <FieldError field="displayOrder" />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <div className="relative" onClick={() => setForm((p) => ({ ...p, active: !p.active }))}>
                  <div className={`w-12 h-6.5 rounded-full transition-colors duration-300 ${form.active ? 'bg-redrose-600' : 'bg-gray-300'}`} />
                  <div className={`absolute top-[3px] left-[3px] size-5 bg-white rounded-full shadow-sm transition-transform duration-300 ${form.active ? 'translate-x-[22px]' : 'translate-x-0'}`} />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {form.active ? 'Visible on site' : 'Hidden from site'}
                </span>
              </label>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 bg-gray-50">
          <div>
            {Object.keys(errors).length > 0 && (
              <p className="text-xs text-redrose-600 flex items-center gap-1">
                <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                Please fix {Object.keys(errors).length} error{Object.keys(errors).length > 1 ? 's' : ''} above
              </p>
            )}
          </div>
          <div className="flex gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-4 sm:px-5 py-2.5 text-sm bg-white hover:bg-gray-100 text-gray-600 border border-gray-200 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={saving}
              className="px-4 sm:px-6 py-2.5 text-sm bg-redrose-600 hover:bg-redrose-700 disabled:opacity-50 text-white rounded-xl transition-colors cursor-pointer flex items-center gap-2 shadow-md shadow-redrose-600/25"
            >
              {saving ? (
                <><div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>
              ) : (
                <><svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>{milestone ? 'Update' : 'Create'}</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MilestoneFormModal