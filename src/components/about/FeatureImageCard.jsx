import SectionHeader from './SectionHeader'
import Badge from '../ui/Badge'

const FeatureImageCard = ({ data, onEdit, onDelete, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Feature Image" onEdit={onEdit} onDelete={onDelete} disabled={disabled} />
    <div className="p-4 sm:p-6">
      {data?.image?.trim() ? (
        <div className="relative rounded-xl overflow-hidden shadow-md">
          <img
            src={data.image}
            alt="Feature"
            className="w-full h-48 sm:h-64 md:h-72 object-cover block"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextElementSibling.style.display = 'flex'
            }}
          />
          <div className="hidden w-full h-48 sm:h-64 md:h-72 bg-gray-100 flex-col items-center justify-center gap-2">
            <svg className="size-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-sm text-gray-400">Image failed to load</p>
          </div>
          <div className="absolute top-3 right-3">
            <Badge className="bg-white/90 text-black">Feature Image</Badge>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 sm:py-16 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
          <svg className="size-12 sm:size-16 mx-auto mb-3 sm:mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-sm">No image. Click Edit to add one.</p>
        </div>
      )}
    </div>
  </div>
)

export default FeatureImageCard