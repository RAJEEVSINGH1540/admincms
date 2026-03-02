import { useState } from 'react'
import { MENU_ITEMS } from '../../constants/sidebarMenu'

const SidebarIcon = ({ path }) => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
  </svg>
)

const Sidebar = ({ isOpen, onClose, activeSection, onNavigate }) => {
  const [openDropdowns, setOpenDropdowns] = useState({ content: true })

  const toggleDropdown = (key) => {
    setOpenDropdowns((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleClick = (id) => {
    onNavigate(id)
    onClose()
  }

  return (
    <aside
      className={`fixed top-0 left-0 h-full w-72 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out shadow-2xl ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-5 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-redrose-600 flex items-center justify-center shadow-md shadow-redrose-600/20">
            <span className="text-white font-bold text-sm">CMS</span>
          </div>
          <span className="text-black font-semibold text-lg">Panel</span>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5 text-gray-500 hover:text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Menu */}
      <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100%-4rem)]">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-3">
          Navigation
        </p>
        
        {MENU_ITEMS.map((item) => (
          <div key={item.id}>
            {item.type === 'single' ? (
              <button
                onClick={() => handleClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-redrose-600 text-white shadow-lg shadow-redrose-600/25'
                    : 'text-gray-600 hover:text-black hover:bg-gray-100'
                }`}
              >
                <span className={activeSection === item.id ? 'text-white' : 'text-gray-400 group-hover:text-redrose-600'}>
                  <SidebarIcon path={item.icon} />
                </span>
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => toggleDropdown(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group cursor-pointer ${
                    item.children?.some((c) => c.id === activeSection)
                      ? 'text-black bg-gray-100'
                      : 'text-gray-600 hover:text-black hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={
                        item.children?.some((c) => c.id === activeSection)
                          ? 'text-redrose-600'
                          : 'text-gray-400 group-hover:text-redrose-600'
                      }
                    >
                      <SidebarIcon path={item.icon} />
                    </span>
                    <span className="font-medium text-sm">{item.label}</span>
                  </div>
                  <svg
                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                      openDropdowns[item.id] ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openDropdowns[item.id] ? 'max-h-96 opacity-100 mt-1' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="ml-5 pl-4 border-l-2 border-gray-200 space-y-1">
                    {item.children?.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => handleClick(child.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer ${
                          activeSection === child.id
                            ? 'text-redrose-600 bg-redrose-50 font-medium'
                            : 'text-gray-500 hover:text-black hover:bg-gray-50'
                        }`}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar