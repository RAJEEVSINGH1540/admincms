import { useState } from 'react'
import ModalWrapper from './ModalWrapper'
import RichTextEditor from '../../editor/RichTextEditor'

const FIELD_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'tel', label: 'Phone' },
  { value: 'number', label: 'Number' },
]

const FormModal = ({ data, onSave, onClose, saving }) => {
  const [heading, setHeading] = useState(data?.heading || '')
  const [fields, setFields] = useState(
    data?.fields?.map((f) => ({ ...f })) || []
  )
  const [topicOptions, setTopicOptions] = useState(
    data?.topicOptions?.map((t) => ({ ...t })) || []
  )

  // Field handlers
  const updateField = (i, key, val) =>
    setFields((p) => p.map((f, idx) => (idx === i ? { ...f, [key]: val } : f)))
  const addField = () =>
    setFields((p) => [
      ...p,
      {
        fieldName: '',
        fieldLabel: '',
        fieldType: 'text',
        placeholder: '',
        isRequired: false,
        sortOrder: p.length,
        isActive: true,
      },
    ])
  const removeField = (i) =>
    setFields((p) => p.filter((_, idx) => idx !== i))

  // Topic handlers
  const updateTopic = (i, key, val) =>
    setTopicOptions((p) =>
      p.map((t, idx) => (idx === i ? { ...t, [key]: val } : t))
    )
  const addTopic = () =>
    setTopicOptions((p) => [
      ...p,
      {
        optionValue: '',
        optionLabel: '',
        sortOrder: p.length,
        isActive: true,
      },
    ])
  const removeTopic = (i) =>
    setTopicOptions((p) => p.filter((_, idx) => idx !== i))

  const inputCls =
    'w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:border-redrose-600 bg-white transition-all'

  const handleSave = () => {
    onSave({
      heading,
      backgroundImage: '', // removed — always empty
      fields: fields.map((f, i) => ({ ...f, sortOrder: i })),
      topicOptions: topicOptions.map((t, i) => ({ ...t, sortOrder: i })),
    })
  }

  return (
    <ModalWrapper
      title="Edit Contact Form Section"
      onClose={onClose}
      onSave={handleSave}
      saving={saving}
      size="xl"
    >
      <div className="space-y-8">
        {/* Form Heading — Rich Text (Optional) */}
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
            Form Heading (Optional)
          </label>
          <RichTextEditor
            value={heading}
            onChange={setHeading}
            placeholder="If you have any inquiries, Please do not hesitate to contact us:"
            height="80px"
          />
        </div>

        {/* ===== TOPIC OPTIONS ===== */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">
              Dropdown Topic Options ({topicOptions.length})
              <span className="text-gray-400 font-normal ml-1">— Optional</span>
            </label>
            <button
              onClick={addTopic}
              className="flex items-center gap-1.5 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Option
            </button>
          </div>

          <div className="space-y-2">
            {topicOptions.map((topic, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 sm:gap-3 bg-gray-50 rounded-xl px-3 sm:px-4 py-3 border border-gray-100"
              >
                <span className="text-[10px] bg-black text-white w-5 h-5 rounded-full flex items-center justify-center font-bold shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={topic.optionLabel}
                    onChange={(e) => updateTopic(idx, 'optionLabel', e.target.value)}
                    className={inputCls}
                    placeholder="Label (e.g. General Inquiry)"
                  />
                  <input
                    type="text"
                    value={topic.optionValue}
                    onChange={(e) => updateTopic(idx, 'optionValue', e.target.value)}
                    className={inputCls}
                    placeholder="Value (e.g. general)"
                  />
                </div>
                <label className="flex items-center gap-1 shrink-0 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={topic.isActive !== false}
                    onChange={(e) => updateTopic(idx, 'isActive', e.target.checked)}
                    className="accent-redrose-600 w-3.5 h-3.5"
                  />
                  <span className="text-[10px] text-gray-500">On</span>
                </label>
                <button
                  onClick={() => removeTopic(idx)}
                  className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer shrink-0 transition-all"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
            {topicOptions.length === 0 && (
              <p className="text-gray-400 text-sm text-center py-4 border-2 border-dashed border-gray-200 rounded-xl">
                No topic options added yet.
              </p>
            )}
          </div>
        </div>

        {/* ===== FORM FIELDS ===== */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">
              Form Fields ({fields.length})
              <span className="text-gray-400 font-normal ml-1">— Optional</span>
            </label>
            <button
              onClick={addField}
              className="flex items-center gap-1.5 text-xs font-semibold text-redrose-600 hover:bg-redrose-50 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Field
            </button>
          </div>

          <div className="space-y-4">
            {fields.map((field, idx) => (
              <div key={idx} className="border border-gray-200 rounded-xl p-4 bg-gray-50/50">
                {/* Field Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-redrose-600 text-white w-5 h-5 rounded-full flex items-center justify-center font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-bold text-black">
                      {field.fieldLabel || 'New Field'}
                    </span>
                    <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                      {field.fieldType}
                    </span>
                  </div>
                  <button
                    onClick={() => removeField(idx)}
                    className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                {/* Field Config */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">
                      Field Name
                    </label>
                    <input
                      type="text"
                      value={field.fieldName}
                      onChange={(e) => updateField(idx, 'fieldName', e.target.value)}
                      className={inputCls}
                      placeholder="e.g. company_name"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">
                      Label
                    </label>
                    <input
                      type="text"
                      value={field.fieldLabel}
                      onChange={(e) => updateField(idx, 'fieldLabel', e.target.value)}
                      className={inputCls}
                      placeholder="e.g. COMPANY NAME"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">
                      Type
                    </label>
                    <select
                      value={field.fieldType}
                      onChange={(e) => updateField(idx, 'fieldType', e.target.value)}
                      className={`${inputCls} cursor-pointer`}
                    >
                      {FIELD_TYPES.map((ft) => (
                        <option key={ft.value} value={ft.value}>{ft.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-gray-500 mb-1 tracking-widest uppercase">
                      Placeholder
                    </label>
                    <input
                      type="text"
                      value={field.placeholder}
                      onChange={(e) => updateField(idx, 'placeholder', e.target.value)}
                      className={inputCls}
                      placeholder="Placeholder..."
                    />
                  </div>
                </div>

                {/* Toggles */}
                <div className="flex items-center gap-6 mt-3 pt-3 border-t border-gray-100">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={field.isRequired === true}
                      onChange={(e) => updateField(idx, 'isRequired', e.target.checked)}
                      className="accent-redrose-600 w-3.5 h-3.5"
                    />
                    <span className="text-xs text-gray-600">Required</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={field.isActive !== false}
                      onChange={(e) => updateField(idx, 'isActive', e.target.checked)}
                      className="accent-redrose-600 w-3.5 h-3.5"
                    />
                    <span className="text-xs text-gray-600">Active</span>
                  </label>
                </div>
              </div>
            ))}
            {fields.length === 0 && (
              <p className="text-gray-400 text-sm text-center py-6 border-2 border-dashed border-gray-200 rounded-xl">
                No form fields added yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </ModalWrapper>
  )
}

export default FormModal