import axiosInstance from './axiosInstance'

const CONTACT_URL = '/contact-page'          // → hits /api/contact-page
const SUBMISSION_URL = '/contact-submissions' // → hits /api/contact-submissions

export const contactApi = {
  // Page CRUD
  getAll: () => axiosInstance.get(CONTACT_URL),
  getById: (id) => axiosInstance.get(`${CONTACT_URL}/${id}`),
  create: (data) => axiosInstance.post(CONTACT_URL, data),
  update: (id, data) => axiosInstance.put(`${CONTACT_URL}/${id}`, data),
  delete: (id) => axiosInstance.delete(`${CONTACT_URL}/${id}`),

  // Hero Images
  addHeroImage: (id, imageUrl) =>
    axiosInstance.post(`${CONTACT_URL}/${id}/hero-image`, { imageUrl }),
  removeHeroImage: (id, index) =>
    axiosInstance.delete(`${CONTACT_URL}/${id}/hero-image/${index}`),

  // Locations
  addLocation: (id, location) =>
    axiosInstance.post(`${CONTACT_URL}/${id}/location`, location),
  removeLocation: (id, locationId) =>
    axiosInstance.delete(`${CONTACT_URL}/${id}/location/${locationId}`),

  // Topic Options
  addTopicOption: (id, topic) =>
    axiosInstance.post(`${CONTACT_URL}/${id}/topic-option`, topic),
  removeTopicOption: (id, optionId) =>
    axiosInstance.delete(`${CONTACT_URL}/${id}/topic-option/${optionId}`),

  // Form Fields
  addFormField: (id, field) =>
    axiosInstance.post(`${CONTACT_URL}/${id}/form-field`, field),
  removeFormField: (id, fieldId) =>
    axiosInstance.delete(`${CONTACT_URL}/${id}/form-field/${fieldId}`),

  // Submissions
  getSubmissions: (page = 0, size = 20) =>
    axiosInstance.get(`${SUBMISSION_URL}?page=${page}&size=${size}`),
  getUnreadSubmissions: (page = 0, size = 20) =>
    axiosInstance.get(`${SUBMISSION_URL}/unread?page=${page}&size=${size}`),
  getSubmissionById: (id) =>
    axiosInstance.get(`${SUBMISSION_URL}/${id}`),
  getUnreadCount: () =>
    axiosInstance.get(`${SUBMISSION_URL}/unread-count`),
  markAsRead: (id) =>
    axiosInstance.put(`${SUBMISSION_URL}/${id}/read`),
  deleteSubmission: (id) =>
    axiosInstance.delete(`${SUBMISSION_URL}/${id}`),
}