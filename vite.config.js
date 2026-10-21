import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from "path"


export default defineConfig({
  plugins: [react(), tailwindcss(),],
  resolve: {
    alias: {
      '#assets': path.resolve(__dirname, 'src/assets'),
      '#components': path.resolve(__dirname, 'src/components'),
      '#constants': path.resolve(__dirname, 'src/constants'),
      '#hooks': path.resolve(__dirname, 'src/hooks'),
      '#layout': path.resolve(__dirname, 'src/layout'),
      '#pages': path.resolve(__dirname, 'src/pages'),
      '#routes': path.resolve(__dirname, 'src/routes'),
      '#services': path.resolve(__dirname, 'src/services'),
      '#utils': path.resolve(__dirname, 'src/utils'),
    }
  }
})
