import { useMemo, useCallback, useState } from 'react'
import ReactQuill from 'react-quill-new'
import 'react-quill-new/dist/quill.snow.css'

const cleanBackground = (html) => {
  if (!html) return html
  return html
    .replace(/background-color:\s*white\s*;?/gi, '')
    .replace(/background-color:\s*transparent\s*;?/gi, '')
    .replace(/background-color:\s*rgb\(255,\s*255,\s*255\)\s*;?/gi, '')
    .replace(/background-color:\s*rgb\(0,\s*0,\s*0\)\s*;?/gi, '')
    .replace(/style="\s*"/gi, '')
}

const RichTextEditor = ({ value, onChange, placeholder, height = '200px' }) => {
  const [isDark, setIsDark] = useState(false)

  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        [{ font: [] }],
        [{ size: ['small', false, 'large', 'huge'] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ color: [] }, { background: [] }],
        [{ script: 'sub' }, { script: 'super' }],
        [{ list: 'ordered' }, { list: 'bullet' }],
        [{ indent: '-1' }, { indent: '+1' }],
        [{ direction: 'rtl' }],
        [{ align: [] }],
        ['blockquote', 'code-block'],
        ['link', 'image', 'video'],
        ['clean'],
      ],
    }),
    []
  )

  const formats = [
    'header', 'font', 'size',
    'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'script',
    'list', 'bullet', 'indent',
    'direction', 'align',
    'blockquote', 'code-block',
    'link', 'image', 'video',
  ]

  const handleChange = useCallback(
    (content) => {
      const cleaned = cleanBackground(content)
      onChange(cleaned)
    },
    [onChange]
  )

  const toggleTheme = () => setIsDark((prev) => !prev)

  const editorId = useMemo(() => `editor-${Math.random().toString(36).slice(2, 9)}`, [])

  return (
    <div className={`rich-editor relative ${isDark ? 'editor-dark' : 'editor-light'}`} id={editorId}>
      {/* Theme Toggle Button */}
      <div className="absolute top-1.5 right-1.5 z-10">
        <button
          type="button"
          onClick={toggleTheme}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-300 cursor-pointer border ${
            isDark
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-200 border-gray-600'
              : 'bg-white hover:bg-gray-100 text-gray-600 border-gray-200 shadow-sm'
          }`}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? (
            <>
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <span className="hidden sm:inline">Light</span>
            </>
          ) : (
            <>
              <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
              <span className="hidden sm:inline">Dark</span>
            </>
          )}
        </button>
      </div>

      <ReactQuill
        theme="snow"
        value={value || ''}
        onChange={handleChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
      />

      <style>{`
        /* ==================== SIZING ==================== */
        #${editorId} .ql-editor {
          min-height: ${height};
          max-height: ${parseInt(height) + 150}px;
          overflow-y: auto;
        }

        /* ==================== LIGHT THEME (default) ==================== */
        #${editorId}.editor-light .ql-toolbar.ql-snow {
          background-color: #f9fafb;
          border-color: #e5e7eb;
        }

        #${editorId}.editor-light .ql-container.ql-snow {
          background-color: #ffffff;
          border-color: #e5e7eb;
        }

        #${editorId}.editor-light .ql-editor {
          color: #1a1a1a;
        }

        #${editorId}.editor-light .ql-editor.ql-blank::before {
          color: #9ca3af;
        }

        #${editorId}.editor-light .ql-snow .ql-stroke {
          stroke: #6b7280;
        }

        #${editorId}.editor-light .ql-snow .ql-fill {
          fill: #6b7280;
        }

        #${editorId}.editor-light .ql-snow .ql-picker {
          color: #374151;
        }

        #${editorId}.editor-light .ql-snow .ql-picker-options {
          background-color: #ffffff;
          border-color: #e5e7eb;
        }

        /* ==================== DARK THEME ==================== */
        #${editorId}.editor-dark .ql-toolbar.ql-snow {
          background-color: #1f2937;
          border-color: #374151;
        }

        #${editorId}.editor-dark .ql-container.ql-snow {
          background-color: #111827;
          border-color: #374151;
        }

        #${editorId}.editor-dark .ql-editor {
          color: #f3f4f6;
        }

        #${editorId}.editor-dark .ql-editor.ql-blank::before {
          color: #6b7280;
        }

        #${editorId}.editor-dark .ql-snow .ql-stroke {
          stroke: #9ca3af;
        }

        #${editorId}.editor-dark .ql-snow .ql-fill {
          fill: #9ca3af;
        }

        #${editorId}.editor-dark .ql-snow .ql-picker {
          color: #d1d5db;
        }

        #${editorId}.editor-dark .ql-snow .ql-picker-label {
          color: #d1d5db;
        }

        #${editorId}.editor-dark .ql-snow .ql-picker-options {
          background-color: #1f2937;
          border-color: #374151;
        }

        #${editorId}.editor-dark .ql-snow .ql-picker-item {
          color: #d1d5db;
        }

        #${editorId}.editor-dark .ql-snow .ql-picker-item:hover {
          color: #e11d48;
        }

        /* Dark theme hover */
        #${editorId}.editor-dark .ql-snow button:hover .ql-stroke,
        #${editorId}.editor-dark .ql-snow .ql-picker-label:hover .ql-stroke {
          stroke: #e11d48;
        }

        #${editorId}.editor-dark .ql-snow button:hover .ql-fill,
        #${editorId}.editor-dark .ql-snow .ql-picker-label:hover .ql-fill {
          fill: #e11d48;
        }

        #${editorId}.editor-dark .ql-snow button.ql-active .ql-stroke {
          stroke: #e11d48;
        }

        #${editorId}.editor-dark .ql-snow button.ql-active .ql-fill {
          fill: #e11d48;
        }

        /* Dark theme active picker */
        #${editorId}.editor-dark .ql-snow .ql-picker-label.ql-active {
          color: #e11d48;
        }

        #${editorId}.editor-dark .ql-snow .ql-picker-label.ql-active .ql-stroke {
          stroke: #e11d48;
        }

        /* Dark scrollbar */
        #${editorId}.editor-dark .ql-editor::-webkit-scrollbar-track {
          background: #1f2937;
        }

        #${editorId}.editor-dark .ql-editor::-webkit-scrollbar-thumb {
          background: #4b5563;
          border-radius: 3px;
        }

        /* Dark blockquote */
        #${editorId}.editor-dark .ql-editor blockquote {
          border-left-color: #4b5563;
          color: #9ca3af;
        }

        /* Dark code block */
        #${editorId}.editor-dark .ql-editor pre.ql-syntax {
          background-color: #0d1117;
          color: #c9d1d9;
          border: 1px solid #374151;
        }

        /* Dark link */
        #${editorId}.editor-dark .ql-editor a {
          color: #fb7185;
        }

        /* Dark toolbar border between formats */
        #${editorId}.editor-dark .ql-toolbar.ql-snow .ql-formats {
          border-right-color: #374151;
        }

        /* ==================== TRANSITIONS ==================== */
        #${editorId} .ql-toolbar.ql-snow,
        #${editorId} .ql-container.ql-snow,
        #${editorId} .ql-editor {
          transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
        }

        /* ==================== SHARED ==================== */
        #${editorId} .ql-editor * {
          background-color: transparent !important;
        }

        #${editorId} .ql-editor [style*="background-color: rgb"]:not([style*="background-color: rgb(255, 255, 255)"]):not([style*="background-color: rgb(0, 0, 0)"]) {
          background-color: revert !important;
        }

        #${editorId} .ql-editor [style*="background-color: #"]:not([style*="background-color: #fff"]):not([style*="background-color: #ffffff"]):not([style*="background-color: #000"]):not([style*="background-color: #000000"]) {
          background-color: revert !important;
        }

        #${editorId} .ql-editor [style*="background-color: rgba"],
        #${editorId} .ql-editor [style*="background-color: hsl"] {
          background-color: revert !important;
        }
      `}</style>
    </div>
  )
}

export default RichTextEditor