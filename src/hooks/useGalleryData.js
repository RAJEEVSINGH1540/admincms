import { useState, useCallback } from 'react'
import { galleryApi } from '../api/aboutApi'

const useGalleryData = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await galleryApi.getAll()
      setCategories(data)
    } catch (err) {
      setError(err.message || 'Failed to load gallery')
    } finally {
      setLoading(false)
    }
  }, [])

  const createCategory = useCallback(async (data) => {
    setSaving(true)
    try {
      await galleryApi.create(data)
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    } finally { setSaving(false) }
  }, [fetchData])

  const updateCategory = useCallback(async (id, data) => {
    setSaving(true)
    try {
      await galleryApi.update(id, data)
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    } finally { setSaving(false) }
  }, [fetchData])

  const deleteCategory = useCallback(async (id) => {
    setSaving(true)
    try {
      await galleryApi.delete(id)
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    } finally { setSaving(false) }
  }, [fetchData])

  const addImage = useCallback(async (id, url) => {
    try {
      await galleryApi.addImage(id, url)
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }, [fetchData])

  const removeImage = useCallback(async (id, index) => {
    try {
      await galleryApi.removeImage(id, index)
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }, [fetchData])

  return {
    categories, loading, saving, error,
    fetchData, createCategory, updateCategory, deleteCategory,
    addImage, removeImage,
  }
}

export default useGalleryData