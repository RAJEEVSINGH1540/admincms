// src/components/vendor/modals/VendorFormModal.jsx
import { useState } from 'react'
import ModalWrapper from '../../contact/modals/ModalWrapper'
import RichTextEditor from '../../editor/RichTextEditor'

const FIELD_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
  { value: 'tel', label: 'Phone' },
  { value: 'number', label: 'Number' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'dropdown', label: 'Dropdown' },
]

const DEFAULT_FIELDS = [
  { fieldName: 'name', fieldLabel: 'Name', fieldType: 'text', placeholder: 'Enter your name', isRequired: true, sortOrder: 0, isActive: true },
  { fieldName: 'organisation', fieldLabel: 'Organisation', fieldType: 'text', placeholder: 'Enter organisation', isRequired: true, sortOrder: 1, isActive: true },
  { fieldName: 'designation', fieldLabel: 'Designation', fieldType: 'text', placeholder: 'Enter designation', isRequired: false, sortOrder: 2, isActive: true },
  { fieldName: 'email', fieldLabel: 'Email', fieldType: 'email', placeholder: 'Enter email address', isRequired: true, sortOrder: 3, isActive: true },
  { fieldName: 'phone_number', fieldLabel: 'Phone Number', fieldType: 'tel', placeholder: 'Enter phone number', isRequired: true, sortOrder: 4, isActive: true },
  { fieldName: 'license_number', fieldLabel: 'License Number', fieldType: 'text', placeholder: 'Enter license number', isRequired: false, sortOrder: 5, isActive: true },
]

const VendorFormModal = ({ data, onSave, onClose, saving }) => {
  const [formHeading, setFormHeading] = useState(data?.formHeading || '')
  const [formDescription, setFormDescription] = useState(data?.formDescription || '')
  const [fields, setFields] = useState(
    data?.fields?.length > 0
      ? data.fields.map((f) => ({ ...f }))
      : DEFAULT_FIELDS.map((f) => ({ ...f }))
  )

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

  const removeField = (i) => setFields((p) => p.filter((_, idx) => idx !== i))

  const moveField = (from, direction) => {
    const to = from + direction
    if (to < 0 || to >= fields.length) return
    setFields((p) => {
      const next = [...p]
      ;[next[from], next[to]] = [next[to], next[from]]
      return next.map((f, idx) => ({ ...f, sortOrder: idx }))
    })
  }

  const inputCls =
    'w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-black focus:outline-none focus:border-redrose-600 bg-white transition-all'

  const handleSave = () => {
    onSave({
      formHeading,
      formDescription,
      fields: fields.map((f, i) => ({ ...f, sortOrder: i })),
    })
  }

  return (
    <ModalWrapper
      title="Edit Vendor / Supplier Form"
      onClose={onClose}
      onSave={handleSave}
      saving={saving}
      size="xl"
    >
      <div className="space-y-8">
        {/* Form Heading */}
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
            Form Heading
          </label>
          <RichTextEditor
            value={formHeading}
            onChange={setFormHeading}
            placeholder="Vendor / Supplier Registration Form"
            height="80px"
          />
        </div>

        {/* Form Description */}
        <div>
          <label className="block text-[10px] font-semibold text-redrose-600 mb-1.5 tracking-widest uppercase">
            Form Description (Optional)
          </label>
          <RichTextEditor
            value={formDescription}
            onChange={setFormDescription}
            placeholder="Please fill in the details below..."
            height="80px"
          />
        </div>

        {/* ===== FORM FIELDS ===== */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-[10px] font-semibold text-redrose-600 tracking-widest uppercase">
              Form Fields ({fields.length})
            </label>
            <button
              onClick={addField}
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
              Add Field
            </button>
          </div>

          <div className="space-y-4">
            {fields.map((field, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-xl p-4 bg-gray-50/50"
              >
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
                  <div className="flex items-center gap-1">
                    {/* Move Up */}
                    <button
                      onClick={() => moveField(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer transition-all disabled:opacity-20"
                      title="Move up"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                      </svg>
                    </button>
                    {/* Move Down */}
                    <button
                      onClick={() => moveField(idx, 1)}
                      disabled={idx === fields.length - 1}
                      className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer transition-all disabled:opacity-20"
                      title="Move down"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {/* Delete */}
                    <button
                      onClick={() => removeField(idx)}
                      className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer transition-all"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Field Config Grid */}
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
                      placeholder="e.g. license_number"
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
                      placeholder="e.g. License Number"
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
                        <option key={ft.value} value={ft.value}>
                          {ft.label}
                        </option>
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
                      placeholder="Placeholder text..."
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
                No form fields added yet. Click "Add Field" to begin.
              </p>
            )}
          </div>
        </div>
      </div>
    </ModalWrapper>
  )
}

export default VendorFormModal