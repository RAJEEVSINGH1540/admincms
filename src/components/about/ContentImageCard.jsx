import SectionHeader from './SectionHeader'
import Badge from '../ui/Badge'

const ContentImageCard = ({ data, onEdit, onDelete, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Image & Content" onEdit={onEdit} onDelete={onDelete} disabled={disabled} />
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start">
        {data?.image && (
          <div className="relative rounded-xl overflow-hidden shadow-md">
            <img src={data.image} alt="Content" className="w-full h-40 sm:h-56 object-cover block" />
            <div className="absolute top-3 right-3">
              <Badge className="bg-white/90 text-black">Content Image</Badge>
            </div>
          </div>
        )}
        <div className="space-y-4">
          {data?.paragraph ? (
            <div>
              <p className="text-xs text-gray-400 mb-1">Paragraph 1</p>
              <div className="text-gray-600 leading-relaxed prose prose-sm max-w-none text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: data.paragraph }} />
            </div>
          ) : (
            <p className="text-gray-400 italic text-sm">No content available.</p>
          )}

          {data?.heading2 && (
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs text-redrose-600 mb-1">Heading 2</p>
              <div className="text-base sm:text-lg font-bold text-black prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.heading2 }} />
            </div>
          )}

          {data?.paragraph2 && (
            <div>
              <p className="text-xs text-redrose-600 mb-1">Paragraph 2</p>
              <div className="text-gray-600 leading-relaxed prose prose-sm max-w-none text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: data.paragraph2 }} />
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
)

export default ContentImageCard