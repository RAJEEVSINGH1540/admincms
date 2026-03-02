const BASE_URL = 'http://localhost:8080'

const HeroVideoCard = ({ data, onEdit, disabled }) => {
  const { videoUrl, heading, paragraph } = data

  const fullVideoUrl = videoUrl
    ? videoUrl.startsWith('http') ? videoUrl : `${BASE_URL}${videoUrl}`
    : ''

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-redrose-50 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-black truncate">Hero Video Section</h3>
            <p className="text-xs text-gray-400 mt-0.5 truncate">Full-width autoplay muted video with overlay text</p>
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
          <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
            <video
              key={fullVideoUrl}
              src={fullVideoUrl}
              className="w-full h-full object-cover"
              muted
              loop
              autoPlay
              playsInline
            />

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

            {/* Text Overlay — Bottom Left — RESPONSIVE & OVERFLOW SAFE */}
            <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5 md:p-6 z-10">
              <div className="max-w-full sm:max-w-[70%] md:max-w-[60%] lg:max-w-[50%]">
                {heading ? (
                  <div
                    className="
                      text-white mb-1 sm:mb-2
                      overflow-hidden
                      [&>*]:!m-0 [&>*]:!mb-1
                      [&>*]:!leading-tight
                      [&>*]:!break-words
                      [&>*]:!overflow-wrap-anywhere
                      [&_h1]:!text-sm [&_h1]:sm:!text-lg [&_h1]:md:!text-xl [&_h1]:lg:!text-2xl [&_h1]:!font-bold
                      [&_h2]:!text-sm [&_h2]:sm:!text-base [&_h2]:md:!text-lg [&_h2]:lg:!text-xl [&_h2]:!font-bold
                      [&_h3]:!text-xs [&_h3]:sm:!text-sm [&_h3]:md:!text-base [&_h3]:lg:!text-lg [&_h3]:!font-semibold
                      [&_h4]:!text-xs [&_h4]:sm:!text-sm [&_h4]:md:!text-base [&_h4]:!font-semibold
                      [&_p]:!text-[10px] [&_p]:sm:!text-xs [&_p]:md:!text-sm [&_p]:lg:!text-base
                      [&_span]:!text-inherit
                      [&_strong]:!font-bold
                      [&_em]:!italic
                      [&_a]:!text-redrose-300 [&_a]:!underline
                      [&_ul]:!pl-4 [&_ul]:!text-xs [&_ul]:sm:!text-sm
                      [&_ol]:!pl-4 [&_ol]:!text-xs [&_ol]:sm:!text-sm
                      [&_li]:!mb-0.5
                      [&_blockquote]:!border-l-2 [&_blockquote]:!border-white/30 [&_blockquote]:!pl-2 [&_blockquote]:sm:!pl-3 [&_blockquote]:!text-white/70 [&_blockquote]:!text-xs [&_blockquote]:sm:!text-sm
                    "
                    dangerouslySetInnerHTML={{ __html: heading }}
                  />
                ) : (
                  <p className="text-white/40 text-xs sm:text-sm italic">No heading set</p>
                )}

                {paragraph ? (
                  <div
                    className="
                      text-white/80 mt-1
                      overflow-hidden
                      [&>*]:!m-0 [&>*]:!mb-0.5
                      [&>*]:!leading-snug
                      [&>*]:!break-words
                      [&>*]:!overflow-wrap-anywhere
                      [&_h1]:!text-xs [&_h1]:sm:!text-sm [&_h1]:md:!text-base [&_h1]:!font-bold
                      [&_h2]:!text-xs [&_h2]:sm:!text-sm [&_h2]:md:!text-base [&_h2]:!font-bold
                      [&_h3]:!text-[10px] [&_h3]:sm:!text-xs [&_h3]:md:!text-sm [&_h3]:!font-semibold
                      [&_p]:!text-[10px] [&_p]:sm:!text-xs [&_p]:md:!text-sm
                      [&_span]:!text-inherit
                      [&_strong]:!font-bold
                      [&_em]:!italic
                      [&_a]:!text-redrose-300 [&_a]:!underline
                      [&_ul]:!pl-3 [&_ul]:!text-[10px] [&_ul]:sm:!text-xs
                      [&_ol]:!pl-3 [&_ol]:!text-[10px] [&_ol]:sm:!text-xs
                      [&_li]:!mb-0
                      [&_blockquote]:!border-l-2 [&_blockquote]:!border-white/20 [&_blockquote]:!pl-2 [&_blockquote]:!text-white/60 [&_blockquote]:!text-[10px] [&_blockquote]:sm:!text-xs
                    "
                    dangerouslySetInnerHTML={{ __html: paragraph }}
                  />
                ) : (
                  <p className="text-white/30 text-[10px] sm:text-xs italic">No paragraph set</p>
                )}
              </div>
            </div>

            {/* Muted Badge */}
            <div className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10">
              <span className="inline-flex items-center gap-1 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-black/50 backdrop-blur-sm text-white text-[10px] sm:text-xs font-medium">
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
                <span className="hidden sm:inline">Muted</span>
              </span>
            </div>

            {/* Autoplay Badge */}
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
              <span className="inline-flex items-center gap-1 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md sm:rounded-lg bg-redrose-600/80 backdrop-blur-sm text-white text-[10px] sm:text-xs font-medium">
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span className="hidden sm:inline">Autoplay</span>
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
            <svg className="w-10 h-10 sm:w-14 sm:h-14 mb-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <p className="text-xs sm:text-sm font-medium">No hero video uploaded</p>
            <p className="text-[10px] sm:text-xs mt-1 text-gray-300">Click Edit to add a full-width autoplay video</p>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
          {['Full Width', 'Autoplay', 'Muted', 'Loop', 'Seekable'].map((tag) => (
            <span key={tag} className="text-[10px] sm:text-xs px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-gray-100 text-gray-500 font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HeroVideoCard