import { useRef, useState, useEffect } from 'react'

const BASE_URL = 'http://localhost:8080'

const ContentVideoCard = ({ data, onEdit, disabled }) => {
  const { videoUrl } = data
  const fullVideoUrl = videoUrl
    ? videoUrl.startsWith('http') ? videoUrl : `${BASE_URL}${videoUrl}`
    : ''

  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    setIsPlaying(false)
    setProgress(0)
    setCurrentTime(0)
    setDuration(0)
  }, [fullVideoUrl])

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
    const ct = videoRef.current.currentTime
    const dur = videoRef.current.duration
    setCurrentTime(ct)
    setProgress(dur ? (ct / dur) * 100 : 0)
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration)
  }

  const handleSeek = (e) => {
    if (!videoRef.current || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    videoRef.current.currentTime = pct * duration
  }

  const formatTime = (s) => {
    if (!s || isNaN(s)) return '0:00'
    return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-redrose-50 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-black truncate">Content Video Section</h3>
            <p className="text-xs text-gray-400 mt-0.5 truncate">Centered video (80% width) with sound, play/pause & seek</p>
          </div>
        </div>
        <button
          onClick={onEdit}
          disabled={disabled}
          className="flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-medium text-redrose-600 hover:bg-redrose-50 rounded-xl transition-all disabled:opacity-40 cursor-pointer shrink-0 ml-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <span className="hidden sm:inline">Edit</span>
        </button>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-6">
        {fullVideoUrl ? (
          <div className="mx-auto w-full sm:w-[85%] md:w-[80%]">
            {/* Video */}
            <div className="relative rounded-xl overflow-hidden bg-black aspect-video group">
              <video
                ref={videoRef}
                key={fullVideoUrl}
                src={fullVideoUrl}
                className="w-full h-full object-cover"
                playsInline
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => setIsPlaying(false)}
              />

              {/* Center Play/Pause */}
              <button
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/10 transition-all cursor-pointer group/btn"
              >
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/90 flex items-center justify-center shadow-xl transition-all duration-300 ${
                  isPlaying ? 'opacity-0 group-hover/btn:opacity-100 scale-90 group-hover/btn:scale-100' : 'opacity-100 scale-100'
                }`}>
                  {isPlaying ? (
                    <svg className="w-5 h-5 sm:w-7 sm:h-7 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 sm:w-7 sm:h-7 text-black ml-0.5 sm:ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </div>
              </button>

              {/* Sound Badge */}
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10">
                <span className="inline-flex items-center gap-1 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-black/50 backdrop-blur-sm text-white text-[10px] sm:text-xs font-medium">
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                  <span className="hidden sm:inline">Sound On</span>
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-3 px-0.5 sm:px-1">
              <button
                onClick={togglePlay}
                className="w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-redrose-50 hover:text-redrose-600 transition-all cursor-pointer shrink-0"
              >
                {isPlaying ? (
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                  </svg>
                ) : (
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              <span className="text-[10px] sm:text-xs text-gray-500 font-mono w-7 sm:w-10 shrink-0 text-center">
                {formatTime(currentTime)}
              </span>

              <div
                className="flex-1 h-1.5 sm:h-2 bg-gray-200 rounded-full cursor-pointer relative overflow-hidden group/seek"
                onClick={handleSeek}
              >
                <div
                  className="absolute left-0 top-0 h-full bg-redrose-600 rounded-full transition-[width] duration-100"
                  style={{ width: `${progress}%` }}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 bg-redrose-600 rounded-full shadow-md border-2 border-white opacity-0 group-hover/seek:opacity-100 transition-opacity"
                  style={{ left: `calc(${progress}% - 5px)` }}
                />
              </div>

              <span className="text-[10px] sm:text-xs text-gray-500 font-mono w-7 sm:w-10 shrink-0 text-center">
                {formatTime(duration)}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
            <svg className="w-10 h-10 sm:w-14 sm:h-14 mb-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs sm:text-sm font-medium">No content video uploaded</p>
            <p className="text-[10px] sm:text-xs mt-1 text-gray-300">Click Edit to add a centered video with sound</p>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
          {['80% Width', 'Centered', 'With Sound', 'Play/Pause', 'Seekable'].map((tag) => (
            <span key={tag} className="text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-gray-100 text-gray-500 font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ContentVideoCard