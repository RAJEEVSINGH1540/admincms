// src/components/vision/cards/CommitmentCard.jsx
import SectionHeader from './SectionHeader'

const CommitmentCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Commitments Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        {[
          { label: 'Badge', value: data?.commitmentBadge },
          { label: 'Heading', value: data?.commitmentHeading },
          { label: 'Quote Author', value: data?.commitmentQuoteAuthor },
        ].map((item, idx) => (
          <div key={idx}>
            <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">{item.label}</p>
            <p className="text-sm text-gray-700 font-medium">{item.value || <span className="text-gray-300 italic">Not set</span>}</p>
          </div>
        ))}
      </div>
      {data?.commitmentQuote && (
        <div className="border-l-3 border-redrose-600 pl-3 py-1 mb-4 bg-gray-50 rounded-r-lg">
          <div className="text-sm text-gray-600 italic prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.commitmentQuote }} />
        </div>
      )}
      {data?.commitments?.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {data.commitments.map((c, idx) => (
            <div key={idx} className="border border-gray-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] bg-redrose-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold">{idx + 1}</span>
                <span className="text-sm font-bold text-black">{c.title}</span>
              </div>
              <p className="text-xs text-gray-500 mb-2 line-clamp-2">{c.description}</p>
              {c.items?.length > 0 && (
                <div className="space-y-1">
                  {c.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-xs text-gray-600">
                      <svg className="w-3 h-3 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
          <p className="text-gray-400 italic text-sm">No commitments. Click edit to add.</p>
        </div>
      )}
    </div>
  </div>
)

export default CommitmentCard