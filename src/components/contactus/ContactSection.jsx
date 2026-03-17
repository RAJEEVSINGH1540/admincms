// src/components/contact/ContactSection.jsx
import { useState, useEffect, useCallback } from 'react'
import contactApi from '../../api/contactApis'
import { StatusBadge, TabButton } from './contactShared'
import ContactContentTab from './ContactContentTab'
import ContactFieldsTab from './ContactFieldsTab'
import ContactTopicsTab from './ContactTopicsTab'
import ContactSubmissionsTab from './ContactSubmissionsTab'

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState('content')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  // Page data
  const [pageData, setPageData] = useState(null)

  // Content form state
  const [corporateOfficeTitle, setCorporateOfficeTitle] = useState('')
  const [corporateOfficeAddress, setCorporateOfficeAddress] = useState('')
  const [manufacturingFacilityTitle, setManufacturingFacilityTitle] = useState('')
  const [manufacturingFacilityAddress, setManufacturingFacilityAddress] = useState('')
  const [formHeading, setFormHeading] = useState('')
  const [officeImage, setOfficeImage] = useState(null)
  const [formBgImage, setFormBgImage] = useState(null)
  const [mapImage, setMapImage] = useState(null)

  // Form fields & topics
  const [formFields, setFormFields] = useState([])
  const [topicOptions, setTopicOptions] = useState([])

  // Submissions
  const [submissions, setSubmissions] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)

  // ─── Flash helper ───
  const flash = () => {
    setSuccess(true)
    setTimeout(() => setSuccess(false), 2500)
  }

  // ─── Fetch page data ───
  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const res = await contactApi.getContactPage()
      const data = res.data
      setPageData(data)
      setCorporateOfficeTitle(data.corporateOfficeTitle || '')
      setCorporateOfficeAddress(data.corporateOfficeAddress || '')
      setManufacturingFacilityTitle(data.manufacturingFacilityTitle || '')
      setManufacturingFacilityAddress(data.manufacturingFacilityAddress || '')
      setFormHeading(data.formHeading || '')
      setFormFields(data.formFields || [])
      setTopicOptions(data.topicOptions || [])
    } catch (err) {
      setError('Failed to load contact page data')
    } finally {
      setLoading(false)
    }
  }, [])

  const fetchSubmissions = useCallback(async () => {
    try {
      const res = await contactApi.getSubmissions()
      setSubmissions(res.data || [])
      const countRes = await contactApi.getUnreadCount()
      setUnreadCount(countRes.data || 0)
    } catch (err) {
      console.error('Failed to load submissions', err)
    }
  }, [])

  useEffect(() => {
    fetchData()
    fetchSubmissions()
  }, [fetchData, fetchSubmissions])

  // ═══════════════════ PAGE CONTENT SAVE ═══════════════════
  const handleSavePage = async () => {
    try {
      setSaving(true)
      setError('')
      const fd = new FormData()
      fd.append('corporateOfficeTitle', corporateOfficeTitle)
      fd.append('corporateOfficeAddress', corporateOfficeAddress)
      fd.append('manufacturingFacilityTitle', manufacturingFacilityTitle)
      fd.append('manufacturingFacilityAddress', manufacturingFacilityAddress)
      fd.append('formHeading', formHeading)
      if (officeImage) fd.append('officeImage', officeImage)
      if (formBgImage) fd.append('formBackgroundImage', formBgImage)
      if (mapImage) fd.append('mapImage', mapImage)

      const res = await contactApi.updateContactPage(fd)
      setPageData(res.data)
      setOfficeImage(null)
      setFormBgImage(null)
      setMapImage(null)
      flash()
    } catch (err) {
      setError(err.message || 'Failed to save')
    } finally {
      setSaving(false)
    }
  }

  // ═══════════════════ FIELD HANDLERS ═══════════════════
  const handleAddField = async (newField) => {
    if (!newField.label || !newField.fieldName) {
      setError('Label and Field Name are required')
      return false
    }
    try {
      setSaving(true)
      setError('')
      const res = await contactApi.addFormField({
        ...newField,
        sortOrder: formFields.length,
        active: true,
      })
      setFormFields((prev) => [...prev, res.data])
      flash()
      return true
    } catch (err) {
      setError(err.message || 'Failed to add field')
      return false
    } finally {
      setSaving(false)
    }
  }

  const handleUpdateField = async (id, data) => {
    try {
      setSaving(true)
      setError('')
      const res = await contactApi.updateFormField(id, data)
      setFormFields((prev) => prev.map((f) => (f.id === id ? res.data : f)))
      flash()
      return true
    } catch (err) {
      setError(err.message || 'Failed to update field')
      return false
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteField = async (id) => {
    if (!confirm('Delete this field?')) return
    try {
      setSaving(true)
      setError('')
      await contactApi.deleteFormField(id)
      setFormFields((prev) => prev.filter((f) => f.id !== id))
      flash()
    } catch (err) {
      setError(err.message || 'Failed to delete field')
    } finally {
      setSaving(false)
    }
  }

  const handleToggleFieldActive = async (field) => {
    await handleUpdateField(field.id, { active: !field.active })
  }

  // ═══════════════════ TOPIC HANDLERS ═══════════════════
  const handleAddTopic = async (newTopic) => {
    if (!newTopic.label) {
      setError('Topic label is required')
      return false
    }
    try {
      setSaving(true)
      setError('')
      const res = await contactApi.addTopicOption({
        label: newTopic.label,
        value: newTopic.value || newTopic.label,
        sortOrder: topicOptions.length,
        active: true,
      })
      setTopicOptions((prev) => [...prev, res.data])
      flash()
      return true
    } catch (err) {
      setError(err.message || 'Failed to add topic')
      return false
    } finally {
      setSaving(false)
    }
  }

  const handleUpdateTopic = async (id, data) => {
    try {
      setSaving(true)
      setError('')
      const res = await contactApi.updateTopicOption(id, data)
      setTopicOptions((prev) => prev.map((t) => (t.id === id ? res.data : t)))
      flash()
      return true
    } catch (err) {
      setError(err.message || 'Failed to update topic')
      return false
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteTopic = async (id) => {
    if (!confirm('Delete this topic option?')) return
    try {
      setSaving(true)
      setError('')
      await contactApi.deleteTopicOption(id)
      setTopicOptions((prev) => prev.filter((t) => t.id !== id))
      flash()
    } catch (err) {
      setError(err.message || 'Failed to delete topic')
    } finally {
      setSaving(false)
    }
  }

  // ═══════════════════ SUBMISSION HANDLERS ═══════════════════
  const handleMarkRead = async (id) => {
    try {
      const res = await contactApi.markAsRead(id)
      setSubmissions((prev) => prev.map((s) => (s.id === id ? res.data : s)))
      setUnreadCount((prev) => Math.max(0, prev - 1))
    } catch (err) {
      console.error(err)
    }
  }

  const handleDeleteSubmission = async (id) => {
    if (!confirm('Delete this submission?')) return
    try {
      await contactApi.deleteSubmission(id)
      setSubmissions((prev) => prev.filter((s) => s.id !== id))
    } catch (err) {
      console.error(err)
    }
  }

  // ─── Loading skeleton ───
  if (loading) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded-lg w-64" />
          <div className="h-64 bg-gray-200 rounded-2xl" />
          <div className="h-64 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contact Page</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage contact page content, form fields, topics & submissions
          </p>
        </div>
        <StatusBadge saving={saving} success={success} error={error} />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1 bg-gray-100 rounded-xl">
        <TabButton active={activeTab === 'content'} onClick={() => setActiveTab('content')}>
          📄 Page Content
        </TabButton>
        <TabButton active={activeTab === 'fields'} onClick={() => setActiveTab('fields')}>
          📝 Form Fields
        </TabButton>
        <TabButton active={activeTab === 'topics'} onClick={() => setActiveTab('topics')}>
          🏷️ Topic Options
        </TabButton>
        <TabButton
          active={activeTab === 'submissions'}
          onClick={() => {
            setActiveTab('submissions')
            fetchSubmissions()
          }}
          badge={unreadCount}
        >
          📬 Submissions
        </TabButton>
      </div>

      {/* Tab Content */}
      {activeTab === 'content' && (
        <ContactContentTab
          pageData={pageData}
          corporateOfficeTitle={corporateOfficeTitle}
          setCorporateOfficeTitle={setCorporateOfficeTitle}
          corporateOfficeAddress={corporateOfficeAddress}
          setCorporateOfficeAddress={setCorporateOfficeAddress}
          manufacturingFacilityTitle={manufacturingFacilityTitle}
          setManufacturingFacilityTitle={setManufacturingFacilityTitle}
          manufacturingFacilityAddress={manufacturingFacilityAddress}
          setManufacturingFacilityAddress={setManufacturingFacilityAddress}
          formHeading={formHeading}
          setFormHeading={setFormHeading}
          setOfficeImage={setOfficeImage}
          setFormBgImage={setFormBgImage}
          setMapImage={setMapImage}
          saving={saving}
          onSave={handleSavePage}
        />
      )}

      {activeTab === 'fields' && (
        <ContactFieldsTab
          formFields={formFields}
          saving={saving}
          onAddField={handleAddField}
          onUpdateField={handleUpdateField}
          onDeleteField={handleDeleteField}
          onToggleFieldActive={handleToggleFieldActive}
        />
      )}

      {activeTab === 'topics' && (
        <ContactTopicsTab
          topicOptions={topicOptions}
          saving={saving}
          onAddTopic={handleAddTopic}
          onUpdateTopic={handleUpdateTopic}
          onDeleteTopic={handleDeleteTopic}
        />
      )}

      {activeTab === 'submissions' && (
        <ContactSubmissionsTab
          submissions={submissions}
          unreadCount={unreadCount}
          onMarkRead={handleMarkRead}
          onDeleteSubmission={handleDeleteSubmission}
        />
      )}
    </div>
  )
}