import { defineConfig } from '@adonisjs/cors'

const corsConfig = defineConfig({
  enabled: true,

  // 👈 Trailing slash hata diya + array me daala (best practice)
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],

  // Ya development ke liye simple true kar de (current origin allow karega)
  // origin: true,

  methods: ['GET', 'HEAD', 'POST', 'PUT', 'DELETE'],
  headers: true,                  // All request headers allow
  exposeHeaders: [],
  credentials: false,             // 👈 Ye false kar diya (development me zarurat nahi)
  maxAge: 90,
})

export default corsConfig