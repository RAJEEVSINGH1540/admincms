import { useState } from 'react'
import ModalWrapper from './ModalWrapper'

const EMPTY = {
  mapIframe: '', locationBadge: 'OMAN OPERATIONS', heading: '',
  icon: '', address: '', country: 'SULTANATE OF OMAN', directionsUrl: '', sortOrder: 0,
}

const LocationModal = ({ data, onSave, onClose, saving }) => {
  const [locations, setLocations] = useState(
    data?.length > 0 ? data.map((l) => ({ ...l })) : [{ ...EMPTY, sortOrder: 0 }, { ...EMPTY, sortOrder: 1 }]
  )

  const update = (i, key, val) => setLocations((p) => p.map((l, idx) => idx === i ? { ...l, [key]: val } : l))
  const add = () => setLocations((p) => [...p, { ...EMPTY, sortOrder: p.length }])
  const remove = (i) => setLocations((p) => p.filter((_, idx) => idx !== i))

  const inputCls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-black focus:outline-none focus:ring-2 focus:ring-redrose-600/20 focus:border-redrose-600 bg-white transition-all'

  return (
    <ModalWrapper title="Edit Locations" onClose={onClose} onSave={() => onSave(locations.map((l, i) => ({ ...l, sortOrder: i })))} saving={saving} size="xl">
      <div className="space-y-5">
        {locations.map((loc, idx) => (
          <div key={idx} className="border border-gray-200 rounded-xl p-4 sm:p-5 bg-gray-50/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs bg-redrose-600 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold">{idx + 1}</span>
                <h4 className="text-sm font-bold text-black">{loc.heading || `Location ${idx + 1}`}</h4>
              </div>
              {locations.length > 1 && (
                <button onClick={() => remove(idx)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1 tracking-widest uppercase">Map Iframe Code</label>
                <textarea value={loc.mapIframe} onChange={(e) => update(idx, 'mapIframe', e.target.value)}
                  className={`${inputCls} font-mono text-xs`} rows={3}
                  placeholder='<iframe src="https://www.google.com/maps/embed?..." ...></iframe>' />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1 tracking-widest uppercase">Location Badge</label>
                <input type="text" value={loc.locationBadge} onChange={(e) => update(idx, 'locationBadge', e.target.value)} className={inputCls} placeholder="e.g. OMAN OPERATIONS" />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1 tracking-widest uppercase">Heading</label>
                <input type="text" value={loc.heading} onChange={(e) => update(idx, 'heading', e.target.value)} className={inputCls} placeholder="e.g. CORPORATE OFFICE" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1 tracking-widest uppercase">Address</label>
                <textarea value={loc.address} onChange={(e) => update(idx, 'address', e.target.value)} className={inputCls} rows={2} placeholder="Full address..." />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1 tracking-widest uppercase">Country</label>
                <input type="text" value={loc.country} onChange={(e) => update(idx, 'country', e.target.value)} className={inputCls} placeholder="e.g. SULTANATE OF OMAN" />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-redrose-600 mb-1 tracking-widest uppercase">Directions URL</label>
                <input type="url" value={loc.directionsUrl} onChange={(e) => update(idx, 'directionsUrl', e.target.value)} className={inputCls} placeholder="https://maps.google.com/..." />
              </div>
            </div>

            {loc.mapIframe && (
              <div className="mt-4">
                <p className="text-[10px] text-gray-400 mb-1 font-medium">Preview:</p>
                <div className="w-full h-28 rounded-lg overflow-hidden border border-gray-200 [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
                  dangerouslySetInnerHTML={{ __html: loc.mapIframe }} />
              </div>
            )}
          </div>
        ))}

        <button onClick={add} className="w-full flex items-center justify-center gap-2 py-3.5 border-2 border-dashed border-redrose-600/30 text-redrose-600 rounded-xl hover:bg-redrose-50 transition-all font-semibold text-sm cursor-pointer">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Another Location
        </button>
      </div>
    </ModalWrapper>
  )
}

export default LocationModal