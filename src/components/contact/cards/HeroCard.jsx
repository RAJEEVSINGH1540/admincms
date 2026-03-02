import SectionHeader from './SectionHeader'

const HeroCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Hero Crawler Section (5 Images)" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="mb-5 space-y-2">
        {data?.heading1 ? (
          <div>
            <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-0.5">Heading 1</p>
            <div
              className="text-lg font-bold text-black prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: data.heading1 }}
            />
          </div>
        ) : null}
        {data?.heading2 ? (
          <div>
            <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-0.5">Heading 2</p>
            <div
              className="text-base font-semibold text-gray-700 prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: data.heading2 }}
            />
          </div>
        ) : null}
        {!data?.heading1 && !data?.heading2 && (
          <p className="text-gray-400 italic text-sm">No headings configured</p>
        )}
      </div>

      {data?.images?.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {data.images.map((url, idx) => (
            <div key={idx} className="relative rounded-xl overflow-hidden shadow-sm border border-gray-100 group">
              <img
                src={url}
                alt={`Hero ${idx + 1}`}
                className="w-full h-24 sm:h-32 object-cover"
                onError={(e) => { e.target.src = 'https://placehold.co/400x300/f3f4f6/9ca3af?text=Error' }}
              />
              <div className="absolute top-2 left-2">
                <span className="bg-redrose-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">{idx + 1}</span>
              </div>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[9px] text-white truncate" title={url}>{url}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl">
          <svg className="w-10 h-10 text-gray-200 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-gray-400 italic text-sm">No hero images. Click edit to add up to 5 crawler images.</p>
        </div>
      )}
    </div>
  </div>
)

export default HeroCard