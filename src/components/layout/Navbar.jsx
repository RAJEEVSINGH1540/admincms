const Navbar = ({ onToggleSidebar }) => (
  <nav className="fixed top-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md border-b border-gray-200 z-50 flex items-center px-4 shadow-sm">
    <button
      onClick={onToggleSidebar}
      className="group w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-redrose-50 transition-all duration-300 cursor-pointer"
      aria-label="Toggle Sidebar"
    >
      <span className="w-6 h-0.5 bg-black group-hover:bg-redrose-600 transition-all duration-300 group-hover:w-5 rounded-full" />
      <span className="w-6 h-0.5 bg-black group-hover:bg-redrose-600 transition-all duration-300 rounded-full" />
      <span className="w-6 h-0.5 bg-black group-hover:bg-redrose-600 transition-all duration-300 group-hover:w-4 rounded-full" />
    </button>

    <div className="ml-4 flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-redrose-600 flex items-center justify-center shadow-md shadow-redrose-600/20">
        <span className="text-white font-bold text-sm">CMS</span>
      </div>
      <h1 className="text-lg font-semibold text-black hidden sm:block">
        Content <span className="text-redrose-600">Manager</span>
      </h1>
    </div>

    <div className="ml-auto" />
  </nav>
)

export default Navbar