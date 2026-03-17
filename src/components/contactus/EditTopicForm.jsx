// src/components/contact/EditTopicForm.jsx
import { useState } from 'react'

export default function EditTopicForm({ topic, onSave, onCancel }) {
  const [data, setData] = useState({
    label: topic.label,
    value: topic.value,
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
          <label className="text-xs font-medium text-gray-600 mb-1 block">Value</label>
          <input
            type="text"
            value={data.value}
            onChange={(e) => setData({ ...data, value: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
          />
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