import { useState, useEffect } from 'react'
import { getAllFormFields, createFormField, updateFormField, deleteFormField } from '../../api/vendorApi'

const FIELD_TYPES = ['text', 'email', 'tel', 'number', 'textarea', 'select']

const emptyField = {
  fieldKey: '',
  fieldLabel: '',
  fieldType: 'text',
  placeholder: '',
  options: '',
  isRequired: false,
  isActive: true,
  displayOrder: 0,
  validationPattern: '',
  validationMessage: '',
  minLength: null,
  maxLength: null,
}

const VendorFormFieldsTab = () => {
  const [fields, setFields] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingField, setEditingField] = useState(null)
  const [formData, setFormData] = useState(emptyField)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchFields()
  }, [])

  const fetchFields = async () => {
    try {
      setLoading(true)
      const res = await getAllFormFields()
      setFields(res.data || [])
    } catch (err) {
      console.error('Failed to fetch form fields:', err)
    } finally {
      setLoading(false)
    }
  }

  const openCreateModal = () => {
    setEditingField(null)
    setFormData(emptyField)
    setShowModal(true)
  }

  const openEditModal = (field) => {
    setEditingField(field)
    setFormData({
      fieldKey: field.fieldKey,
      fieldLabel: field.fieldLabel,
      fieldType: field.fieldType,
      placeholder: field.placeholder || '',
      options: field.options || '',
      isRequired: field.isRequired,
      isActive: field.isActive,
      displayOrder: field.displayOrder,
      validationPattern: field.validationPattern || '',
      validationMessage: field.validationMessage || '',
      minLength: field.minLength,
      maxLength: field.maxLength,
    })
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!formData.fieldKey.trim() || !formData.fieldLabel.trim()) {
      alert('Field key and label are required')
      return
    }
    try {
      setSaving(true)
      if (editingField) {
        await updateFormField(editingField.id, formData)
      } else {
        await createFormField(formData)
      }
      await fetchFields()
      setShowModal(false)
    } catch (err) {
      alert(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteField = async (id) => {
    if (!confirm('Delete this field? This will not remove data already submitted.')) return
    try {
      await deleteFormField(id)
      await fetchFields()
    } catch (err) {
      alert(err.message)
    }
  }

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }))
    // Auto-generate field key from label
    if (key === 'fieldLabel' && !editingField) {
      setFormData(prev => ({
        ...prev,
        [key]: value,
        fieldKey: value.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, ''),
      }))
    }
  }

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-8">
        <div className="flex items-center justify-center gap-3">
          <div className="w-5 h-5 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
          <span className="text-gray-500">Loading form fields...</span>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Dynamic Registration Fields</h3>
            <p className="text-xs text-gray-500 mt-0.5">These fields appear in the vendor registration form as additional fields</p>
          </div>
          <button
            onClick={openCreateModal}
            className="px-4 py-2 bg-gray-900 text-white text-xs font-medium rounded-lg hover:bg-gray-800 transition-colors"
          >
            + Add Field
          </button>
        </div>

        {/* List */}
        {fields.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <p>No custom fields yet. Add one to extend the registration form.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {fields.map((field) => (
              <div key={field.id} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-gray-900">{field.fieldLabel}</p>
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{field.fieldType}</span>
                    {field.isRequired && <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">Required</span>}
                    {!field.isActive && <span className="text-xs bg-gray-200 text-gray-500 px-2 py-0.5 rounded-full">Inactive</span>}
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">Key: {field.fieldKey} · Order: {field.displayOrder}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(field)}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteField(field.id)}
                    className="text-xs text-red-600 hover:text-red-800 font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">
                {editingField ? 'Edit Field' : 'Add New Field'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
            </div>
            <div className="p-6 space-y-4">
              {/* Field Label */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Field Label *</label>
                <input
                  type="text"
                  value={formData.fieldLabel}
                  onChange={(e) => handleChange('fieldLabel', e.target.value)}
                  placeholder="e.g., GST Number"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              {/* Field Key */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Field Key *</label>
                <input
                  type="text"
                  value={formData.fieldKey}
                  onChange={(e) => handleChange('fieldKey', e.target.value)}
                  placeholder="e.g., gst_number"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400 font-mono"
                />
                <p className="text-xs text-gray-400 mt-1">Unique identifier, lowercase, underscores only</p>
              </div>

              {/* Field Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Field Type</label>
                <select
                  value={formData.fieldType}
                  onChange={(e) => handleChange('fieldType', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                >
                  {FIELD_TYPES.map(t => (
                    <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                  ))}
                </select>
              </div>

              {/* Options (for select) */}
              {formData.fieldType === 'select' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Options (JSON array)</label>
                  <input
                    type="text"
                    value={formData.options}
                    onChange={(e) => handleChange('options', e.target.value)}
                    placeholder='["Option 1", "Option 2", "Option 3"]'
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400 font-mono"
                  />
                </div>
              )}

              {/* Placeholder */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Placeholder</label>
                <input
                  type="text"
                  value={formData.placeholder}
                  onChange={(e) => handleChange('placeholder', e.target.value)}
                  placeholder="Enter placeholder text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              {/* Display Order */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
                <input
                  type="number"
                  value={formData.displayOrder}
                  onChange={(e) => handleChange('displayOrder', parseInt(e.target.value) || 0)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              {/* Min/Max Length */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Min Length</label>
                  <input
                    type="number"
                    value={formData.minLength || ''}
                    onChange={(e) => handleChange('minLength', e.target.value ? parseInt(e.target.value) : null)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Length</label>
                  <input
                    type="number"
                    value={formData.maxLength || ''}
                    onChange={(e) => handleChange('maxLength', e.target.value ? parseInt(e.target.value) : null)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
              </div>

              {/* Validation Pattern */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Validation Pattern (Regex)</label>
                <input
                  type="text"
                  value={formData.validationPattern}
                  onChange={(e) => handleChange('validationPattern', e.target.value)}
                  placeholder="e.g., ^[A-Z0-9]{10}$"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400 font-mono"
                />
              </div>

              {/* Validation Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Validation Error Message</label>
                <input
                  type="text"
                  value={formData.validationMessage}
                  onChange={(e) => handleChange('validationMessage', e.target.value)}
                  placeholder="Custom error message"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>

              {/* Toggles */}
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isRequired}
                    onChange={(e) => handleChange('isRequired', e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
                  />
                  <span className="text-sm text-gray-700">Required</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleChange('isActive', e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                  />
                  <span className="text-sm text-gray-700">Active</span>
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 flex gap-3 justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 disabled:opacity-50"
              >
                {saving ? 'Saving...' : editingField ? 'Update Field' : 'Create Field'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default VendorFormFieldsTab