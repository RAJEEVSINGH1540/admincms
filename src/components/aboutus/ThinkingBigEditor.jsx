// src/components/aboutus/ThinkingBigEditor.jsx
import { useState, useCallback } from 'react'
import aboutUsApi from '../../api/aboutUsApi'
import RichTextEditor from '../editor/RichTextEditor'

export default function ThinkingBigEditor({ data, onRefresh }) {
  const [title, setTitle] = useState(data?.title || '')
  const [paragraphs, setParagraphs] = useState(
    data?.paragraphs?.map((p) => ({ ...p })) || []
  )
  const [saving, setSaving] = useState(false)
  const [addingParagraph, setAddingParagraph] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [toast, setToast] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleParagraphChange = useCallback((index, content) => {
    setParagraphs((prev) => {
      const updated = [...prev]
      updated[index] = { ...updated[index], content }
      return updated
    })
  }, [])

  const handleSaveAll = async () => {
    try {
      setSaving(true)
      await aboutUsApi.updateThinking({
        title,
        paragraphs: paragraphs.map((p, i) => ({
          id: p.id,
          content: p.content,
          sortOrder: i,
        })),
      })
      showToast('Thinking Big section saved successfully!')
      onRefresh()
    } catch (err) {
      showToast(err.message || 'Failed to save', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleAddParagraph = async () => {
    try {
      setAddingParagraph(true)
      await aboutUsApi.addParagraph({
        content: '<p>New paragraph — edit me!</p>',
        sortOrder: paragraphs.length,
      })
      showToast('New paragraph added!')
      const res = await aboutUsApi.getThinking()
      setParagraphs(res.data.paragraphs.map((p) => ({ ...p })))
      onRefresh()
    } catch (err) {
      showToast(err.message || 'Failed to add paragraph', 'error')
    } finally {
      setAddingParagraph(false)
    }
  }

  const handleDeleteParagraph = async (paragraphId) => {
    try {
      setDeletingId(paragraphId)
      await aboutUsApi.deleteParagraph(paragraphId)
      showToast('Paragraph deleted!')
      const res = await aboutUsApi.getThinking()
      setParagraphs(res.data.paragraphs.map((p) => ({ ...p })))
      setConfirmDelete(null)
      onRefresh()
    } catch (err) {
      showToast(err.message || 'Failed to delete paragraph', 'error')
    } finally {
      setDeletingId(null)
    }
  }

  const moveParagraph = (index, direction) => {
    const newIndex = index + direction
    if (newIndex < 0 || newIndex >= paragraphs.length) return

    setParagraphs((prev) => {
      const updated = [...prev]
      const temp = updated[index]
      updated[index] = updated[newIndex]
      updated[newIndex] = temp
      return updated.map((p, i) => ({ ...p, sortOrder: i }))
    })
  }

  return (
    <div className="p-6 space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2 animate-[slideUp_0.3s_ease-out] ${
            toast.type === 'error'
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-green-50 text-green-700 border border-green-200'
          }`}
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {toast.type === 'error' ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            )}
          </svg>
          {toast.message}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete !== null && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-full bg-red-100 flex items-center justify-center">
                <svg className="size-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Delete Paragraph</h3>
                <p className="text-sm text-gray-500">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this paragraph? The content will be permanently removed.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteParagraph(confirmDelete)}
                disabled={deletingId === confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-xl hover:bg-red-700 transition-colors disabled:opacity-50 cursor-pointer flex items-center gap-2"
              >
                {deletingId === confirmDelete ? (
                  <>
                    <svg className="size-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Deleting...
                  </>
                ) : (
                  'Delete'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
            <svg className="size-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-gray-900">Thinking Big Section</h2>
            <p className="text-sm text-gray-500">
              Title and dynamic paragraphs ({paragraphs.length} paragraph{paragraphs.length !== 1 ? 's' : ''})
            </p>
          </div>
        </div>

        {/* Add Paragraph Button */}
        <button
          onClick={handleAddParagraph}
          disabled={addingParagraph}
          className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 cursor-pointer shrink-0 self-start sm:self-auto"
        >
          {addingParagraph ? (
            <>
              <svg className="size-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Adding...
            </>
          ) : (
            <>
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Paragraph
            </>
          )}
        </button>
      </div>

      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Section Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Thinking Big, Doing Things Differently."
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-redrose-500/20 focus:border-redrose-500 outline-none transition-all text-sm"
        />
      </div>

      {/* Dynamic Paragraphs */}
      <div className="space-y-4">
        {paragraphs.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
            <svg className="size-12 text-gray-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-500 font-medium mb-1">No paragraphs yet</p>
            <p className="text-gray-400 text-sm">Click &quot;Add Paragraph&quot; to get started</p>
          </div>
        ) : (
          paragraphs.map((paragraph, index) => (
            <div
              key={paragraph.id || `new-${index}`}
              className="border border-gray-200 rounded-xl overflow-hidden bg-white"
            >
              {/* Paragraph Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="size-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-gray-700 truncate">
                    Paragraph {index + 1}
                  </span>
                  {paragraph.id && (
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md shrink-0 hidden sm:inline">
                      ID: {paragraph.id}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {/* Move Up */}
                  <button
                    onClick={() => moveParagraph(index, -1)}
                    disabled={index === 0}
                    className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    title="Move up"
                  >
                    <svg className="size-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  {/* Move Down */}
                  <button
                    onClick={() => moveParagraph(index, 1)}
                    disabled={index === paragraphs.length - 1}
                    className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    title="Move down"
                  >
                    <svg className="size-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {/* Delete */}
                  <button
                    onClick={() => paragraph.id ? setConfirmDelete(paragraph.id) : setParagraphs(prev => prev.filter((_, i) => i !== index))}
                    className="size-8 flex items-center justify-center rounded-lg hover:bg-red-50 transition-colors cursor-pointer group"
                    title="Delete paragraph"
                  >
                    <svg className="size-4 text-gray-400 group-hover:text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Rich Text Editor */}
              <div className="p-4">
                <RichTextEditor
                  value={paragraph.content}
                  onChange={(content) => handleParagraphChange(index, content)}
                  placeholder={`Enter content for paragraph ${index + 1}...`}
                  height="180px"
                />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Save All Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 min-w-0 break-words">
          💡 Tip: Use the arrows to reorder paragraphs, then click Save All to persist changes.
        </p>
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 bg-redrose-600 text-white rounded-xl text-sm font-medium hover:bg-redrose-700 transition-colors disabled:opacity-50 shadow-lg shadow-redrose-600/25 cursor-pointer shrink-0"
        >
          {saving ? (
            <>
              <svg className="size-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Saving All...
            </>
          ) : (
            <>
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Save All Changes
            </>
          )}
        </button>
      </div>

      {/* Live Preview */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <h3 className="text-sm font-medium text-gray-500 mb-4 flex items-center gap-2">
          <svg className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Live Preview
        </h3>
        <div
          className="bg-gray-50 rounded-xl p-4 sm:p-6 border border-gray-100 space-y-4 overflow-hidden"
          style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
        >
          <h2
            className="font-serif text-black break-words"
            style={{
              fontSize: 'clamp(18px, 3vw, 32px)',
              lineHeight: 1.3,
              overflowWrap: 'anywhere',
              wordBreak: 'break-word',
              hyphens: 'auto',
            }}
          >
            {title || 'Section title goes here'}
          </h2>
          {paragraphs.length === 0 ? (
            <p className="text-gray-400 italic text-sm">No paragraphs to preview</p>
          ) : (
            <div className="space-y-3">
              {paragraphs.map((p, i) => (
                <div
                  key={p.id || `preview-${i}`}
                  className="prose prose-sm max-w-none text-gray-600 break-anywhere"
                  style={{
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                    hyphens: 'auto',
                    overflow: 'hidden',
                  }}
                  dangerouslySetInnerHTML={{
                    __html: p.content || '<p class="text-gray-300 italic">Empty paragraph</p>',
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Scoped overflow safety styles for preview */}
      <style>{`
        .break-anywhere {
          overflow-wrap: anywhere;
          word-break: break-word;
          hyphens: auto;
        }
        .break-anywhere * {
          overflow-wrap: anywhere !important;
          word-break: break-word !important;
          max-width: 100% !important;
        }
        .break-anywhere img {
          height: auto !important;
        }
        .break-anywhere pre {
          overflow-x: auto !important;
          white-space: pre-wrap !important;
          word-break: break-all !important;
        }
        .break-anywhere a {
          word-break: break-all !important;
        }
        .break-anywhere table {
          display: block !important;
          overflow-x: auto !important;
          max-width: 100% !important;
        }
        .break-anywhere iframe,
        .break-anywhere video,
        .break-anywhere embed,
        .break-anywhere object {
          max-width: 100% !important;
        }
      `}</style>
    </div>
  )
}