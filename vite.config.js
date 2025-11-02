
import tailwindcss from '@tailwindcss/vite'

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from "path"
import { fileURLToPath } from "url"

// Налаштування для ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [
    tailwindcss(), react()
  ],
  resolve: {
    alias: {
      // Цей псевдонім "@" потрібен Vite
      "@": path.resolve(__dirname, "./src"),
    },
  },
})