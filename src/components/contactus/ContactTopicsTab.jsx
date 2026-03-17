// src/components/contact/ContactTopicsTab.jsx
import { useState } from 'react'
import { SectionHeader } from './contactShared'
import EditTopicForm from './EditTopicForm'

export default function ContactTopicsTab({
  topicOptions,
  saving,
  onAddTopic,
  onUpdateTopic,
  onDeleteTopic,
}) {
  const [showAddTopic, setShowAddTopic] = useState(false)
  const [editingTopic, setEditingTopic] = useState(null)
  const [newTopic, setNewTopic] = useState({ label: '', value: '' })

  const handleAdd = async () => {
    const success = await onAddTopic(newTopic)
    if (success) {
      setNewTopic({ label: '', value: '' })
      setShowAddTopic(false)
    }
  }

  const handleUpdate = async (id, data) => {
    const success = await onUpdateTopic(id, data)
    if (success) setEditingTopic(null)
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <SectionHeader
          icon="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
          title="Topic Dropdown Options"
          subtitle="Options that appear in the 'Choose Topic' dropdown"
        />
        <button
          onClick={() => setShowAddTopic(true)}
          className="px-4 py-2 bg-redrose-600 hover:bg-redrose-700 text-white text-sm font-medium rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Topic
        </button>
      </div>

      <div className="space-y-3">
        {topicOptions.map((topic) => (
          <div
            key={topic.id}
            className={`border rounded-xl p-4 transition-all ${
              topic.active ? 'border-gray-200 bg-white' : 'border-gray-100 bg-gray-50 opacity-60'
            }`}
          >
            {editingTopic === topic.id ? (
              <EditTopicForm
                topic={topic}
                onSave={(data) => handleUpdate(topic.id, data)}
                onCancel={() => setEditingTopic(null)}
              />
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium text-gray-900">{topic.label}</span>
                  {topic.label !== topic.value && (
                    <span className="text-xs text-gray-400 ml-2">value: {topic.value}</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {/* Toggle Active */}
                  <button
                    onClick={() => onUpdateTopic(topic.id, { active: !topic.active })}
                    className={`w-9 h-5 rounded-full transition-all cursor-pointer ${
                      topic.active ? 'bg-emerald-500' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${
                        topic.active ? 'translate-x-4.5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                  {/* Edit */}
                  <button
                    onClick={() => setEditingTopic(topic.id)}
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
                  {/* Delete */}
                  <button
                    onClick={() => onDeleteTopic(topic.id)}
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
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Topic Form */}
      {showAddTopic && (
        <div className="mt-4 border-2 border-dashed border-redrose-200 rounded-xl p-5 bg-redrose-50/30">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Add New Topic</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Label *</label>
              <input
                type="text"
                value={newTopic.label}
                onChange={(e) => setNewTopic({ ...newTopic, label: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
                placeholder="e.g. Sales Inquiry"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">
                Value (optional)
              </label>
              <input
                type="text"
                value={newTopic.value}
                onChange={(e) => setNewTopic({ ...newTopic, value: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-redrose-500"
                placeholder="Same as label if empty"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={handleAdd}
              disabled={saving}
              className="px-5 py-2 bg-redrose-600 hover:bg-redrose-700 disabled:bg-gray-400 text-white text-sm font-medium rounded-lg transition-all cursor-pointer"
            >
              {saving ? 'Adding...' : 'Add Topic'}
            </button>
            <button
              onClick={() => {
                setShowAddTopic(false)
                setNewTopic({ label: '', value: '' })
              }}
              className="px-5 py-2 text-gray-600 hover:text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-100 transition-all cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}