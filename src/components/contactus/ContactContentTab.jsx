// src/components/contact/ContactContentTab.jsx
import { SectionHeader, ImageUpload } from './contactShared'
import RichTextEditor from '../editor/RichTextEditor'

export default function ContactContentTab({
  pageData,
  corporateOfficeTitle,
  setCorporateOfficeTitle,
  corporateOfficeAddress,
  setCorporateOfficeAddress,
  manufacturingFacilityTitle,
  setManufacturingFacilityTitle,
  manufacturingFacilityAddress,
  setManufacturingFacilityAddress,
  formHeading,
  setFormHeading,
  setOfficeImage,
  setFormBgImage,
  setMapImage,
  saving,
  onSave,
}) {
  return (
    <div className="space-y-6">
      {/* Office Locations */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <SectionHeader
          icon="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          title="Office Locations"
          subtitle="Image and address cards"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ImageUpload
            label="Office Image"
            current={pageData?.officeImageUrl}
            onChange={(e) => setOfficeImage(e.target.files[0])}
            id="officeImage"
          />

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Corporate Office Title
              </label>
              <input
                type="text"
                value={corporateOfficeTitle}
                onChange={(e) => setCorporateOfficeTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-redrose-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Corporate Office Address
              </label>
              <RichTextEditor
                value={corporateOfficeAddress}
                onChange={setCorporateOfficeAddress}
                placeholder="Enter corporate office address..."
                height="100px"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Manufacturing Facility Title
              </label>
              <input
                type="text"
                value={manufacturingFacilityTitle}
                onChange={(e) => setManufacturingFacilityTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-redrose-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Manufacturing Facility Address
              </label>
              <RichTextEditor
                value={manufacturingFacilityAddress}
                onChange={setManufacturingFacilityAddress}
                placeholder="Enter manufacturing address..."
                height="100px"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Banner */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <SectionHeader
          icon="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          title="Contact Form Banner"
          subtitle="Heading text and background image for the form section"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Form Heading
            </label>
            <RichTextEditor
              value={formHeading}
              onChange={setFormHeading}
              placeholder="Enter form heading..."
              height="120px"
            />
          </div>
          <ImageUpload
            label="Form Background Image"
            current={pageData?.formBackgroundImageUrl}
            onChange={(e) => setFormBgImage(e.target.files[0])}
            id="formBgImage"
          />
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <SectionHeader
          icon="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
          title="Map Image"
          subtitle="Full-width map image at the bottom of the page"
        />
        <ImageUpload
          label="Map Image"
          current={pageData?.mapImageUrl}
          onChange={(e) => setMapImage(e.target.files[0])}
          id="mapImage"
        />
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={onSave}
          disabled={saving}
          className="px-8 py-3 bg-redrose-600 hover:bg-redrose-700 disabled:bg-gray-400 text-white font-medium rounded-xl shadow-lg shadow-redrose-600/25 transition-all duration-200 cursor-pointer"
        >
          {saving ? 'Saving...' : 'Save Page Content'}
        </button>
      </div>
    </div>
  )
}