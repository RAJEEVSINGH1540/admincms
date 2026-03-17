import { useState, useEffect } from 'react'
import { getAllVendors, verifyOrRejectVendor, toggleVendorActive, deleteVendor } from '../../api/vendorApi'

const STATUS_FILTERS = ['ALL', 'PENDING', 'VERIFIED', 'REJECTED']

const statusBadge = (status) => {
  const map = {
    PENDING: 'bg-amber-100 text-amber-700',
    VERIFIED: 'bg-green-100 text-green-700',
    REJECTED: 'bg-red-100 text-red-700',
  }
  return map[status] || 'bg-gray-100 text-gray-700'
}

const VendorUsersTab = () => {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('ALL')
  const [selectedVendor, setSelectedVendor] = useState(null)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectionReason, setRejectionReason] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    fetchVendors()
  }, [])

  const fetchVendors = async () => {
    try {
      setLoading(true)
      const res = await getAllVendors()
      setVendors(res.data || [])
    } catch (err) {
      console.error('Failed to fetch vendors:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredVendors = filter === 'ALL'
    ? vendors
    : vendors.filter(v => v.verificationStatus === filter)

  const handleVerify = async (id) => {
    try {
      setActionLoading(true)
      await verifyOrRejectVendor(id, { action: 'verify' })
      await fetchVendors()
      setShowDetailModal(false)
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading(false)
    }
  }

  const handleReject = async (id) => {
    if (!rejectionReason.trim()) {
      alert('Please provide a rejection reason')
      return
    }
    try {
      setActionLoading(true)
      await verifyOrRejectVendor(id, { action: 'reject', rejectionReason })
      await fetchVendors()
      setShowRejectModal(false)
      setShowDetailModal(false)
      setRejectionReason('')
    } catch (err) {
      alert(err.message)
    } finally {
      setActionLoading(false)
    }
  }

  const handleToggleActive = async (id) => {
    try {
      await toggleVendorActive(id)
      await fetchVendors()
    } catch (err) {
      alert(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this vendor?')) return
    try {
      await deleteVendor(id)
      await fetchVendors()
      setShowDetailModal(false)
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-8">
        <div className="flex items-center justify-center gap-3">
          <div className="w-5 h-5 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
          <span className="text-gray-500">Loading vendors...</span>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {/* Filter Bar */}
        <div className="p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
                  filter === f
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f} ({f === 'ALL' ? vendors.length : vendors.filter(v => v.verificationStatus === f).length})
              </button>
            ))}
          </div>
          <button
            onClick={fetchVendors}
            className="text-xs text-gray-500 hover:text-gray-700 underline"
          >
            Refresh
          </button>
        </div>

        {/* Table */}
        {filteredVendors.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <p className="text-lg">No vendors found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Vendor</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Organisation</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email Verified</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Active</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Registered</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredVendors.map((vendor) => (
                  <tr key={vendor.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-gray-900">{vendor.name}</p>
                        <p className="text-xs text-gray-500">{vendor.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{vendor.organisation || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium ${vendor.isEmailVerified ? 'text-green-600' : 'text-gray-400'}`}>
                        {vendor.isEmailVerified ? '✓ Yes' : '✗ No'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${statusBadge(vendor.verificationStatus)}`}>
                        {vendor.verificationStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleToggleActive(vendor.id)}
                        className={`w-10 h-5 rounded-full transition-colors relative ${vendor.isActive ? 'bg-green-500' : 'bg-gray-300'}`}
                      >
                        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${vendor.isActive ? 'left-5' : 'left-0.5'}`} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      {vendor.createdAt ? new Date(vendor.createdAt).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => { setSelectedVendor(vendor); setShowDetailModal(true); }}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                        >
                          View
                        </button>
                        {vendor.verificationStatus === 'PENDING' && (
                          <>
                            <button
                              onClick={() => handleVerify(vendor.id)}
                              className="text-xs text-green-600 hover:text-green-800 font-medium"
                            >
                              Verify
                            </button>
                            <button
                              onClick={() => { setSelectedVendor(vendor); setShowRejectModal(true); }}
                              className="text-xs text-red-600 hover:text-red-800 font-medium"
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedVendor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setShowDetailModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">Vendor Details</h2>
              <button onClick={() => setShowDetailModal(false)} className="text-gray-400 hover:text-gray-600 text-xl">&times;</button>
            </div>
            <div className="p-6 space-y-4">
              <DetailRow label="Name" value={selectedVendor.name} />
              <DetailRow label="Email" value={selectedVendor.email} />
              <DetailRow label="Organisation" value={selectedVendor.organisation} />
              <DetailRow label="Designation" value={selectedVendor.designation} />
              <DetailRow label="Phone" value={selectedVendor.phoneNumber} />
              <DetailRow label="Licence Number" value={selectedVendor.licenseNumber} />
              <DetailRow label="Email Verified" value={selectedVendor.isEmailVerified ? 'Yes' : 'No'} />
              <DetailRow label="Verification Status" value={selectedVendor.verificationStatus} />
              {selectedVendor.rejectionReason && (
                <DetailRow label="Rejection Reason" value={selectedVendor.rejectionReason} />
              )}
              <DetailRow label="Active" value={selectedVendor.isActive ? 'Yes' : 'No'} />
              <DetailRow label="Registered" value={selectedVendor.createdAt ? new Date(selectedVendor.createdAt).toLocaleString() : '—'} />
              
              {/* Additional Fields */}
              {selectedVendor.additionalFields && Object.keys(selectedVendor.additionalFields).length > 0 && (
                <div className="pt-3 border-t border-gray-100">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Additional Fields</p>
                  {Object.entries(selectedVendor.additionalFields).map(([key, value]) => (
                    <DetailRow key={key} label={key.replace(/_/g, ' ')} value={value} />
                  ))}
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-100 flex flex-wrap gap-3">
              {selectedVendor.verificationStatus === 'PENDING' && (
                <>
                  <button
                    onClick={() => handleVerify(selectedVendor.id)}
                    disabled={actionLoading}
                    className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    {actionLoading ? 'Processing...' : 'Approve Vendor'}
                  </button>
                  <button
                    onClick={() => setShowRejectModal(true)}
                    className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700"
                  >
                    Reject Vendor
                  </button>
                </>
              )}
              <button
                onClick={() => handleDelete(selectedVendor.id)}
                className="px-4 py-2 border border-red-300 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 ml-auto"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && selectedVendor && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => { setShowRejectModal(false); setRejectionReason(''); }}>
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Reject Vendor</h2>
              <p className="text-sm text-gray-500 mt-1">Rejecting: {selectedVendor.name} ({selectedVendor.email})</p>
            </div>
            <div className="p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Rejection Reason *</label>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={4}
                placeholder="Provide a reason for rejection..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
              />
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3 justify-end">
              <button
                onClick={() => { setShowRejectModal(false); setRejectionReason(''); }}
                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={() => handleReject(selectedVendor.id)}
                disabled={actionLoading}
                className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {actionLoading ? 'Rejecting...' : 'Confirm Reject'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between items-start gap-4">
    <span className="text-sm text-gray-500 capitalize min-w-[120px]">{label}</span>
    <span className="text-sm text-gray-900 font-medium text-right">{value || '—'}</span>
  </div>
)

export default VendorUsersTab