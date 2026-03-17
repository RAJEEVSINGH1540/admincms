import axiosInstance from './axiosInstance'

const BASE = '/media-detail'

export const mediaDetailApi = {
  // Get all records (CMS)
  getAll: () => axiosInstance.get(`${BASE}/all`),

  // Get single record for editing (CMS)
  getById: (id) => axiosInstance.get(`${BASE}/cms/${id}`),

  // Get single record with other news (Public)
  getByIdPublic: (id) => axiosInstance.get(`${BASE}/${id}`),

  // Get all active (Public)
  getAllActive: () => axiosInstance.get(`${BASE}/active`),

  // Create new record
  create: (data, bannerImage, cardImage, contentImage) => {
    const formData = new FormData()
    formData.append('data', JSON.stringify(data))
    if (bannerImage) formData.append('bannerImage', bannerImage)
    if (cardImage) formData.append('cardImage', cardImage)
    if (contentImage) formData.append('contentImage', contentImage)

    return axiosInstance.post(BASE, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000,
    })
  },

  // Update existing record
  update: (id, data, bannerImage, cardImage, contentImage) => {
    const formData = new FormData()
    formData.append('data', JSON.stringify(data))
    if (bannerImage) formData.append('bannerImage', bannerImage)
    if (cardImage) formData.append('cardImage', cardImage)
    if (contentImage) formData.append('contentImage', contentImage)

    return axiosInstance.put(`${BASE}/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000,
    })
  },

  // Delete record
  delete: (id) => axiosInstance.delete(`${BASE}/${id}`),
}