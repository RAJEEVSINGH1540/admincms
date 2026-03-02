// src/api/mediaEventsApi.js
import axiosInstance from './axiosInstance'

export const mediaEventsApi = {
  get: () => axiosInstance.get('/media-events').then(res => res.data),
  create: (data) => axiosInstance.post('/media-events', data).then(res => res.data),
  update: (id, data) => axiosInstance.put(`/media-events/${id}`, data).then(res => res.data),
  delete: (id) => axiosInstance.delete(`/media-events/${id}`).then(res => res.data),
}