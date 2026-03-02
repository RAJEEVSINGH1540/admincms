import SectionHeader from './SectionHeader'
import EmptyState from '../ui/EmptyState'
import Badge from '../ui/Badge'

const BannerCard = ({ data, onEdit, onDelete, disabled }) => {
  const hasContent = data?.image || data?.heading || data?.paragraph || data?.heading2 || data?.paragraph2

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      <SectionHeader title="Banner Section" onEdit={onEdit} onDelete={onDelete} disabled={disabled} />
      <div className="p-4 sm:p-6 space-y-4">
        {data?.image && (
          <div className="relative rounded-xl overflow-hidden">
            <img src={data.image} alt="Banner" className="w-full h-40 sm:h-52 md:h-64 object-cover block" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
              <Badge className="bg-redrose-600 text-white shadow-md">Banner Image</Badge>
            </div>
          </div>
        )}

        {data?.heading && (
          <div>
            <p className="text-xs text-gray-400 mb-1">Heading 1</p>
            <div className="text-lg sm:text-2xl font-bold text-black prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.heading }} />
          </div>
        )}

        {data?.paragraph && (
          <div>
            <p className="text-xs text-gray-400 mb-1">Paragraph 1</p>
            <div className="text-gray-600 leading-relaxed prose prose-sm max-w-none text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: data.paragraph }} />
          </div>
        )}

        {data?.heading2 && (
          <div className="pt-2 border-t border-gray-100">
            <p className="text-xs text-redrose-600 mb-1">Heading 2 (Additional)</p>
            <div className="text-base sm:text-xl font-bold text-black prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: data.heading2 }} />
          </div>
        )}

        {data?.paragraph2 && (
          <div>
            <p className="text-xs text-redrose-600 mb-1">Paragraph 2 (Additional)</p>
            <div className="text-gray-600 leading-relaxed prose prose-sm max-w-none text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: data.paragraph2 }} />
          </div>
        )}

        {!hasContent && <EmptyState />}
      </div>
    </div>
  )
}

export default BannerCard