import axios from 'axios'

export const api = axios.create({
  //there was a bad use of the URL
  baseURL: import.meta.env.VITE_API_URL,
})
