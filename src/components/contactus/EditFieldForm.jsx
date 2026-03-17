// src/components/contact/EditFieldForm.jsx
import { useState } from 'react'

export default function EditFieldForm({ field, onSave, onCancel }) {
  const [data, setData] = useState({
    label: field.label,
    fieldType: field.fieldType,
    fieldName: field.fieldName,
    placeholder: field.placeholder || '',
    required: field.required,
  })

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Label</label>
          <input
            type="text"
            value={data.label}
            onChange={(e) => setData({ ...data, label: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Field Name</label>
          <input
            type="text"
            value={data.fieldName}
            onChange={(e) => setData({ ...data, fieldName: e.target.value })}
            disabled={field.isDefault}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500 disabled:bg-gray-100"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Type</label>
          <select
            value={data.fieldType}
            onChange={(e) => setData({ ...data, fieldType: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
          >
            <option value="text">Text</option>
            <option value="email">Email</option>
            <option value="textarea">Textarea</option>
            <option value="select">Select</option>
            <option value="tel">Phone</option>
            <option value="number">Number</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 mb-1 block">Placeholder</label>
          <input
            type="text"
            value={data.placeholder}
            onChange={(e) => setData({ ...data, placeholder: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
          />
        </div>
        <div className="flex items-center gap-2 sm:col-span-2">
          <input
            type="checkbox"
            checked={data.required}
            onChange={(e) => setData({ ...data, required: e.target.checked })}
            className="w-4 h-4 text-redrose-600 rounded"
          />
          <label className="text-sm text-gray-700">Required</label>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onSave(data)}
          className="px-4 py-1.5 bg-redrose-600 hover:bg-redrose-700 text-white text-sm rounded-lg cursor-pointer"
        >
          Save
        </button>
        <button
          onClick={onCancel}
          className="px-4 py-1.5 text-gray-600 hover:bg-gray-100 text-sm rounded-lg cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}