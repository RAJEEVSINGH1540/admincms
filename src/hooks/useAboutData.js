import { useState, useCallback } from 'react'
import { aboutApi } from '../api/aboutApi'

const useAboutData = () => {
  const [aboutData, setAboutData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await aboutApi.getAll()
      setAboutData(data)
    } catch (err) {
      setError(err.message || 'Failed to connect to backend')
    } finally {
      setLoading(false)
    }
  }, [])

  const saveSection = useCallback(async (sectionKey, data) => {
    setSaving(true)
    try {
      switch (sectionKey) {
        case 'banner': await aboutApi.updateBanner(data); break
        case 'contentImage': await aboutApi.updateContentImage(data); break
        case 'featureImage': await aboutApi.updateFeatureImage(data); break
        default: await aboutApi.updateSection(sectionKey, data); break
      }
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    } finally { setSaving(false) }
  }, [fetchData])

  const clearField = useCallback(async (sectionKey, field) => {
    setSaving(true)
    try {
      switch (sectionKey) {
        case 'banner': await aboutApi.clearBannerField(field); break
        case 'contentImage': await aboutApi.clearContentImageField(field); break
        case 'featureImage': await aboutApi.clearFeatureImage(); break
        default: await aboutApi.clearSectionField(sectionKey, field); break
      }
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    } finally { setSaving(false) }
  }, [fetchData])

  const removeBullet = useCallback(async (sectionKey, index) => {
    try {
      await aboutApi.deleteBullet(sectionKey, index)
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    }
  }, [fetchData])

  const createNewSection = useCallback(async (sectionKey, data) => {
    setSaving(true)
    try {
      await aboutApi.createSection(sectionKey, data)
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    } finally { setSaving(false) }
  }, [fetchData])

  const removeSection = useCallback(async (sectionKey) => {
    setSaving(true)
    try {
      await aboutApi.deleteSection(sectionKey)
      await fetchData()
      return { success: true }
    } catch (err) {
      return { success: false, error: err.message }
    } finally { setSaving(false) }
  }, [fetchData])

  const getSectionData = useCallback((sectionKey) => {
    if (!aboutData) return {}
    if (sectionKey === 'banner') {
      return {
        image: aboutData.banner?.image || '',
        heading: aboutData.banner?.heading || '',
        paragraph: aboutData.banner?.paragraph || '',
        heading2: aboutData.banner?.heading2 || '',
        paragraph2: aboutData.banner?.paragraph2 || '',
      }
    }
    if (sectionKey === 'contentImage') {
      return {
        image: aboutData.contentImage?.image || '',
        paragraph: aboutData.contentImage?.paragraph || '',
        heading2: aboutData.contentImage?.heading2 || '',
        paragraph2: aboutData.contentImage?.paragraph2 || '',
      }
    }
    if (sectionKey === 'featureImage') {
      return { image: aboutData.featureImage?.image || '' }
    }
    const section = aboutData.sections?.find((s) => s.sectionKey === sectionKey)
    return {
      image: section?.image || '',
      heading: section?.heading || '',
      bullets: [...(section?.bullets || [])],
    }
  }, [aboutData])

  return {
    aboutData, loading, saving, error,
    fetchData, saveSection, clearField, removeBullet,
    createNewSection, removeSection, getSectionData,
  }
}

export default useAboutData