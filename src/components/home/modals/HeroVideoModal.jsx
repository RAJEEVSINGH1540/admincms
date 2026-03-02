import { useState, useRef, useEffect } from 'react'
import RichTextEditor from '../../editor/RichTextEditor'

const BASE_URL = 'http://localhost:8080'

const HeroVideoModal = ({ data, onSave, onClose, saving }) => {
  const [videoFile, setVideoFile] = useState(null)
  const [videoPreview, setVideoPreview] = useState(() => {
    if (!data.videoUrl) return ''
    return data.videoUrl.startsWith('http') ? data.videoUrl : `${BASE_URL}${data.videoUrl}`
  })
  const [existingVideoUrl, setExistingVideoUrl] = useState(data.videoUrl || '')
  const [heading, setHeading] = useState(data.heading || '')
  const [paragraph, setParagraph] = useState(data.paragraph || '')
  const fileInputRef = useRef(null)

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('video/')) return alert('Please select a valid video file')
    if (file.size > 200 * 1024 * 1024) return alert('Video must be under 200MB')
    setVideoFile(file)
    setVideoPreview(URL.createObjectURL(file))
    setExistingVideoUrl('')
  }

  const handleRemoveVideo = () => {
    setVideoFile(null)
    setVideoPreview('')
    setExistingVideoUrl('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSave = () => {
    onSave({
      heading,
      paragraph,
      videoFile: videoFile || null,
      existingVideoUrl: videoFile ? '' : existingVideoUrl,
      removeVideo: !videoFile && !existingVideoUrl,
    })
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center pt-4 sm:pt-8 pb-4 px-3 sm:px-4 overflow-y-auto">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl border border-gray-200 animate-[slideUp_0.3s_ease] my-auto">

        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl z-10">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-redrose-50 flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-black truncate">Edit Hero Video</h2>
              <p className="text-[10px] sm:text-xs text-gray-400 truncate">Full-width autoplay muted background video</p>
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer shrink-0 ml-2">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 max-h-[75vh] overflow-y-auto">

          {/* Video Upload */}
          <div>
            <label className="block text-sm font-semibold text-black mb-2 sm:mb-3">
              Hero Video
              <span className="text-gray-400 font-normal ml-1 text-xs">(Autoplay · Muted · Loop)</span>
            </label>

            {videoPreview ? (
              <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
                <video key={videoPreview} src={videoPreview} className="w-full h-full object-cover" muted loop autoPlay playsInline />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                <button onClick={handleRemoveVideo} className="absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-9 sm:h-9 bg-red-500 hover:bg-red-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white transition-colors cursor-pointer shadow-lg" title="Remove video">
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
                <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 px-2 sm:px-3 py-1 sm:py-1.5 bg-white/90 hover:bg-white rounded-md sm:rounded-lg text-[10px] sm:text-xs font-medium text-black transition-colors cursor-pointer shadow-lg">
                  Replace Video
                </button>
              </div>
            ) : (
              <div onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center justify-center py-10 sm:py-14 border-2 border-dashed border-gray-300 rounded-xl hover:border-redrose-400 hover:bg-redrose-50/30 transition-all cursor-pointer group">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gray-100 group-hover:bg-redrose-50 flex items-center justify-center mb-2 sm:mb-3 transition-colors">
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 text-gray-400 group-hover:text-redrose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <p className="text-xs sm:text-sm font-medium text-gray-600 group-hover:text-redrose-600">Click to upload video</p>
                <p className="text-[10px] sm:text-xs text-gray-400 mt-1">MP4, WebM, OGG — Max 200MB</p>
              </div>
            )}

            <input ref={fileInputRef} type="file" accept="video/mp4,video/webm,video/ogg,video/quicktime" onChange={handleFileChange} className="hidden" />
          </div>

          {/* Heading */}
          <div>
            <label className="block text-sm font-semibold text-black mb-2">
              Overlay Heading
              <span className="text-gray-400 font-normal ml-1 text-xs">(Bottom-left of video)</span>
            </label>
            <RichTextEditor value={heading} onChange={setHeading} placeholder="Enter hero heading..." height="120px" />
          </div>

          {/* Paragraph */}
          <div>
            <label className="block text-sm font-semibold text-black mb-2">
              Overlay Paragraph
              <span className="text-gray-400 font-normal ml-1 text-xs">(Below heading)</span>
            </label>
            <RichTextEditor value={paragraph} onChange={setParagraph} placeholder="Enter hero paragraph..." height="120px" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 sticky bottom-0 bg-white rounded-b-2xl">
          <button onClick={onClose} disabled={saving} className="px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-gray-600 hover:text-black hover:bg-gray-100 rounded-lg sm:rounded-xl transition-all cursor-pointer disabled:opacity-40">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving} className="px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold bg-redrose-600 hover:bg-redrose-700 text-white rounded-lg sm:rounded-xl transition-all disabled:opacity-50 cursor-pointer shadow-md shadow-redrose-600/20">
            {saving ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin rounded-full h-3.5 w-3.5 sm:h-4 sm:w-4 border-2 border-white/30 border-t-white" />
                Saving...
              </span>
            ) : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default HeroVideoModal