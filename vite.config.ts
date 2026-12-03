import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`  -> dist/index.html com JS/CSS embutidos (abre direto com duplo clique, sem servidor).
// A pasta public/ (screens, media, brand) é copiada ao lado do index.html.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
})
