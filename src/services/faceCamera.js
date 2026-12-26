// Kamerayı açar ve kareleri sayılara çevirir. Görüntü yalnızca ekranda görünür, hiçbir yere kaydedilmez.
import { readFrame } from './faceReader';

const cameraMessages = {
  NotAllowedError: 'Kameraya izin verilmedi. Tarayıcının site ayarlarından izin ver ya da fotoğraf seç.',
  NotFoundError: 'Bu cihazda kamera bulunamadı. Fotoğraf seçebilirsin.',
  NotReadableError: 'Kamera şu an başka bir uygulamada açık. Onu kapatıp yeniden dene.',
  NotSupportedError: 'Bu tarayıcı kamerayı açamıyor. Fotoğraf seçebilirsin.',
};

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Kamera sorunu değilse undefined döner
export const cameraMessage = (err) => cameraMessages[err.name];

export function openCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    return Promise.reject(new DOMException('Kamera desteği yok', 'NotSupportedError'));
  }
  return navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 640, height: 480 } });
}

export function stopCamera(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}

// Belirtilen süre boyunca kareleri okur. Yüz yoksa ya da birden çoksa sebebini döner.
export async function collectFrames(reader, video, ms) {
  const frames = [];
  const counts = { none: 0, many: 0 };
  const end = performance.now() + ms;
  // Yavaş telefonda süre dolsa da en az birkaç kare okunur
  while (performance.now() < end || frames.length + counts.none + counts.many < 3) {
    const { faces, values } = readFrame(reader, video);
    if (faces === 1) frames.push(values);
    else counts[faces === 0 ? 'none' : 'many'] += 1;
    await new Promise(requestAnimationFrame);
  }
  if (counts.many > frames.length) return { problem: 'Birden fazla yüz görünüyor, yalnız sen kal.' };
  if (frames.length < 3 || counts.none > frames.length) return { problem: 'Yüzün görünmüyor. Işığa dön, kameraya yaklaş.' };
  return { frames };
}
