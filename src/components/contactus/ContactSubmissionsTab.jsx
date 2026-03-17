// src/components/contact/ContactSubmissionsTab.jsx
import { useState } from 'react'
import { SectionHeader } from './contactShared'

export default function ContactSubmissionsTab({
  submissions,
  unreadCount,
  onMarkRead,
  onDeleteSubmission,
}) {
  const [expandedSubmission, setExpandedSubmission] = useState(null)

  const handleExpand = (sub) => {
    const isExpanding = expandedSubmission !== sub.id
    setExpandedSubmission(isExpanding ? sub.id : null)
    if (isExpanding && !sub.isRead) {
      onMarkRead(sub.id)
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <SectionHeader
        icon="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
        title="Form Submissions"
        subtitle={`${submissions.length} total, ${unreadCount} unread`}
      />

      {submissions.length === 0 ? (
        <div className="text-center py-12">
          <svg
            className="w-16 h-16 text-gray-300 mx-auto mb-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <p className="text-gray-400 text-sm">No submissions yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {submissions.map((sub) => (
            <div
              key={sub.id}
              className={`border rounded-xl transition-all ${
                sub.isRead ? 'border-gray-200 bg-white' : 'border-blue-200 bg-blue-50/30'
              }`}
            >
              {/* Header Row */}
              <div
                className="p-4 flex items-center justify-between cursor-pointer"
                onClick={() => handleExpand(sub)}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {!sub.isRead && (
                    <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-gray-900 truncate">{sub.name}</span>
                      {sub.topic && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-redrose-50 text-redrose-600 font-medium">
                          {sub.topic}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {sub.email} • {new Date(sub.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteSubmission(sub.id)
                    }}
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
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      expandedSubmission === sub.id ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedSubmission === sub.id && (
                <div className="px-4 pb-4 border-t border-gray-100 pt-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 font-medium">Name:</span>{' '}
                      <span className="text-gray-900">{sub.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 font-medium">Email:</span>{' '}
                      <span className="text-gray-900">{sub.email}</span>
                    </div>
                    {sub.topic && (
                      <div className="sm:col-span-2">
                        <span className="text-gray-500 font-medium">Topic:</span>{' '}
                        <span className="text-gray-900">{sub.topic}</span>
                      </div>
                    )}
                    <div className="sm:col-span-2">
                      <span className="text-gray-500 font-medium">Message:</span>
                      <p className="text-gray-900 mt-1 whitespace-pre-wrap bg-gray-50 rounded-lg p-3">
                        {sub.message}
                      </p>
                    </div>
                    {sub.additionalFields &&
                      Object.keys(sub.additionalFields).length > 0 && (
                        <div className="sm:col-span-2">
                          <span className="text-gray-500 font-medium">Additional Info:</span>
                          <div className="mt-1 bg-gray-50 rounded-lg p-3 space-y-1">
                            {Object.entries(sub.additionalFields).map(([key, val]) => (
                              <div key={key}>
                                <span className="text-gray-500">{key}:</span>{' '}
                                <span className="text-gray-900">{val}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}