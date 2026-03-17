// src/api/vendorApi.js
import axiosInstance from './axiosInstance'

// ==================== VENDOR USERS ====================
export const getAllVendors = () => axiosInstance.get('/vendor/users')
export const getVendorsByStatus = (status) => axiosInstance.get(`/vendor/users/status/${status}`)
export const getVendorById = (id) => axiosInstance.get(`/vendor/users/${id}`)
export const verifyOrRejectVendor = (id, data) => axiosInstance.put(`/vendor/users/${id}/verify`, data)
export const toggleVendorActive = (id) => axiosInstance.put(`/vendor/users/${id}/toggle-active`)
export const deleteVendor = (id) => axiosInstance.delete(`/vendor/users/${id}`)

// ==================== FORM FIELDS ====================
export const getAllFormFields = () => axiosInstance.get('/vendor/forms')
export const getActiveFormFields = () => axiosInstance.get('/vendor/forms/active')
export const createFormField = (data) => axiosInstance.post('/vendor/forms', data)
export const updateFormField = (id, data) => axiosInstance.put(`/vendor/forms/${id}`, data)
export const deleteFormField = (id) => axiosInstance.delete(`/vendor/forms/${id}`)

// ==================== NOTIFICATIONS ====================
export const getAllNotifications = () => axiosInstance.get('/vendor/notifications')
export const getUnreadNotifications = () => axiosInstance.get('/vendor/notifications/unread')
export const markNotificationAsRead = (id) => axiosInstance.put(`/vendor/notifications/${id}/read`)
export const markAllNotificationsAsRead = () => axiosInstance.put('/vendor/notifications/read-all')
export const deleteNotification = (id) => axiosInstance.delete(`/vendor/notifications/${id}`)

// ==================== STATS ====================
export const getVendorStats = () => axiosInstance.get('/vendor/stats')