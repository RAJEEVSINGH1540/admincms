// src/api/aboutUsApi.js
import axiosInstance from './axiosInstance'

const aboutUsApi = {
  // ==================== GLANCE ====================
  getGlance: () => axiosInstance.get('/aboutus/glance'),
  updateGlance: (data) => axiosInstance.put('/aboutus/glance', data),
  uploadGlanceImage: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return axiosInstance.post('/aboutus/glance/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  // ==================== THINKING BIG ====================
  getThinking: () => axiosInstance.get('/aboutus/thinking/cms'),   // CMS uses /cms endpoint
  updateThinking: (data) => axiosInstance.put('/aboutus/thinking', data),
  addParagraph: (data) => axiosInstance.post('/aboutus/thinking/paragraphs', data),
  updateParagraph: (id, data) => axiosInstance.put(`/aboutus/thinking/paragraphs/${id}`, data),
  deleteParagraph: (id) => axiosInstance.delete(`/aboutus/thinking/paragraphs/${id}`),

  // ==================== VERTICALS ====================
  getVerticals: () => axiosInstance.get('/aboutus/verticals'),
  updateVerticals: (data) => axiosInstance.put('/aboutus/verticals', data),
  uploadVerticalsImage: (imageNumber, file) => {
    const formData = new FormData()
    formData.append('file', file)
    return axiosInstance.post(`/aboutus/verticals/image/${imageNumber}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}

export default aboutUsApi