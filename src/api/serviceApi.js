// src/api/serviceApi.js
import axiosInstance from './axiosInstance'

const BASE_URL = 'http://localhost:8080'

const serviceApi = {
  // Get all services
  getAll: async () => {
    const res = await axiosInstance.get('/services')
    return res.data
  },

  // Get by ID
  getById: async (id) => {
    const res = await axiosInstance.get(`/services/${id}`)
    return res.data
  },

  // Create service
  create: async ({ title, paragraphs, image }) => {
    const formData = new FormData()
    formData.append('title', title)
    formData.append('paragraphs', JSON.stringify(paragraphs || []))
    if (image) {
      formData.append('image', image)
    }

    const res = await axiosInstance.post('/services', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  },

  // Update service
  update: async (id, { title, paragraphs, image }) => {
    const formData = new FormData()
    if (title) formData.append('title', title)
    formData.append('paragraphs', JSON.stringify(paragraphs || []))
    if (image) {
      formData.append('image', image)
    }

    const res = await axiosInstance.put(`/services/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  },

  // Delete service
  delete: async (id) => {
    const res = await axiosInstance.delete(`/services/${id}`)
    return res.data
  },

  // Get full image URL
  getImageUrl: (path) => {
    if (!path) return null
    if (path.startsWith('http')) return path
    return `${BASE_URL}${path}`
  },
}

export default serviceApi