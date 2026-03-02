import SectionHeader from './SectionHeader'

const stripHtml = (html) => {
  if (!html) return ''
  const tmp = document.createElement('div')
  tmp.innerHTML = html
  return tmp.textContent || tmp.innerText || ''
}

const FormCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Contact Form Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      {/* Form Heading — render as HTML properly */}
      {data?.heading && (
        <div className="mb-5">
          <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-1">
            Form Heading
          </p>
          <div
            className="text-black font-semibold text-sm prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: data.heading }}
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Fields */}
        <div>
          <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-3">
            Form Fields ({data?.fields?.length || 0})
          </p>
          <div className="space-y-2">
            {data?.fields?.length > 0 ? (
              data.fields.map((field, idx) => (
                <div
                  key={field.id || idx}
                  className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-100"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-[10px] bg-redrose-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-black truncate">
                        {stripHtml(field.fieldLabel) || field.fieldLabel}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {field.fieldType}
                        {field.isRequired ? ' · Required' : ' · Optional'}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${
                      field.isActive !== false
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {field.isActive !== false ? 'Active' : 'Off'}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-400 italic text-sm py-4">No fields configured</p>
            )}
          </div>
        </div>

        {/* Topics */}
        <div>
          <p className="text-[10px] text-redrose-600 font-semibold tracking-widest uppercase mb-3">
            Topic Dropdown ({data?.topicOptions?.length || 0})
          </p>
          <div className="space-y-2">
            {data?.topicOptions?.length > 0 ? (
              data.topicOptions.map((topic, idx) => (
                <div
                  key={topic.id || idx}
                  className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2.5 border border-gray-100"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-[10px] bg-black text-white w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-black truncate">
                        {topic.optionLabel}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        value: {topic.optionValue}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${
                      topic.isActive !== false
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {topic.isActive !== false ? 'Active' : 'Off'}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-400 italic text-sm py-4">No topics configured</p>
            )}
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default FormCard