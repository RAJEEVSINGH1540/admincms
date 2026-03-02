// src/components/vendor/VendorUsersPanel.jsx (CMS Admin Panel)
import { useState, useEffect, useCallback } from 'react'
import { vendorApi } from '../../api/vendorApi'

const VendorUsersPanel = () => {
  const [users, setUsers] = useState([])
  const [totalPages, setTotalPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(0)
  const [unverifiedCount, setUnverifiedCount] = useState(0)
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
        filter === 'unverified'
          ? await vendorApi.getUnverifiedUsers(currentPage, 10)
          : await vendorApi.getVendorUsers(currentPage, 10)
      setUsers(res?.content || [])
      setTotalPages(res?.totalPages || 0)

      const countRes = await vendorApi.getUnverifiedCount()
      setUnverifiedCount(countRes?.count || 0)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [currentPage, filter])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  // Live refresh every 5s
  useEffect(() => {
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [fetchData])

  const handleDelete = async (id) => {
    if (!confirm('Delete this vendor permanently?')) return
    try {
      await vendorApi.deleteVendorUser(id)
      if (selected?.id === id) setSelected(null)
      fetchData()
      showToast('Vendor deleted')
    } catch {
      showToast('Failed to delete', 'error')
    }
  }

  const handleToggleActive = async (id) => {
    try {
      await vendorApi.toggleUserActive(id)
      fetchData()
      if (selected?.id === id) {
        setSelected((prev) => ({ ...prev, isActive: !prev.isActive }))
      }
      showToast('Status updated')
    } catch {
      showToast('Failed to update', 'error')
    }
  }

  const DETAIL_FIELDS = [
    { key: 'name', label: 'NAME' },
    { key: 'email', label: 'EMAIL' },
    { key: 'organisation', label: 'ORGANISATION' },
    { key: 'designation', label: 'DESIGNATION' },
    { key: 'phoneNumber', label: 'PHONE NUMBER' },
    { key: 'licenseNumber', label: 'LICENSE NUMBER' },
    { key: 'role', label: 'ROLE' },
  ]

  return (
    <div className="space-y-4">
      {/* Toast */}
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
            <h2 className="text-lg font-bold text-black">Registered Vendors</h2>
            {unverifiedCount > 0 && (
              <p className="text-sm mt-0.5">
                <span className="text-redrose-600 font-semibold">{unverifiedCount} unverified</span>
              </p>
            )}
          </div>
          <div className="flex gap-1.5">
            {['all', 'unverified'].map((f) => (
              <button
                key={f}
                onClick={() => { setFilter(f); setCurrentPage(0) }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  filter === f
                    ? 'bg-redrose-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {f === 'all' ? 'All' : 'Unverified'}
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
          ) : users.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center shadow-sm">
              <svg className="w-10 h-10 text-gray-200 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <p className="text-gray-400 text-sm">No vendors found.</p>
            </div>
          ) : (
            <>
              {users.map((user) => (
                <div
                  key={user.id}
                  onClick={() => setSelected(user)}
                  className={`bg-white rounded-xl border p-4 transition-all cursor-pointer hover:shadow-md ${
                    selected?.id === user.id
                      ? 'border-redrose-600 ring-1 ring-redrose-600/20'
                      : 'border-gray-200'
                  } ${!user.isEmailVerified ? 'border-l-4 border-l-amber-500' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`mt-0.5 shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                          user.isActive ? 'bg-redrose-600' : 'bg-gray-400'
                        }`}
                      >
                        {user.name?.charAt(0)?.toUpperCase() || 'V'}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-black truncate">{user.name}</p>
                        <p className="text-xs text-gray-400 truncate">{user.email}</p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          {user.organisation && (
                            <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                              {user.organisation}
                            </span>
                          )}
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                              user.isEmailVerified
                                ? 'bg-green-100 text-green-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {user.isEmailVerified ? '✓ Verified' : '✗ Unverified'}
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                              user.isActive
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-600'
                            }`}
                          >
                            {user.isActive ? 'Active' : 'Disabled'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400 whitespace-nowrap shrink-0 ml-2">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : ''}
                    </span>
                  </div>
                </div>
              ))}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 pt-3">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                    disabled={currentPage === 0}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <span className="text-sm text-gray-500">{currentPage + 1} / {totalPages}</span>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
                    disabled={currentPage >= totalPages - 1}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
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
                <svg className="w-4 h-4 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Vendor Detail
              </h3>

              {/* Avatar */}
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
                <div className="w-12 h-12 rounded-full bg-redrose-600 flex items-center justify-center text-white text-lg font-bold">
                  {selected.name?.charAt(0)?.toUpperCase() || 'V'}
                </div>
                <div>
                  <p className="text-sm font-bold text-black">{selected.name}</p>
                  <p className="text-xs text-gray-400">{selected.email}</p>
                </div>
              </div>

              <div className="space-y-4">
                {DETAIL_FIELDS.map((item) =>
                  selected[item.key] ? (
                    <div key={item.key}>
                      <p className="text-[10px] text-redrose-600 font-semibold tracking-widest mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-sm text-black">{selected[item.key]}</p>
                    </div>
                  ) : null
                )}

                {/* Status */}
                <div>
                  <p className="text-[10px] text-redrose-600 font-semibold tracking-widest mb-1.5">STATUS</p>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        selected.isEmailVerified
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {selected.isEmailVerified ? '✓ Email Verified' : '✗ Not Verified'}
                    </span>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-medium ${
                        selected.isActive
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-600'
                      }`}
                    >
                      {selected.isActive ? 'Active' : 'Disabled'}
                    </span>
                  </div>
                </div>

                {/* Additional Fields */}
                {selected.additionalFields && Object.keys(selected.additionalFields).length > 0 && (
                  <div className="pt-3 border-t border-gray-100">
                    <p className="text-[10px] text-redrose-600 font-semibold tracking-widest mb-2">ADDITIONAL</p>
                    {Object.entries(selected.additionalFields).map(([key, value]) => (
                      <div key={key} className="mb-2">
                        <p className="text-[10px] text-gray-400 font-semibold uppercase">{key.replace(/_/g, ' ')}</p>
                        <p className="text-sm text-gray-700">{value}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Timestamps */}
                <div className="pt-3 border-t border-gray-100 space-y-1">
                  <p className="text-[10px] text-gray-400">
                    Registered: {selected.createdAt ? new Date(selected.createdAt).toLocaleString() : 'N/A'}
                  </p>
                  {selected.lastLoginAt && (
                    <p className="text-[10px] text-gray-400">
                      Last Login: {new Date(selected.lastLoginAt).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 space-y-2">
                <button
                  onClick={() => handleToggleActive(selected.id)}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 text-sm border rounded-xl transition-all cursor-pointer font-medium ${
                    selected.isActive
                      ? 'text-amber-600 border-amber-200 hover:bg-amber-50'
                      : 'text-green-600 border-green-200 hover:bg-green-50'
                  }`}
                >
                  {selected.isActive ? 'Disable Account' : 'Enable Account'}
                </button>
                <button
                  onClick={() => handleDelete(selected.id)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-sm text-red-500 border border-red-200 rounded-xl hover:bg-red-50 transition-all cursor-pointer font-medium"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete Vendor
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center shadow-sm sticky top-20">
              <svg className="w-10 h-10 text-gray-200 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <p className="text-sm text-gray-400">Select a vendor to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default VendorUsersPanel