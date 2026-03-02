import { useState, useRef, useEffect } from 'react'

const BASE_URL = 'http://localhost:8080'

const ContentVideoModal = ({ data, onSave, onClose, saving }) => {
  const [videoFile, setVideoFile] = useState(null)
  const [videoPreview, setVideoPreview] = useState(() => {
    if (!data.videoUrl) return ''
    return data.videoUrl.startsWith('http') ? data.videoUrl : `${BASE_URL}${data.videoUrl}`
  })
  const [existingVideoUrl, setExistingVideoUrl] = useState(data.videoUrl || '')
  const fileInputRef = useRef(null)
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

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
    setIsPlaying(false)
    setProgress(0)
    setCurrentTime(0)
  }

  const handleRemoveVideo = () => {
    setVideoFile(null)
    setVideoPreview('')
    setExistingVideoUrl('')
    setIsPlaying(false)
    setProgress(0)
    setCurrentTime(0)
    setDuration(0)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const togglePlay = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  const handleTimeUpdate = () => {
    if (!videoRef.current) return
    setCurrentTime(videoRef.current.currentTime)
    setProgress(videoRef.current.duration ? (videoRef.current.currentTime / videoRef.current.duration) * 100 : 0)
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration)
  }

  const handleSeek = (e) => {
    if (!videoRef.current || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    videoRef.current.currentTime = ((e.clientX - rect.left) / rect.width) * duration
  }

  const formatTime = (s) => {
    if (!s || isNaN(s)) return '0:00'
    return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`
  }

  const handleSave = () => {
    onSave({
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-black truncate">Edit Content Video</h2>
              <p className="text-[10px] sm:text-xs text-gray-400 truncate">Centered video with sound, play/pause and seek</p>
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
          <div>
            <label className="block text-sm font-semibold text-black mb-2 sm:mb-3">
              Content Video
              <span className="text-gray-400 font-normal ml-1 text-xs">(With Sound · Play/Pause · Seek only)</span>
            </label>

            {videoPreview ? (
              <div className="space-y-2 sm:space-y-3">
                <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
                  <video
                    ref={videoRef}
                    key={videoPreview}
                    src={videoPreview}
                    className="w-full h-full object-cover"
                    playsInline
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={() => setIsPlaying(false)}
                  />

                  {/* Center Play/Pause */}
                  <button onClick={togglePlay} className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/10 transition-all cursor-pointer group/play">
                    <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/90 flex items-center justify-center shadow-xl transition-all duration-300 ${isPlaying ? 'opacity-0 group-hover/play:opacity-100 scale-90 group-hover/play:scale-100' : 'opacity-100 scale-100'}`}>
                      {isPlaying ? (
                        <svg className="w-5 h-5 sm:w-7 sm:h-7 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" /></svg>
                      ) : (
                        <svg className="w-5 h-5 sm:w-7 sm:h-7 text-black ml-0.5 sm:ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      )}
                    </div>
                  </button>

                  <button onClick={handleRemoveVideo} className="absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-9 sm:h-9 bg-red-500 hover:bg-red-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white transition-colors cursor-pointer shadow-lg z-10" title="Remove video">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>

                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
                    <span className="inline-flex items-center gap-1 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-black/50 backdrop-blur-sm text-white text-[10px] sm:text-xs font-medium">
                      <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      </svg>
                      <span className="hidden sm:inline">Sound</span>
                    </span>
                  </div>
                </div>

                {/* Seek Bar */}
                <div className="flex items-center gap-2 sm:gap-3 px-0.5 sm:px-1">
                  <button onClick={togglePlay} className="w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-redrose-50 hover:text-redrose-600 transition-all cursor-pointer shrink-0">
                    {isPlaying ? (
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" /></svg>
                    ) : (
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    )}
                  </button>

                  <span className="text-[10px] sm:text-xs text-gray-500 font-mono w-7 sm:w-10 shrink-0 text-center">{formatTime(currentTime)}</span>

                  <div className="flex-1 h-1.5 sm:h-2 bg-gray-200 rounded-full cursor-pointer relative overflow-hidden group/seek" onClick={handleSeek}>
                    <div className="absolute left-0 top-0 h-full bg-redrose-600 rounded-full transition-[width] duration-100" style={{ width: `${progress}%` }} />
                    <div className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 bg-redrose-600 rounded-full shadow-md border-2 border-white opacity-0 group-hover/seek:opacity-100 transition-opacity" style={{ left: `calc(${progress}% - 5px)` }} />
                  </div>

                  <span className="text-[10px] sm:text-xs text-gray-500 font-mono w-7 sm:w-10 shrink-0 text-center">{formatTime(duration)}</span>
                </div>

                <button onClick={() => fileInputRef.current?.click()} className="text-xs sm:text-sm text-redrose-600 hover:text-redrose-700 font-medium cursor-pointer">
                  Replace video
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

export default ContentVideoModal