import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // מאפשר להשתמש ב-@ כדי להגיע לתיקיית src בקלות
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    // פותח את הדפדפן אוטומטית כשהשרת עולה
    open: true,
    port: 3000, // תמיד נוח לדעת על איזה פורט אנחנו
  }
})