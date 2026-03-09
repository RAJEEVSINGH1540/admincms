// src/components/services/ServicesSection.jsx
import { useState, useEffect, useCallback } from 'react'
import serviceApi from '../../api/serviceApi'
import ServiceList from './ServiceList'
import ServiceForm from './ServiceForm'

const ServicesSection = () => {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState('list') // 'list' | 'create' | 'edit'
  const [editingService, setEditingService] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const fetchServices = useCallback(async () => {
    setLoading(true)
    try {
      const data = await serviceApi.getAll()
      setServices(data || [])
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchServices()
  }, [fetchServices])

  const handleCreate = async (formData) => {
    try {
      await serviceApi.create(formData)
      showToast('Service created successfully')
      setView('list')
      fetchServices()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleUpdate = async (id, formData) => {
    try {
      await serviceApi.update(id, formData)
      showToast('Service updated successfully')
      setView('list')
      setEditingService(null)
      fetchServices()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return
    try {
      await serviceApi.delete(id)
      showToast('Service deleted successfully')
      fetchServices()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const handleEdit = (service) => {
    setEditingService(service)
    setView('edit')
  }

  const handleBack = () => {
    setView('list')
    setEditingService(null)
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-20 right-4 z-50 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium transition-all duration-300 ${
            toast.type === 'error' ? 'bg-red-500' : 'bg-emerald-500'
          }`}
          style={{ animation: 'slideUp 0.3s ease-out' }}
        >
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {view === 'list' && 'Services'}
            {view === 'create' && 'Create Service'}
            {view === 'edit' && 'Edit Service'}
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            {view === 'list' && `${services.length} service${services.length !== 1 ? 's' : ''} total`}
            {view === 'create' && 'Add a new service with image and descriptions'}
            {view === 'edit' && `Editing: ${editingService?.title}`}
          </p>
        </div>

        {view === 'list' ? (
          <button
            onClick={() => setView('create')}
            className="flex items-center gap-2 px-5 py-2.5 bg-redrose-600 text-white rounded-xl font-medium
                       hover:bg-redrose-700 transition-colors shadow-lg shadow-redrose-600/20 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Service
          </button>
        ) : (
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-medium
                       hover:bg-gray-200 transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to List
          </button>
        )}
      </div>

      {/* Content */}
      {view === 'list' && (
        <ServiceList
          services={services}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {view === 'create' && (
        <ServiceForm
          onSubmit={handleCreate}
          onCancel={handleBack}
        />
      )}

      {view === 'edit' && editingService && (
        <ServiceForm
          initialData={editingService}
          onSubmit={(data) => handleUpdate(editingService.serviceId, data)}
          onCancel={handleBack}
          isEditing
        />
      )}
    </div>
  )
}

export default ServicesSection