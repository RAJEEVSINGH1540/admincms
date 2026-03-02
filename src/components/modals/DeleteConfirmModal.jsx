const DeleteConfirmModal = ({ onConfirm, onCancel, saving, isSection = false }) => (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-70 flex items-center justify-center p-3 sm:p-4">
    <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-md p-5 sm:p-6 shadow-2xl">
      <div className="flex justify-center mb-5">
        <div className="size-16 rounded-full bg-red-50 flex items-center justify-center">
          <svg className="size-8 text-redrose-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
      </div>
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-black mb-2">
          {isSection ? 'Delete Section' : 'Confirm Delete'}
        </h3>
        <p className="text-gray-500 text-sm">
          {isSection
            ? 'This will permanently delete this entire section and all its content.'
            : 'Are you sure you want to clear this content?'}
        </p>
      </div>
      <div className="flex gap-3">
        <button onClick={onCancel} disabled={saving} className="flex-1 px-4 py-2.5 bg-white hover:bg-gray-50 text-gray-600 border border-gray-200 rounded-xl text-sm font-medium transition-colors cursor-pointer disabled:opacity-50">
          Cancel
        </button>
        <button onClick={onConfirm} disabled={saving} className={`flex-1 px-4 py-2.5 text-white rounded-xl text-sm font-medium transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 shadow-md ${isSection ? 'bg-red-600 hover:bg-red-700 shadow-red-600/25' : 'bg-redrose-600 hover:bg-redrose-700 shadow-redrose-600/25'}`}>
          {saving ? (
            <><div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Deleting...</>
          ) : (
            <>{isSection ? 'Delete Section' : 'Delete'}</>
          )}
        </button>
      </div>
    </div>
  </div>
)

export default DeleteConfirmModal