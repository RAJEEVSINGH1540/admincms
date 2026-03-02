import axiosInstance from './axiosInstance'

const HOME_URL = '/home'

export const homeApi = {
  getAll: () => axiosInstance.get(HOME_URL),

  getById: (id) => axiosInstance.get(`${HOME_URL}/${id}`),

  create: (data) => {
    const formData = new FormData()
    formData.append('heroHeading', data.heroHeading || '')
    formData.append('heroParagraph', data.heroParagraph || '')
    formData.append('isActive', data.isActive !== undefined ? data.isActive : true)

    if (data.heroVideo instanceof File) {
      formData.append('heroVideo', data.heroVideo)
    }
    if (data.contentVideo instanceof File) {
      formData.append('contentVideo', data.contentVideo)
    }

    return axiosInstance.post(HOME_URL, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 120000,
    })
  },

  update: (id, data) => {
    const formData = new FormData()
    formData.append('heroHeading', data.heroHeading || '')
    formData.append('heroParagraph', data.heroParagraph || '')
    formData.append('isActive', data.isActive !== undefined ? data.isActive : true)

    if (data.heroVideo instanceof File) {
      formData.append('heroVideo', data.heroVideo)
    } else if (data.heroVideoUrl !== undefined) {
      formData.append('heroVideoUrl', data.heroVideoUrl || '')
    }

    if (data.contentVideo instanceof File) {
      formData.append('contentVideo', data.contentVideo)
    } else if (data.contentVideoUrl !== undefined) {
      formData.append('contentVideoUrl', data.contentVideoUrl || '')
    }

    return axiosInstance.put(`${HOME_URL}/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 120000,
    })
  },

  delete: (id) => axiosInstance.delete(`${HOME_URL}/${id}`),

  clearHeroVideo: (id) => axiosInstance.delete(`${HOME_URL}/${id}/hero-video`),

  clearContentVideo: (id) => axiosInstance.delete(`${HOME_URL}/${id}/content-video`),

  clearHeroText: (id, field) => axiosInstance.delete(`${HOME_URL}/${id}/hero-text/${field}`),
}