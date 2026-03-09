// src/components/journey/JourneyConfigPanel.jsx
import { useState, useEffect } from 'react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080'

const resolveUrl = (path) => {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return `${API_BASE}${path}`
}

const JourneyConfigPanel = ({ config, onSave, saving }) => {
  const [form, setForm] = useState({
    sectionHeading: '',
    sectionSubtext: '',
    backgroundImage: '',
  })
  const [bgFile, setBgFile] = useState(null)
  const [bgPreview, setBgPreview] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (config) {
      setForm({
        sectionHeading: config.sectionHeading || '',
        sectionSubtext: config.sectionSubtext || '',
        backgroundImage: config.backgroundImage || '',
      })
      setBgPreview(resolveUrl(config.backgroundImage))
    }
  }, [config])

  const handleBgChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setBgFile(file)
      setBgPreview(URL.createObjectURL(file))
      setForm((p) => ({ ...p, backgroundImage: '' }))
    }
  }

  const clearBg = () => {
    setBgFile(null)
    setBgPreview('')
    setForm((p) => ({ ...p, backgroundImage: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('sectionHeading', form.sectionHeading)
    formData.append('sectionSubtext', form.sectionSubtext)
    if (bgFile) {
      formData.append('bgImageFile', bgFile)
    } else if (form.backgroundImage) {
      formData.append('backgroundImage', form.backgroundImage)
    }
    onSave(formData)
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 mb-8 overflow-hidden">
      {/* Toggle Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-redrose-50 flex items-center justify-center">
            <svg className="size-5 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div className="text-left">
            <h3 className="text-base font-bold text-gray-900">Section Configuration</h3>
            <p className="text-xs text-gray-500">Heading, subtitle & background image for the timeline</p>
          </div>
        </div>
        <svg
          className={`size-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Collapsible Body */}
      <div className={`overflow-hidden transition-all duration-400 ${isOpen ? 'max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-5 border-t border-gray-100 pt-5">
          {/* Section Heading */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <svg className="size-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              Section Heading
            </label>
            <input
              type="text"
              value={form.sectionHeading}
              onChange={(e) => setForm({ ...form, sectionHeading: e.target.value })}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-redrose-600 focus:ring-2 focus:ring-redrose-600/20 transition-all text-sm"
              placeholder="Enter section heading..."
              required
            />
          </div>

          {/* Section Subtitle */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <svg className="size-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              Section Subtitle
            </label>
            <textarea
              value={form.sectionSubtext}
              onChange={(e) => setForm({ ...form, sectionSubtext: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-black placeholder-gray-400 focus:outline-none focus:border-redrose-600 focus:ring-2 focus:ring-redrose-600/20 transition-all text-sm resize-none"
              placeholder="Enter section description..."
              required
            />
          </div>

          {/* Background Image */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <svg className="size-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Background Image
            </label>

            {bgPreview ? (
              <div className="relative rounded-xl overflow-hidden border border-gray-200">
                <img src={bgPreview} alt="Background" className="w-full h-36 object-cover" onError={(e) => (e.target.style.display = 'none')} />
                <button type="button" onClick={clearBg} className="absolute top-2 right-2 size-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer shadow-lg">
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-gray-300 rounded-xl hover:border-redrose-400 hover:bg-redrose-50/30 transition-all cursor-pointer">
                <svg className="size-10 text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-gray-500">Click to upload background image</span>
                <input type="file" accept="image/*" onChange={handleBgChange} className="hidden" />
              </label>
            )}

            {!bgFile && (
              <div className="mt-2">
                <label className="block text-xs font-medium text-gray-400 mb-1">Or paste image URL</label>
                <input
                  type="text"
                  value={form.backgroundImage}
                  onChange={(e) => {
                    setForm({ ...form, backgroundImage: e.target.value })
                    setBgPreview(e.target.value)
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-black focus:outline-none focus:border-redrose-600 focus:ring-2 focus:ring-redrose-600/20 transition-all bg-gray-50"
                  placeholder="https://example.com/background.jpg"
                />
              </div>
            )}
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-redrose-600 text-white rounded-xl font-medium text-sm hover:bg-redrose-700 transition-colors disabled:opacity-50 cursor-pointer shadow-lg shadow-redrose-600/20 flex items-center gap-2"
            >
              {saving ? (
                <><div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</>
              ) : (
                <><svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Save Configuration</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default JourneyConfigPanel