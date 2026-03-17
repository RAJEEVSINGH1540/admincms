// src/components/mediaDetail/MediaDetailEditor.jsx
import { useState } from 'react'
import MediaDetailBannerEditor from './MediaDetailBannerEditor'
import MediaDetailArticleEditor from './MediaDetailArticleEditor'
import MediaDetailPreview from './MediaDetailPreview'

const TABS = [
  { id: 'banner', label: 'Banner & Card', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { id: 'article', label: 'Article Content', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { id: 'settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
  { id: 'preview', label: 'Preview', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
]

const MediaDetailEditor = ({ data, setData, isNew, saving, onSave, onBack }) => {
  const [activeTab, setActiveTab] = useState('banner')
  const [bannerImageFile, setBannerImageFile] = useState(null)
  const [cardImageFile, setCardImageFile] = useState(null)
  const [contentImageFile, setContentImageFile] = useState(null)

  const handleSave = () => {
    onSave(data, bannerImageFile, cardImageFile, contentImageFile)
  }

  const handleFieldChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-black">
              {isNew ? 'Create New Article' : `Edit Article #${data.id}`}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {isNew
                ? 'Fill in the details to create a new media detail article'
                : 'Update the article content and settings'}
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2.5 text-sm font-medium text-white bg-redrose-600 rounded-xl hover:bg-redrose-700 transition-colors disabled:opacity-50 shadow-md shadow-redrose-600/20 cursor-pointer flex items-center gap-2"
        >
          {saving ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {isNew ? 'Create Article' : 'Save Changes'}
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-200 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[140px] px-6 py-4 text-sm font-medium transition-all duration-200 cursor-pointer border-b-2 flex items-center justify-center gap-2 ${
                activeTab === tab.id
                  ? 'text-redrose-600 border-redrose-600 bg-redrose-50/50'
                  : 'text-gray-500 border-transparent hover:text-black hover:bg-gray-50'
              }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
              </svg>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'banner' && (
            <MediaDetailBannerEditor
              data={data}
              setData={setData}
              bannerImageFile={bannerImageFile}
              setBannerImageFile={setBannerImageFile}
              cardImageFile={cardImageFile}
              setCardImageFile={setCardImageFile}
            />
          )}
          {activeTab === 'article' && (
            <MediaDetailArticleEditor
              data={data}
              setData={setData}
              contentImageFile={contentImageFile}
              setContentImageFile={setContentImageFile}
            />
          )}
          {activeTab === 'settings' && (
            <div className="space-y-8">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-black">Article Settings</h2>
                  <p className="text-sm text-gray-500">Control visibility and display order</p>
                </div>
              </div>

              {/* Active Toggle */}
              <div className="flex items-center justify-between p-5 bg-gray-50 rounded-xl border border-gray-200">
                <div>
                  <h3 className="text-sm font-semibold text-black">Active Status</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Inactive articles won't appear on the website or in "Other News" sidebars
                  </p>
                </div>
                <button
                  onClick={() => handleFieldChange('isActive', !data.isActive)}
                  className={`relative w-12 h-6 rounded-full transition-colors duration-300 cursor-pointer ${
                    data.isActive ? 'bg-redrose-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${
                      data.isActive ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              {/* Display Order */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-black">Display Order</label>
                <p className="text-xs text-gray-500">Lower numbers appear first. Articles with the same order are sorted by creation date.</p>
                <input
                  type="number"
                  value={data.displayOrder || 0}
                  onChange={(e) => handleFieldChange('displayOrder', parseInt(e.target.value) || 0)}
                  min={0}
                  className="w-32 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-redrose-500/20 focus:border-redrose-500 outline-none transition-all text-sm"
                />
              </div>
            </div>
          )}
          {activeTab === 'preview' && <MediaDetailPreview data={data} />}
        </div>
      </div>
    </div>
  )
}

export default MediaDetailEditor