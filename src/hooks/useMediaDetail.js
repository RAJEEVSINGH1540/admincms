// src/hooks/useMediaDetail.js
import { useState, useEffect, useCallback } from 'react'
import { mediaDetailApi } from '../api/mediaDetailApi'

export const useMediaDetail = () => {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await mediaDetailApi.getAll()
      if (response.success && response.data) {
        setRecords(response.data)
      }
    } catch (err) {
      setError(err.message || 'Failed to load media details')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const getById = async (id) => {
    try {
      const response = await mediaDetailApi.getById(id)
      if (response.success && response.data) {
        return response.data
      }
      return null
    } catch (err) {
      setError(err.message)
      return null
    }
  }

  const createRecord = async (data, bannerImage, cardImage, contentImage) => {
    setSaving(true)
    setError(null)
    try {
      const response = await mediaDetailApi.create(data, bannerImage, cardImage, contentImage)
      if (response.success) {
        await fetchAll()
      }
      return response
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setSaving(false)
    }
  }

  const updateRecord = async (id, data, bannerImage, cardImage, contentImage) => {
    setSaving(true)
    setError(null)
    try {
      const response = await mediaDetailApi.update(id, data, bannerImage, cardImage, contentImage)
      if (response.success) {
        await fetchAll()
      }
      return response
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setSaving(false)
    }
  }

  const deleteRecord = async (id) => {
    setSaving(true)
    try {
      await mediaDetailApi.delete(id)
      await fetchAll()
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setSaving(false)
    }
  }

  return {
    records,
    loading,
    saving,
    error,
    fetchAll,
    getById,
    createRecord,
    updateRecord,
    deleteRecord,
  }
}