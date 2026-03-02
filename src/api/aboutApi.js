import axiosInstance from './axiosInstance'

const ABOUT_URL = '/about'
const GALLERY_URL = '/gallery'

export const aboutApi = {
  getAll: () => axiosInstance.get(ABOUT_URL),
  getAllSections: () => axiosInstance.get(`${ABOUT_URL}/sections/all`),
  updateBanner: (data) => axiosInstance.put(`${ABOUT_URL}/banner`, data),
  clearBannerField: (field) => axiosInstance.delete(`${ABOUT_URL}/banner/${field}`),
  updateContentImage: (data) => axiosInstance.put(`${ABOUT_URL}/content-image`, data),
  clearContentImageField: (field) => axiosInstance.delete(`${ABOUT_URL}/content-image/${field}`),
  updateFeatureImage: (data) => axiosInstance.put(`${ABOUT_URL}/feature-image`, data),
  clearFeatureImage: () => axiosInstance.delete(`${ABOUT_URL}/feature-image`),
  createSection: (key, data) => axiosInstance.post(`${ABOUT_URL}/section/create/${key}`, data),
  updateSection: (key, data) => axiosInstance.put(`${ABOUT_URL}/section/${key}`, data),
  deleteSection: (key) => axiosInstance.delete(`${ABOUT_URL}/section/remove/${key}`),
  clearSectionField: (key, field) => axiosInstance.delete(`${ABOUT_URL}/section/${key}/field/${field}`),
  addBullet: (key, bullet) => axiosInstance.post(`${ABOUT_URL}/section/${key}/bullet`, { bullet }),
  deleteBullet: (key, index) => axiosInstance.delete(`${ABOUT_URL}/section/${key}/bullet/${index}`),
}

export const galleryApi = {
  getAll: () => axiosInstance.get(GALLERY_URL),
  getById: (id) => axiosInstance.get(`${GALLERY_URL}/${id}`),
  create: (data) => axiosInstance.post(GALLERY_URL, data),
  update: (id, data) => axiosInstance.put(`${GALLERY_URL}/${id}`, data),
  delete: (id) => axiosInstance.delete(`${GALLERY_URL}/${id}`),
  addImage: (id, imageUrl) => axiosInstance.post(`${GALLERY_URL}/${id}/image`, { imageUrl }),
  removeImage: (id, index) => axiosInstance.delete(`${GALLERY_URL}/${id}/image/${index}`),
}