import { readFileSync, statSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Surat Yap sitede açık mı? Açmak için true yap. Kapalıyken kartı görünmez, adresini yazan ana sayfaya gider.
const SURAT_YAP_ACIK = false

// Dışarı istek engeli vercel.json'da durur; yerelde de aynısı geçerli olsun diye oradan okunur
const policy = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')).headers[0].headers[0].value

// İndirme yüzdesi için surat okuyucu dosyalarının boyutu
const sizeOf = (path) => statSync(new URL(path, import.meta.url)).size
const readerSizes = {
  model: sizeOf('./src/assets/surat-okuma/face_landmarker.task'),
  simd: sizeOf('./node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm'),
  basic: sizeOf('./node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_nosimd_internal.wasm'),
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const isLocal = command === 'serve' || mode === 'olcum'
  return {
    plugins: [react()],
    define: {
      // Ölçüm sayfası yalnızca yerelde açılır, yayın derlemesine hiç girmez
      'import.meta.env.OLCUM': JSON.stringify(isLocal),
      'import.meta.env.SURAT_YAP': JSON.stringify(SURAT_YAP_ACIK || isLocal),
      'import.meta.env.OKUYUCU_BOYUTLARI': JSON.stringify(readerSizes),
    },
    preview: { headers: { 'Content-Security-Policy': policy } },
    // Geliştirme sunucusu sayfaya kendi küçük betiğini ekler, ona ayrıca izin gerekir
    server: { headers: { 'Content-Security-Policy': policy.replace("script-src 'self'", "script-src 'self' 'unsafe-inline'") } },
  }
})
