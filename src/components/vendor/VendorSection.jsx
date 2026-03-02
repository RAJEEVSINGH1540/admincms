// src/components/vendor/VendorSection.jsx (CMS Admin Panel)
import { useState, useEffect, useCallback } from 'react'
import { vendorApi } from '../../api/vendorApi'
import VendorFormCard from './cards/VendorFormCard'
import VendorFormModal from './modals/VendorFormModal'
import VendorUsersPanel from './VendorUsersPanel'

const VendorSection = () => {
  const [formData, setFormData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeModal, setActiveModal] = useState(null)
  const [activeTab, setActiveTab] = useState('config')
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const data = await vendorApi.getAllForms()
      if (Array.isArray(data) && data.length > 0) {
        setFormData(data[0])
      } else {
        setFormData(null)
      }
    } catch (err) {
      console.error('Fetch error:', err)
      setFormData(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const handleCreate = async () => {
    try {
      setSaving(true)
      const res = await vendorApi.createForm({
        formHeading: 'Vendor / Supplier Registration',
        formDescription: 'Please fill in all required details to register.',
        fields: [
          { fieldName: 'name', fieldLabel: 'Name', fieldType: 'text', placeholder: 'Enter your name', isRequired: true, sortOrder: 0, isActive: true },
          { fieldName: 'organisation', fieldLabel: 'Organisation', fieldType: 'text', placeholder: 'Enter organisation', isRequired: true, sortOrder: 1, isActive: true },
          { fieldName: 'designation', fieldLabel: 'Designation', fieldType: 'text', placeholder: 'Enter designation', isRequired: false, sortOrder: 2, isActive: true },
          { fieldName: 'email', fieldLabel: 'Email', fieldType: 'email', placeholder: 'Enter email', isRequired: true, sortOrder: 3, isActive: true },
          { fieldName: 'phone_number', fieldLabel: 'Phone Number', fieldType: 'tel', placeholder: 'Enter phone number', isRequired: true, sortOrder: 4, isActive: true },
          { fieldName: 'license_number', fieldLabel: 'License Number', fieldType: 'text', placeholder: 'Enter license number', isRequired: false, sortOrder: 5, isActive: true },
        ],
        isActive: true,
      })
      setFormData(res)
      showToast('Vendor form created!')
    } catch (err) {
      showToast(err.message || 'Failed to create', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleUpdate = async (updatedFields) => {
    if (!formData?.id) return
    try {
      setSaving(true)
      const payload = {
        formHeading: formData.formHeading || '',
        formDescription: formData.formDescription || '',
        fields: formData.fields || [],
        isActive: formData.isActive !== undefined ? formData.isActive : true,
        ...updatedFields,
      }
      const res = await vendorApi.updateForm(formData.id, payload)
      setFormData(res)
      setActiveModal(null)
      showToast('Updated successfully!')
    } catch (err) {
      showToast(err.message || 'Failed to update', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteForm = async () => {
    if (!formData?.id) return
    if (!confirm('Delete this vendor form?')) return
    try {
      setSaving(true)
      await vendorApi.deleteForm(formData.id)
      setFormData(null)
      showToast('Form deleted')
    } catch (err) {
      showToast(err.message || 'Failed', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-gray-200 border-t-redrose-600 mx-auto mb-3" />
          <p className="text-sm text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      {toast && (
        <div className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-[slideUp_0.3s_ease] ${
          toast.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
        }`}>
          <div className="flex items-center gap-2">
            {toast.type === 'error' ? (
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
            {toast.message}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-black">Vendor / Supplier</h1>
            <p className="text-sm text-gray-500 mt-1">Manage form config and registered vendors</p>
          </div>
          {formData && (
            <div className="flex items-center gap-3">
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                formData.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
              }`}>
                {formData.isActive ? 'Active' : 'Inactive'}
              </span>
              <button onClick={handleDeleteForm} disabled={saving}
                className="text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all disabled:opacity-40 cursor-pointer">
                Delete Form
              </button>
            </div>
          )}
        </div>

        {formData && (
          <div className="flex gap-1 mt-5 border-b border-gray-200">
            {[
              { key: 'config', label: 'Form Config' },
              { key: 'vendors', label: 'Registered Vendors' },
            ].map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-2.5 text-sm font-medium transition-all cursor-pointer border-b-2 -mb-px ${
                  activeTab === tab.key
                    ? 'border-redrose-600 text-redrose-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      {!formData ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-redrose-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-black mb-2">No Vendor Form Configured</h2>
          <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">Create a vendor registration form with default fields.</p>
          <button onClick={handleCreate} disabled={saving}
            className="bg-redrose-600 hover:bg-redrose-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm">
            {saving ? 'Creating...' : 'Create Vendor Form'}
          </button>
        </div>
      ) : activeTab === 'config' ? (
        <div className="space-y-6 mt-6">
          <VendorFormCard
            data={{
              formHeading: formData.formHeading,
              formDescription: formData.formDescription,
              fields: formData.fields || [],
            }}
            onEdit={() => setActiveModal('vendorForm')}
            disabled={saving}
          />
        </div>
      ) : (
        <div className="mt-6">
          <VendorUsersPanel />
        </div>
      )}

      {/* Modal */}
      {activeModal === 'vendorForm' && (
        <VendorFormModal
          data={{
            formHeading: formData?.formHeading || '',
            formDescription: formData?.formDescription || '',
            fields: formData?.fields || [],
          }}
          onSave={(d) => handleUpdate({
            formHeading: d.formHeading,
            formDescription: d.formDescription,
            fields: d.fields,
          })}
          onClose={() => setActiveModal(null)}
          saving={saving}
        />
      )}
    </div>
  )
}

export default VendorSection