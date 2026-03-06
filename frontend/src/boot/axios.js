import { defineBoot } from '#q-app/wrappers'
import axios from 'axios'

// ใช้ API backend ที่รันอยู่
const api = axios.create({
  baseURL: process.env.API_URL || process.env.VITE_API_URL || 'http://localhost:3000/api'
})

export default defineBoot(({ app }) => {

  // ใช้ axios ปกติ
  app.config.globalProperties.$axios = axios

  // ใช้เรียก API backend
  app.config.globalProperties.$api = api

})

export { api }
