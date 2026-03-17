// src/components/contact/ContactFieldsTab.jsx
import { useState } from 'react'
import { SectionHeader } from './contactShared'
import EditFieldForm from './EditFieldForm'

export default function ContactFieldsTab({
  formFields,
  saving,
  onAddField,
  onUpdateField,
  onDeleteField,
  onToggleFieldActive,
}) {
  const [showAddField, setShowAddField] = useState(false)
  const [editingField, setEditingField] = useState(null)
  const [newField, setNewField] = useState({
    label: '',
    fieldType: 'text',
    fieldName: '',
    placeholder: '',
    required: false,
  })

  const handleAdd = async () => {
    const success = await onAddField(newField)
    if (success) {
      setNewField({ label: '', fieldType: 'text', fieldName: '', placeholder: '', required: false })
      setShowAddField(false)
    }
  }

  const handleUpdate = async (id, data) => {
    const success = await onUpdateField(id, data)
    if (success) setEditingField(null)
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <SectionHeader
            icon="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            title="Form Fields"
            subtitle="Manage form fields — default fields cannot be deleted"
          />
          <button
            onClick={() => setShowAddField(true)}
            className="px-4 py-2 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-medium rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Field
          </button>
        </div>

        {/* Field List */}
        <div className="space-y-3">
          {formFields.map((field) => (
            <div
              key={field.id}
              className={`border rounded-xl p-4 transition-all ${
                field.active ? 'border-gray-200 bg-white' : 'border-gray-100 bg-gray-50 opacity-60'
              }`}
            >
              {editingField === field.id ? (
                <EditFieldForm
                  field={field}
                  onSave={(data) => handleUpdate(field.id, data)}
                  onCancel={() => setEditingField(null)}
                />
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                      {field.sortOrder + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-900">{field.label}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-medium">
                          {field.fieldType}
                        </span>
                        {field.required && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 font-medium">
                            Required
                          </span>
                        )}
                        {field.isDefault && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-medium">
                            System
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-400 mt-0.5 block">
                        Field: {field.fieldName}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Toggle Active */}
                    <button
                      onClick={() => onToggleFieldActive(field)}
                      className={`w-9 h-5 rounded-full transition-all cursor-pointer ${
                        field.active ? 'bg-emerald-500' : 'bg-gray-300'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${
                          field.active ? 'translate-x-4.5' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                    {/* Edit */}
                    <button
                      onClick={() => setEditingField(field.id)}
                      className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </button>
                    {/* Delete (only non-default) */}
                    {!field.isDefault && (
                      <button
                        onClick={() => onDeleteField(field.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Add Field Form */}
        {showAddField && (
          <div className="mt-4 border-2 border-dashed border-redrose-200 rounded-xl p-5 bg-redrose-50/30">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Add New Field</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Label *</label>
                <input
                  type="text"
                  value={newField.label}
                  onChange={(e) => setNewField({ ...newField, label: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
                  placeholder="e.g. Phone Number"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">
                  Field Name *
                </label>
                <input
                  type="text"
                  value={newField.fieldName}
                  onChange={(e) =>
                    setNewField({
                      ...newField,
                      fieldName: e.target.value.replace(/\s/g, '_').toLowerCase(),
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
                  placeholder="e.g. phone_number"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">Field Type</label>
                <select
                  value={newField.fieldType}
                  onChange={(e) => setNewField({ ...newField, fieldType: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
                >
                  <option value="text">Text</option>
                  <option value="email">Email</option>
                  <option value="textarea">Textarea</option>
                  <option value="tel">Phone</option>
                  <option value="number">Number</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 mb-1 block">
                  Placeholder
                </label>
                <input
                  type="text"
                  value={newField.placeholder}
                  onChange={(e) => setNewField({ ...newField, placeholder: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
                  placeholder="Optional placeholder text"
                />
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={newField.required}
                  onChange={(e) => setNewField({ ...newField, required: e.target.checked })}
                  className="w-4 h-4 text-redrose-600 rounded"
                />
                <label className="text-sm text-gray-700">Required field</label>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={handleAdd}
                disabled={saving}
                className="px-5 py-2 bg-redrose-600 hover:bg-redrose-700 disabled:bg-gray-400 text-white text-sm font-medium rounded-lg transition-all cursor-pointer"
              >
                {saving ? 'Adding...' : 'Add Field'}
              </button>
              <button
                onClick={() => {
                  setShowAddField(false)
                  setNewField({
                    label: '',
                    fieldType: 'text',
                    fieldName: '',
                    placeholder: '',
                    required: false,
                  })
                }}
                className="px-5 py-2 text-gray-600 hover:text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-100 transition-all cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}