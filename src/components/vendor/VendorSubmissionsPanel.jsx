// src/components/vendor/VendorSubmissionsPanel.jsx
import { useState, useEffect, useCallback } from 'react'
import { vendorApi } from '../../api/vendorApi'

const VendorSubmissionsPanel = () => {
  const [submissions, setSubmissions] = useState([])
  const [totalPages, setTotalPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(0)
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      const res =
        filter === 'unread'
          ? await vendorApi.getUnreadSubmissions(currentPage, 10)
          : await vendorApi.getSubmissions(currentPage, 10)
      setSubmissions(res?.content || [])
      setTotalPages(res?.totalPages || 0)
      const countRes = await vendorApi.getUnreadCount()
      setUnreadCount(countRes?.count || 0)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [currentPage, filter])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleMarkRead = async (id) => {
    try {
      await vendorApi.markAsRead(id)
      fetchData()
    } catch {
      showToast('Failed', 'error')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this submission?')) return
    try {
      await vendorApi.deleteSubmission(id)
      if (selected?.id === id) setSelected(null)
      fetchData()
      showToast('Deleted')
    } catch {
      showToast('Failed to delete', 'error')
    }
  }

  const handleSelect = (sub) => {
    setSelected(sub)
    if (!sub.isRead) handleMarkRead(sub.id)
  }

  const CORE_FIELDS = [
    { key: 'name', label: 'NAME' },
    { key: 'organisation', label: 'ORGANISATION' },
    { key: 'designation', label: 'DESIGNATION' },
    { key: 'email', label: 'EMAIL' },
    { key: 'phoneNumber', label: 'PHONE NUMBER' },
    { key: 'licenseNumber', label: 'LICENSE NUMBER' },
  ]

  return (
    <div className="space-y-4">
      {toast && (
        <div
          className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-[slideUp_0.3s_ease] ${
            toast.type === 'error'
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-green-50 text-green-700 border border-green-200'
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-black">Vendor Submissions</h2>
            {unreadCount > 0 && (
              <p className="text-sm mt-0.5">
                <span className="text-redrose-600 font-semibold">
                  {unreadCount} unread
                </span>
              </p>
            )}
          </div>
          <div className="flex gap-1.5">
            {['all', 'unread'].map((f) => (
              <button
                key={f}
                onClick={() => {
                  setFilter(f)
                  setCurrentPage(0)
                }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  filter === f
                    ? 'bg-redrose-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {f === 'all' ? 'All' : 'Unread'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* List */}
        <div className="lg:col-span-2 space-y-2">
          {loading ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center shadow-sm">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-200 border-t-redrose-600 mx-auto" />
            </div>
          ) : submissions.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center shadow-sm">
              <svg
                className="w-10 h-10 text-gray-200 mx-auto mb-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p className="text-gray-400 text-sm">No submissions found.</p>
            </div>
          ) : (
            <>
              {submissions.map((sub) => (
                <div
                  key={sub.id}
                  onClick={() => handleSelect(sub)}
                  className={`bg-white rounded-xl border p-4 transition-all cursor-pointer hover:shadow-md ${
                    selected?.id === sub.id
                      ? 'border-redrose-600 ring-1 ring-redrose-600/20'
                      : 'border-gray-200'
                  } ${!sub.isRead ? 'border-l-4 border-l-redrose-600' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`mt-0.5 shrink-0 ${
                          !sub.isRead ? 'text-redrose-600' : 'text-gray-300'
                        }`}
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-sm truncate ${
                            !sub.isRead
                              ? 'font-bold text-black'
                              : 'font-medium text-gray-700'
                          }`}
                        >
                          {sub.name}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {sub.organisation} · {sub.email}
                        </p>
                        <p className="text-[10px] text-redrose-600 font-semibold mt-0.5">
                          {sub.designation}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      <span className="text-[10px] text-gray-400 whitespace-nowrap">
                        {sub.submittedAt
                          ? new Date(sub.submittedAt).toLocaleDateString()
                          : ''}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDelete(sub.id)
                        }}
                        className="p-1 text-gray-300 hover:text-red-500 rounded cursor-pointer transition-all"
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 pt-3">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                    disabled={currentPage === 0}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 cursor-pointer transition-all"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <span className="text-sm text-gray-500">
                    {currentPage + 1} / {totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages - 1, p + 1))
                    }
                    disabled={currentPage >= totalPages - 1}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 cursor-pointer transition-all"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1">
          {selected ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm sticky top-20">
              <h3 className="text-sm font-bold text-black mb-4 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-redrose-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                Submission Detail
              </h3>
              <div className="space-y-4">
                {CORE_FIELDS.map((item) =>
                  selected[item.key] ? (
                    <div key={item.key}>
                      <p className="text-[10px] text-redrose-600 font-semibold tracking-widest mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-sm text-black">{selected[item.key]}</p>
                    </div>
                  ) : null
                )}

                {/* Additional Fields */}
                {selected.additionalFields &&
                  Object.keys(selected.additionalFields).length > 0 && (
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-[10px] text-redrose-600 font-semibold tracking-widest mb-2">
                        ADDITIONAL FIELDS
                      </p>
                      {Object.entries(selected.additionalFields).map(
                        ([key, value]) => (
                          <div key={key} className="mb-2">
                            <p className="text-[10px] text-gray-400 font-semibold uppercase">
                              {key.replace(/_/g, ' ')}
                            </p>
                            <p className="text-sm text-gray-700">{value}</p>
                          </div>
                        )
                      )}
                    </div>
                  )}

                <div className="pt-3 border-t border-gray-100">
                  <p className="text-[10px] text-gray-400">
                    Submitted:{' '}
                    {selected.submittedAt
                      ? new Date(selected.submittedAt).toLocaleString()
                      : 'N/A'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDelete(selected.id)}
                className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 text-sm text-red-500 border border-red-200 rounded-xl hover:bg-red-50 transition-all cursor-pointer font-medium"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Delete
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center shadow-sm sticky top-20">
              <svg
                className="w-10 h-10 text-gray-200 mx-auto mb-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <p className="text-sm text-gray-400">
                Select a submission to view details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default VendorSubmissionsPanel