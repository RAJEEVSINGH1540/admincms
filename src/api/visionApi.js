// src/api/visionApi.js
import axiosInstance from './axiosInstance'

export const visionApi = {
  get: () => axiosInstance.get('/vision').then(res => res.data),
  create: (data) => axiosInstance.post('/vision', data).then(res => res.data),
  update: (id, data) => axiosInstance.put(`/vision/${id}`, data).then(res => res.data),
  delete: (id) => axiosInstance.delete(`/vision/${id}`).then(res => res.data),
}