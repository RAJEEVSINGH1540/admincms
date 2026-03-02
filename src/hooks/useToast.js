import { useState, useCallback, useRef } from 'react'

const useToast = (duration = 3000) => {
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })
  const timerRef = useRef(null)

  const showToast = useCallback(
    (message, type = 'success') => {
      if (timerRef.current) clearTimeout(timerRef.current)

      setToast({ show: true, message, type })

      timerRef.current = setTimeout(() => {
        setToast({ show: false, message: '', type: 'success' })
        timerRef.current = null
      }, duration)
    },
    [duration]
  )

  const hideToast = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setToast({ show: false, message: '', type: 'success' })
  }, [])

  return { toast, showToast, hideToast }
}

export default useToast