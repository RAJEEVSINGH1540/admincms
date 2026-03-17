// src/components/mediaDetail/MediaDetailSection.jsx
import { useState } from 'react'
import { useMediaDetail } from '../../hooks/useMediaDetail'
import Loader from '../ui/Loader'
import ErrorState from '../ui/ErrorState'
import MediaDetailList from './MediaDetailList'
import MediaDetailEditor from './MediaDetailEditor'

const MediaDetailSection = () => {
  const {
    records,
    loading,
    saving,
    error,
    fetchAll,
    getById,
    createRecord,
    updateRecord,
    deleteRecord,
  } = useMediaDetail()

  // null = list view, 'new' = create, number = edit that ID
  const [editingId, setEditingId] = useState(null)
  const [editingData, setEditingData] = useState(null)
  const [saveMessage, setSaveMessage] = useState(null)

  const showMessage = (type, text) => {
    setSaveMessage({ type, text })
    setTimeout(() => setSaveMessage(null), 3000)
  }

  const handleNew = () => {
    setEditingData({
      bannerImageUrl: '',
      cardImageUrl: '',
      cardDate: '',
      cardDescription: '',
      articleTitle: '',
      articleParagraphs: [''],
      contentImageUrl: '',
      imageBelowParagraphs: [''],
      articleDate: '',
      isActive: true,
      displayOrder: 0,
    })
    setEditingId('new')
  }

  const handleEdit = async (id) => {
    const data = await getById(id)
    if (data) {
      setEditingData(data)
      setEditingId(id)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this media detail record? This cannot be undone.')) {
      try {
        await deleteRecord(id)
        showMessage('success', 'Record deleted successfully!')
      } catch {
        showMessage('error', 'Failed to delete record.')
      }
    }
  }

  const handleSave = async (data, bannerImage, cardImage, contentImage) => {
    try {
      if (editingId === 'new') {
        await createRecord(data, bannerImage, cardImage, contentImage)
        showMessage('success', 'New media detail created successfully!')
      } else {
        await updateRecord(editingId, data, bannerImage, cardImage, contentImage)
        showMessage('success', 'Media detail updated successfully!')
      }
      setEditingId(null)
      setEditingData(null)
    } catch {
      showMessage('error', 'Failed to save. Please try again.')
    }
  }

  const handleBack = () => {
    setEditingId(null)
    setEditingData(null)
  }

  if (loading) return <Loader message="Loading media details..." />
  if (error && records.length === 0) return <ErrorState message={error} onRetry={fetchAll} />

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Save Message */}
      {saveMessage && (
        <div
          className={`p-4 rounded-xl text-sm font-medium animate-[slideUp_0.3s_ease-out] ${
            saveMessage.type === 'success'
              ? 'bg-green-50 text-green-700 border border-green-200'
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}
        >
          {saveMessage.text}
        </div>
      )}

      {editingId !== null && editingData ? (
        <MediaDetailEditor
          data={editingData}
          setData={setEditingData}
          isNew={editingId === 'new'}
          saving={saving}
          onSave={handleSave}
          onBack={handleBack}
        />
      ) : (
        <MediaDetailList
          records={records}
          onNew={handleNew}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}

export default MediaDetailSection