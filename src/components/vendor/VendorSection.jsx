// src/components/vendor/VendorSection.jsx
import { useState } from 'react'
import VendorUsersTab from './VendorUsersTab'
import VendorFormFieldsTab from './VendorFormFieldsTab'
import VendorNotificationsTab from './VendorNotificationsTab'
import VendorStatsCards from './VendorStatsCards'

const TABS = [
  { id: 'users', label: 'Vendor Users' },
  { id: 'fields', label: 'Form Fields' },
  { id: 'notifications', label: 'Notifications' },
]

const VendorSection = () => {
  const [activeTab, setActiveTab] = useState('users')

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Vendor Management</h1>
        <p className="text-gray-500 text-sm mt-1">Manage vendor registrations, form fields, and notifications</p>
      </div>

      {/* Stats */}
      <VendorStatsCards />

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg mb-6 mt-6 w-fit">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === tab.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'users' && <VendorUsersTab />}
      {activeTab === 'fields' && <VendorFormFieldsTab />}
      {activeTab === 'notifications' && <VendorNotificationsTab />}
    </div>
  )
}

export default VendorSection