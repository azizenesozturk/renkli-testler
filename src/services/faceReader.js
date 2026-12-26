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

export function loadFaceReader() {
  readerPromise ??= createReader().catch((err) => {
    readerPromise = null;
    throw err;
  });
  return readerPromise;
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

// Videonun o anki karesindeki yüz sayısı ve kullandığımız sayılar
export function readFrame(reader, video) {
  const result = reader.detectForVideo(video, performance.now());
  const faces = result.faceLandmarks.length;
  if (faces !== 1) return { faces };

  const values = readPose(result.facialTransformationMatrixes[0].data);
  for (const { categoryName, score } of result.faceBlendshapes[0].categories) {
    if (USED_SHAPES.includes(categoryName)) values[categoryName] = score;
  }
  return { faces, values };
}
