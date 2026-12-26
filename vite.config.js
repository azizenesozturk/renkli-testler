import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dışarı istek engeli vercel.json'da durur; yerelde de aynısı geçerli olsun diye oradan okunur
const policy = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')).headers[0].headers[0].value

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => ({
  plugins: [react()],
  // Surat Yap kartı ve ölçüm sayfası yalnızca yerelde açılır, yayın derlemesine hiç girmez
  define: { 'import.meta.env.OLCUM': JSON.stringify(command === 'serve' || mode === 'olcum') },
  preview: { headers: { 'Content-Security-Policy': policy } },
  // Geliştirme sunucusu sayfaya kendi küçük betiğini ekler, ona ayrıca izin gerekir
  server: { headers: { 'Content-Security-Policy': policy.replace("script-src 'self'", "script-src 'self' 'unsafe-inline'") } },
}))
