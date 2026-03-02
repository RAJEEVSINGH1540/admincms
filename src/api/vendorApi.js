// src/api/vendorApi.js (CMS Admin Panel)
import axiosInstance from './axiosInstance'

export const vendorApi = {
  // ==================== FORM CONFIG ====================
  getAllForms: async () => {
    const res = await axiosInstance.get('/vendor/forms')
    return res.data
  },

  createForm: async (data) => {
    const res = await axiosInstance.post('/vendor/forms', data)
    return res.data
  },

  updateForm: async (id, data) => {
    const res = await axiosInstance.put(`/vendor/forms/${id}`, data)
    return res.data
  },

  deleteForm: async (id) => {
    const res = await axiosInstance.delete(`/vendor/forms/${id}`)
    return res.data
  },

  // ==================== REGISTERED VENDORS ====================
  getVendorUsers: async (page = 0, size = 10) => {
    const res = await axiosInstance.get('/vendor/users', {
      params: { page, size },
    })
    return res.data
  },

  getUnverifiedUsers: async (page = 0, size = 10) => {
    const res = await axiosInstance.get('/vendor/users/unverified', {
      params: { page, size },
    })
    return res.data
  },

  getUnverifiedCount: async () => {
    const res = await axiosInstance.get('/vendor/users/unverified-count')
    return res.data
  },

  deleteVendorUser: async (id) => {
    const res = await axiosInstance.delete(`/vendor/users/${id}`)
    return res.data
  },

  toggleUserActive: async (id) => {
    const res = await axiosInstance.patch(`/vendor/users/${id}/toggle-active`)
    return res.data
  },
}