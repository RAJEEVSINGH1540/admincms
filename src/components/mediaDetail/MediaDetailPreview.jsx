// src/components/mediaDetail/MediaDetailPreview.jsx

const BASE_URL = 'http://localhost:8080'

const MediaDetailPreview = ({ data }) => {
  const getImageSrc = (url) => {
    if (!url) return null
    if (url.startsWith('blob:') || url.startsWith('http')) return url
    return `${BASE_URL}${url}`
  }

  return (
    <div className="space-y-8">
      {/* Section Title */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
        <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
          <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-black">Live Preview</h2>
          <p className="text-sm text-gray-500">
            Preview how this article will look. "Other News" sidebar auto-populates from other active articles.
          </p>
        </div>
      </div>

      {/* Preview Container */}
      <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
        {/* ==================== BANNER PREVIEW ==================== */}
        <div className="relative w-full h-[400px] overflow-hidden bg-gray-100">
          {getImageSrc(data.bannerImageUrl) ? (
            <img src={getImageSrc(data.bannerImageUrl)} alt="Banner" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="text-center">
                <svg className="w-16 h-16 mx-auto mb-2 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="text-sm">Banner Image</p>
              </div>
            </div>
          )}

          {/* Overlay Card */}
          <div className="absolute top-1/2 left-[6%] -translate-y-1/2 bg-white shadow-2xl w-[35%] max-w-[320px] p-5">
            {getImageSrc(data.cardImageUrl) ? (
              <div className="aspect-[8/9] overflow-hidden mb-4 bg-gray-50">
                <img src={getImageSrc(data.cardImageUrl)} alt="Card" className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="aspect-[8/9] mb-4 bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                Card Image
              </div>
            )}
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-2">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{data.cardDate || 'No date'}</span>
            </div>
            <p className="text-[11px] text-gray-700 leading-relaxed">{data.cardDescription || 'No description'}</p>
          </div>
        </div>

        {/* ==================== ARTICLE PREVIEW ==================== */}
        <div className="p-8 md:p-12 flex flex-col lg:flex-row gap-10">
          {/* Left Column */}
          <div className="flex-1 lg:w-[70%]">
            <h1 className="text-xl md:text-2xl font-normal text-black mb-6 leading-relaxed">
              {data.articleTitle || 'No title'}
            </h1>

            {(data.articleParagraphs || []).map((para, i) => (
              <p key={`above-${i}`} className="text-sm text-gray-700 mb-4 leading-relaxed text-justify">
                {para}
              </p>
            ))}

            {getImageSrc(data.contentImageUrl) && (
              <div className="w-full aspect-video overflow-hidden my-6 bg-gray-50">
                <img src={getImageSrc(data.contentImageUrl)} alt="Content" className="w-full h-full object-cover" />
              </div>
            )}

            {(data.imageBelowParagraphs || []).map((para, i) => (
              <p key={`below-${i}`} className="text-sm text-gray-700 mb-4 leading-relaxed text-justify">
                {para}
              </p>
            ))}

            {/* Footer */}
            <div className="mt-8 pt-4 border-t border-gray-200 flex justify-between items-center">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>{data.articleDate || 'No date'}</span>
              </div>
              <span className="text-sm font-medium text-black">Share ↗</span>
            </div>
          </div>

          {/* Right Column - Other News Placeholder */}
          <div className="lg:w-[30%]">
            <h2 className="text-xl font-normal text-black mb-4">Other News</h2>
            <div className="w-full h-[2px] bg-black mb-6" />

            <div className="py-8 text-center text-gray-400">
              <svg className="w-10 h-10 mx-auto mb-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-xs leading-relaxed">
                Other active articles will automatically<br />appear here on the live website
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MediaDetailPreview