import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import RichTextEditor from '../../editor/RichTextEditor'

const ContentImageModal = ({ data, onSave, onClose, saving }) => {
  const [image, setImage] = useState(data?.image || '')
  const [quote1, setQuote1] = useState(data?.quote1 || '')
  const [quote2, setQuote2] = useState(data?.quote2 || '')

  return (
    <ModalWrapper title="Edit Content Image & Quotes" onClose={onClose} onSave={() => onSave({ image, quote1, quote2 })} saving={saving} size="lg">
      <div className="space-y-6">
        {/* Image URL */}
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
            Full Width Background Image URL
          </label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 transition-all"
              placeholder="https://example.com/contact-bg.jpg"
            />
          </div>
          {image && (
            <div className="mt-3 relative rounded-xl overflow-hidden border border-gray-200">
              <img src={image} alt="Preview" className="w-full h-44 object-cover"
                onError={(e) => { e.target.src = 'https://placehold.co/1200x400/fef2f2/e11d48?text=Invalid+URL' }} />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-6">
                <div className="text-white text-lg font-semibold text-center max-w-lg drop-shadow-lg leading-relaxed prose prose-invert"
                  dangerouslySetInnerHTML={{ __html: quote1 || 'Your quote will appear here' }} />
              </div>
            </div>
          )}
        </div>

        {/* Quote 1 - Rich Text */}
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
            Welcome Quote 1 *
          </label>
          <RichTextEditor
            value={quote1}
            onChange={setQuote1}
            placeholder="If you have any inquiries, Please do not hesitate to contact us:"
            height="100px"
          />
          <p className="text-[10px] text-gray-400 mt-1">This appears overlaid on the background image</p>
        </div>

        {/* Quote 2 - Rich Text */}
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
            Welcome Quote 2 (Optional)
          </label>
          <RichTextEditor
            value={quote2}
            onChange={setQuote2}
            placeholder="Additional quote..."
            height="100px"
          />
        </div>
      </div>
    </ModalWrapper>
  )
}

export default ContentImageModal