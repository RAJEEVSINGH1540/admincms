// src/api/contactApi.js
import axiosInstance from './axiosInstance'

const contactApi = {
  // Page content
  getContactPage: () => axiosInstance.get('/contact'),
  
  updateContactPage: (formData) => axiosInstance.put('/contact', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 30000,
  }),

  // Form Fields
  addFormField: (data) => axiosInstance.post('/contact/fields', data),
  updateFormField: (id, data) => axiosInstance.put(`/contact/fields/${id}`, data),
  deleteFormField: (id) => axiosInstance.delete(`/contact/fields/${id}`),
  reorderFormFields: (fieldIds) => axiosInstance.put('/contact/fields/reorder', fieldIds),

  // Topic Options
  addTopicOption: (data) => axiosInstance.post('/contact/topics', data),
  updateTopicOption: (id, data) => axiosInstance.put(`/contact/topics/${id}`, data),
  deleteTopicOption: (id) => axiosInstance.delete(`/contact/topics/${id}`),

  // Submissions
  getSubmissions: () => axiosInstance.get('/contact/submissions'),
  markAsRead: (id) => axiosInstance.put(`/contact/submissions/${id}/read`),
  deleteSubmission: (id) => axiosInstance.delete(`/contact/submissions/${id}`),
  getUnreadCount: () => axiosInstance.get('/contact/submissions/unread-count'),
}

export default contactApi