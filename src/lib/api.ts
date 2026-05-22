// src/lib/api.ts
import axios from 'axios'

export const api = axios.create({
  // ✅ Aquí se inyecta la variable del .env
  baseURL: import.meta.env.VITE_API_URL, 
  withCredentials: true,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
})