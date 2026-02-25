import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,              // allow external access
    port: 5173,              // your dev port
    allowedHosts: [
      "semiround-perfectively-caron.ngrok-free.dev"
    ]
  }
})