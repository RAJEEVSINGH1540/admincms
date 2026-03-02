import SectionHeader from './SectionHeader'

const LocationCard = ({ data, onEdit, disabled }) => (
  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
    <SectionHeader title="Location Section" onEdit={onEdit} disabled={disabled} />
    <div className="p-4 sm:p-6">
      {data?.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.map((loc, idx) => (
            <div key={loc.id || idx} className="border border-gray-200 rounded-xl overflow-hidden">
              <div className="bg-gray-100 h-44 relative overflow-hidden">
                {loc.mapIframe ? (
                  <div
                    className="w-full h-full [&>iframe]:w-full [&>iframe]:h-full [&>iframe]:border-0"
                    dangerouslySetInnerHTML={{ __html: loc.mapIframe }}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-gray-400 text-sm">No map iframe</p>
                  </div>
                )}
                {loc.locationBadge && (
                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-redrose-600 text-white text-[10px] px-3 py-1 font-bold tracking-widest uppercase rounded">
                      {loc.locationBadge}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4 space-y-2">
                {loc.heading && (
                  <h3 className="font-bold text-black text-sm flex items-center gap-2">
                    <svg className="w-4 h-4 text-redrose-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {loc.heading}
                  </h3>
                )}
                {loc.address && <p className="text-gray-600 text-sm leading-relaxed">{loc.address}</p>}
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-[10px] text-gray-400 tracking-widest uppercase font-medium">{loc.country}</span>
                  {loc.directionsUrl && (
                    <a href={loc.directionsUrl} target="_blank" rel="noopener noreferrer"
                      className="text-[10px] font-bold text-redrose-600 tracking-widest uppercase hover:underline flex items-center gap-1">
                      GET DIRECTIONS
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl">
          <svg className="w-10 h-10 text-gray-200 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p className="text-gray-400 italic text-sm">No locations. Click edit to add office locations with maps.</p>
        </div>
      )}
    </div>
  </div>
)

export default LocationCard