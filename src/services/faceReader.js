// Yüzdeki ifadeyi sayılara çevirir. Bütün iş cihazda yapılır, görüntü hiçbir yere gönderilmez ya da kaydedilmez.
// Kütüphane ve model kendi sitemizden, yalnızca loadFaceReader çağrılınca iner.
import simdLoader from '@mediapipe/tasks-vision/vision_wasm_internal.js?url';
import simdBinary from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url';
import basicLoader from '@mediapipe/tasks-vision/vision_wasm_nosimd_internal.js?url';
import basicBinary from '@mediapipe/tasks-vision/vision_wasm_nosimd_internal.wasm?url';
import modelUrl from '../assets/surat-okuma/face_landmarker.task?url';
import { USED_SHAPES } from './faceRules';
import { downloadReader } from './faceDownload';

const sizes = import.meta.env.OKUYUCU_BOYUTLARI;
let readerPromise = null;
let reportProgress = () => {};

// Eski telefonlar hızlı dosyayı çalıştıramaz, onlara yedeği verilir.
// Bu küçük program yalnızca hızlı dosyanın kullandığı bir komutu içerir.
const canUseSimd = () => WebAssembly.validate(new Uint8Array([
  0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11,
]));

async function createReader() {
  const simd = canUseSimd();
  const { library, contents: [model, binary] } = await downloadReader({
    files: [
      { url: modelUrl, size: sizes.model },
      simd ? { url: simdBinary, size: sizes.simd } : { url: basicBinary, size: sizes.basic },
    ],
    scriptUrl: simd ? simdLoader : basicLoader,
    importLibrary: () => import('@mediapipe/tasks-vision'),
    onProgress: (percent) => reportProgress(percent),
  });

  // Kütüphane hazır indirilmiş dosyayı buradan alır, yeniden indirmez
  self.Module = { wasmBinary: binary.buffer };
  try {
    return await library.FaceLandmarker.createFromOptions({ wasmBinaryPath: '' }, {
      baseOptions: { modelAssetBuffer: model, delegate: 'CPU' },
      runningMode: 'VIDEO',
      numFaces: 2,
      outputFaceBlendshapes: true,
      outputFacialTransformationMatrixes: true,
    });
  } finally {
    self.Module = undefined;
  }
}

// mode: kamera için 'VIDEO', fotoğraf için 'IMAGE'. onProgress inerken yüzdeyi, inince null alır.
export async function loadFaceReader(mode, onProgress) {
  reportProgress = onProgress;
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
export async function readPhoto(file, onProgress) {
  let photo;
  try {
    photo = await openPhoto(file);
  } catch (err) {
    console.error('Fotoğraf açılamadı:', err);
    return { problem: 'unreadable' };
  }

  try {
    const reader = await loadFaceReader('IMAGE', onProgress);
    const { faces, values } = toNumbers(reader.detect(photo));
    if (faces === 0) return { problem: 'none' };
    if (faces > 1) return { problem: 'many' };
    return { values };
  } catch (err) {
    console.error('Surat okunamadı:', err);
    // İndirme sorununun kendi adı var; adı olmayan hata okuyucunun açılamamasıdır
    return { problem: err.problem ?? 'reader' };
  }
}
