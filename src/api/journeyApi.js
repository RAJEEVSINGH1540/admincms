// src/api/journeyApi.js
import axiosInstance from './axiosInstance'

// ==================== CONFIG ====================

export const fetchJourneyConfig = () => {
  return axiosInstance.get('/journey/config')
}

export const updateJourneyConfig = (formData) => {
  return axiosInstance.put('/journey/config', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

// ==================== MILESTONES ====================

export const fetchAllMilestones = () => {
  return axiosInstance.get('/journey/milestones')
}

export const fetchActiveMilestones = () => {
  return axiosInstance.get('/journey/milestones/active')
}

export const fetchMilestoneById = (id) => {
  return axiosInstance.get(`/journey/milestones/${id}`)
}

export const createMilestone = (formData) => {
  return axiosInstance.post('/journey/milestones', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

export const updateMilestone = (id, formData) => {
  return axiosInstance.put(`/journey/milestones/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

export const deleteMilestone = (id) => {
  return axiosInstance.delete(`/journey/milestones/${id}`)
}

export const toggleMilestoneActive = (id) => {
  return axiosInstance.patch(`/journey/milestones/${id}/toggle`)
}

export const reorderMilestones = (orderedIds) => {
  return axiosInstance.put('/journey/milestones/reorder', orderedIds)
}