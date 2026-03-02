import SectionHeader from './SectionHeader'

const ContentImageCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Content Image & Quote Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      {/* Full Width Image */}
      {data?.image ? (
        <div className="relative rounded-xl overflow-hidden shadow-md mb-5">
          <img
            src={data.image}
            alt="Content background"
            className="w-full h-48 sm:h-64 object-cover block"
            onError={(e) => {
              e.target.src = 'https://placehold.co/1200x400/f3f4f6/9ca3af?text=Image+Error'
            }}
          />
          {data?.quote1 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-6">
              <div
                className="text-white text-lg sm:text-2xl font-semibold text-center drop-shadow-lg max-w-2xl leading-relaxed prose prose-invert prose-lg max-w-none [&>*]:text-white [&_a]:text-white"
                dangerouslySetInnerHTML={{ __html: data.quote1 }}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="bg-gray-50 rounded-xl h-48 flex items-center justify-center mb-5 border-2 border-dashed border-gray-200">
          <div className="text-center">
            <svg className="w-8 h-8 text-gray-200 mx-auto mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-400 italic text-sm">No content image URL set</p>
          </div>
        </div>
      )}

      {/* Quotes — rendered as HTML */}
      <div className="space-y-3">
        {data?.quote1 && (
          <div>
            <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">Quote 1</p>
            <div
              className="text-gray-700 text-sm italic border-l-3 border-redrose-600 pl-3 py-1 prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: data.quote1 }}
            />
          </div>
        )}
        {data?.quote2 && (
          <div>
            <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">Quote 2</p>
            <div
              className="text-gray-700 text-sm italic border-l-3 border-redrose-600 pl-3 py-1 prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: data.quote2 }}
            />
          </div>
        )}
        {!data?.quote1 && !data?.quote2 && (
          <p className="text-gray-400 italic text-sm">No quotes configured</p>
        )}
      </div>
    </div>
  </div>
)

export default ContentImageCard