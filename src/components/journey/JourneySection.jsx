// src/components/journey/JourneySection.jsx
import { useState, useEffect, useCallback } from 'react'
import {
  fetchJourneyConfig,
  updateJourneyConfig,
  fetchAllMilestones,
  createMilestone,
  updateMilestone,
  deleteMilestone,
  toggleMilestoneActive,
  reorderMilestones,
} from '../../api/journeyApi'
import JourneyConfigPanel from './JourneyConfigPanel'
import MilestoneFormModal from './MilestoneFormModal'
import MilestoneCard from './MilestoneCard'
import JourneyTimelinePreview from './JourneyTimelinePreview'
import DeleteConfirmModal from '../modals/DeleteConfirmModal'

const JourneySection = () => {
  const [config, setConfig] = useState(null)
  const [milestones, setMilestones] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState(null)
  const [successMsg, setSuccessMsg] = useState('')

  const [showFormModal, setShowFormModal] = useState(false)
  const [editingMilestone, setEditingMilestone] = useState(null)
  const [deletingMilestone, setDeletingMilestone] = useState(null)

  const [activeTab, setActiveTab] = useState('milestones')

  const showSuccess = (msg) => {
    setSuccessMsg(msg)
    setTimeout(() => setSuccessMsg(''), 4000)
  }

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      const [configRes, milestonesRes] = await Promise.all([
        fetchJourneyConfig(),
        fetchAllMilestones(),
      ])
      setConfig(configRes.data)
      setMilestones(milestonesRes.data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleSaveConfig = async (formData) => {
    try {
      setSaving(true)
      const res = await updateJourneyConfig(formData)
      setConfig(res.data)
      showSuccess('Section configuration saved successfully!')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleSaveMilestone = async (formData) => {
    try {
      setSaving(true)
      if (editingMilestone) {
        await updateMilestone(editingMilestone.id, formData)
        showSuccess('Milestone updated successfully!')
      } else {
        await createMilestone(formData)
        showSuccess('Milestone created successfully!')
      }
      setShowFormModal(false)
      setEditingMilestone(null)
      await loadData()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deletingMilestone) return
    try {
      setDeleting(true)
      await deleteMilestone(deletingMilestone.id)
      setDeletingMilestone(null)
      showSuccess('Milestone deleted successfully!')
      await loadData()
    } catch (err) {
      setError(err.message)
    } finally {
      setDeleting(false)
    }
  }

  const handleToggle = async (id) => {
    try {
      await toggleMilestoneActive(id)
      await loadData()
      showSuccess('Milestone visibility toggled!')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleReorder = async (dragIdx, dropIdx) => {
    if (dragIdx === dropIdx) return
    const reordered = [...milestones]
    const [moved] = reordered.splice(dragIdx, 1)
    reordered.splice(dropIdx, 0, moved)
    setMilestones(reordered)
    try {
      const orderedIds = reordered.map((m) => m.id)
      await reorderMilestones(orderedIds)
      await loadData()
      showSuccess('Milestones reordered!')
    } catch (err) {
      setError(err.message)
      await loadData()
    }
  }

  if (loading) {
    return (
      <div className="p-6 sm:p-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-center py-24">
          <div className="flex flex-col items-center gap-4">
            <div className="size-12 border-[3px] border-redrose-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-500 font-medium">Loading journey data...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto">
      {/* ====== Page Header ====== */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-2xl bg-gradient-to-br from-redrose-500 to-redrose-700 flex items-center justify-center shadow-lg shadow-redrose-600/25">
              <svg className="size-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                Journey & Milestones
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Craft the company timeline — each milestone tells a chapter of growth
              </p>
            </div>
          </div>
          <button
            onClick={() => { setEditingMilestone(null); setShowFormModal(true) }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-redrose-600 text-white rounded-xl font-medium text-sm hover:bg-redrose-700 transition-colors cursor-pointer shadow-lg shadow-redrose-600/20"
          >
            <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Milestone
          </button>
        </div>
      </div>

      {/* ====== Alerts ====== */}
      {error && (
        <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 animate-[slideUp_0.3s_ease]">
          <svg className="size-5 text-red-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-red-700 flex-1">{error}</p>
          <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600 cursor-pointer">
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {successMsg && (
        <div className="mb-6 px-4 py-3 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 animate-[slideUp_0.3s_ease]">
          <svg className="size-5 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-green-700 font-medium">{successMsg}</p>
        </div>
      )}

      {/* ====== Config Panel ====== */}
      <JourneyConfigPanel config={config} onSave={handleSaveConfig} saving={saving} />

      {/* ====== Stats Bar ====== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total', value: milestones.length, color: 'bg-gray-100 text-gray-700' },
          { label: 'Active', value: milestones.filter((m) => m.active).length, color: 'bg-green-50 text-green-700' },
          { label: 'Inactive', value: milestones.filter((m) => !m.active).length, color: 'bg-orange-50 text-orange-700' },
          { label: 'Eras', value: [...new Set(milestones.map((m) => m.era))].length, color: 'bg-redrose-50 text-redrose-700' },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.color} rounded-xl px-4 py-3 text-center`}>
            <p className="text-2xl font-extrabold">{stat.value}</p>
            <p className="text-xs font-medium opacity-70">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* ====== Tabs ====== */}
      <div className="flex items-center gap-1 mb-6 bg-gray-100 p-1 rounded-xl w-fit">
        {[
          { key: 'milestones', icon: 'M4 6h16M4 10h16M4 14h16M4 18h16', label: `Milestones (${milestones.length})` },
          { key: 'preview', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z', label: 'Live Preview' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === tab.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
            </svg>
            {tab.label}
          </button>
        ))}
      </div>

      {/* ====== Content ====== */}
      {activeTab === 'milestones' ? (
        milestones.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-16 text-center">
            <div className="size-20 mx-auto mb-5 rounded-full bg-gray-50 flex items-center justify-center">
              <svg className="size-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No milestones yet</h3>
            <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
              Create your first milestone to begin building the company journey timeline
            </p>
            <button
              onClick={() => { setEditingMilestone(null); setShowFormModal(true) }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-redrose-600 text-white rounded-xl font-medium text-sm hover:bg-redrose-700 transition-colors cursor-pointer shadow-lg shadow-redrose-600/20"
            >
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add First Milestone
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {milestones.map((m, idx) => (
              <MilestoneCard
                key={m.id}
                milestone={m}
                index={idx}
                onEdit={() => { setEditingMilestone(m); setShowFormModal(true) }}
                onDelete={() => setDeletingMilestone(m)}
                onToggle={() => handleToggle(m.id)}
                onDragStart={() => {}}
                onDragOver={() => {}}
                onDrop={() => {}}
              />
            ))}
          </div>
        )
      ) : (
        <JourneyTimelinePreview milestones={milestones} config={config} />
      )}

      {/* ====== Modals ====== */}
      {showFormModal && (
        <MilestoneFormModal
          milestone={editingMilestone}
          onSave={handleSaveMilestone}
          onClose={() => { setShowFormModal(false); setEditingMilestone(null) }}
          saving={saving}
          existingCount={milestones.length}
        />
      )}

      {deletingMilestone && (
        <DeleteConfirmModal
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingMilestone(null)}
          saving={deleting}
          isSection={false}
        />
      )}
    </div>
  )
}

export default JourneySection