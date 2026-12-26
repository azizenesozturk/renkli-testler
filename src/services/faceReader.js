// Yüzdeki ifadeyi sayılara çevirir. Bütün iş cihazda yapılır, görüntü hiçbir yere gönderilmez ya da kaydedilmez.
// Kütüphane ve model kendi sitemizden, yalnızca loadFaceReader çağrılınca iner.
import simdLoader from '@mediapipe/tasks-vision/vision_wasm_internal.js?url';
import simdBinary from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url';
import basicLoader from '@mediapipe/tasks-vision/vision_wasm_nosimd_internal.js?url';
import basicBinary from '@mediapipe/tasks-vision/vision_wasm_nosimd_internal.wasm?url';
import modelUrl from '../assets/surat-okuma/face_landmarker.task?url';
import { USED_SHAPES } from './faceRules';

let readerPromise = null;

async function createReader() {
  const { FaceLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
  // Eski telefonlar hızlı dosyayı çalıştıramaz, onlara yedeği verilir
  const simd = await FilesetResolver.isSimdSupported();
  const files = simd
    ? { wasmLoaderPath: simdLoader, wasmBinaryPath: simdBinary }
    : { wasmLoaderPath: basicLoader, wasmBinaryPath: basicBinary };
  return FaceLandmarker.createFromOptions(files, {
    baseOptions: { modelAssetPath: modelUrl, delegate: 'CPU' },
    runningMode: 'VIDEO',
    numFaces: 2,
    outputFaceBlendshapes: true,
    outputFacialTransformationMatrixes: true,
  });
}

// mode: kamera için 'VIDEO', fotoğraf için 'IMAGE'
export async function loadFaceReader(mode) {
  readerPromise ??= createReader().catch((err) => {
    readerPromise = null;
    throw err;
  });
  const reader = await readerPromise;
  await reader.setOptions({ runningMode: mode });
  return reader;
}

const toDegrees = (radians) => (radians * 180) / Math.PI;

// Yüzün baktığı yönü (matrisin üçüncü sütunu) dereceye çevirir
function readPose(matrix) {
  return {
    yaw: toDegrees(Math.atan2(matrix[8], matrix[10])),
    pitch: toDegrees(Math.asin(Math.max(-1, Math.min(1, matrix[9])))),
    roll: toDegrees(Math.atan2(matrix[1], matrix[5])),
  };
}

// Yüz sayısını ve yalnızca kullandığımız sayıları alır
function toNumbers(result) {
  const faces = result.faceLandmarks.length;
  if (faces !== 1) return { faces };

  const values = readPose(result.facialTransformationMatrixes[0].data);
  for (const { categoryName, score } of result.faceBlendshapes[0].categories) {
    if (USED_SHAPES.includes(categoryName)) values[categoryName] = score;
  }
  return { faces, values };
}

// Videonun o anki karesini okur
export function readFrame(reader, video) {
  return toNumbers(reader.detectForVideo(video, performance.now()));
}

const LOAD_LIMIT_MS = 45000;
const MAX_PHOTO_SIZE = 1280;

async function openPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, MAX_PHOTO_SIZE / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Fotoğrafı cihazda okur, geriye yalnızca sayıları ya da sorunun adını verir
export async function readPhoto(file) {
  let photo;
  try {
    photo = await openPhoto(file);
  } catch (err) {
    console.error('Fotoğraf açılamadı:', err);
    return { problem: 'unreadable' };
  }

  let timer;
  try {
    const tooSlow = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('Surat okuyucu zamanında açılmadı')), LOAD_LIMIT_MS);
    });
    const reader = await Promise.race([loadFaceReader('IMAGE'), tooSlow]);
    const { faces, values } = toNumbers(reader.detect(photo));
    if (faces === 0) return { problem: 'none' };
    if (faces > 1) return { problem: 'many' };
    return { values };
  } catch (err) {
    console.error('Surat okunamadı:', err);
    return { problem: 'reader' };
  } finally {
    clearTimeout(timer);
  }
}
