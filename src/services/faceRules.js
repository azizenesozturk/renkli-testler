// Yüz sayılarından karakteri bulur. Gözleri kocaman açma (eyeWide) ve burun kırıştırma (noseSneer)
// güvenilir okunmadığı için hiçbir yerde kullanılmaz.
export const USED_SHAPES = [
  'browDownLeft', 'browDownRight', 'browInnerUp', 'browOuterUpLeft', 'browOuterUpRight',
  'eyeBlinkLeft', 'eyeBlinkRight', 'eyeSquintLeft', 'eyeSquintRight', 'jawOpen', 'jawLeft', 'jawRight',
  'mouthFrownLeft', 'mouthFrownRight', 'mouthFunnel', 'mouthLeft', 'mouthRight', 'mouthPucker',
  'mouthShrugLower', 'mouthShrugUpper', 'mouthSmileLeft', 'mouthSmileRight',
];

// Tek bir titrek kare sonucu bozmasın diye karelerin ortancası alınır
export function medianOf(frames) {
  return Object.fromEntries(
    Object.keys(frames[0]).map((key) => {
      const sorted = frames.map((frame) => frame[key]).sort((a, b) => a - b);
      return [key, sorted[Math.floor(sorted.length / 2)]];
    })
  );
}

// yaw ve pitch: başın kaç derece dönünce "tam yapılmış" sayılacağı.
// clearFace ve clearHead: bir değişimin belirgin sayılması için gereken en düşük puan.
// Sayılar tahmindir, ölçüm yapılınca düzeltilecek.
const CAMERA = { yaw: 14, pitch: 12, clearFace: 0.5, clearHead: 0.7 };
// Fotoğrafta normal duruş bilinmez, o yüzden daha belirgin bir değişim istenir
const PHOTO = { yaw: 20, pitch: 15, clearFace: 0.7, clearHead: 1 };

// Her ifade normal duruşa göre ne kadar değişti? 1, o suratın tam yapılmış hâlidir.
export function scoreFaces(neutral, face, limits = CAMERA) {
  const change = (key) => face[key] - neutral[key];
  const both = (key) => (change(`${key}Left`) + change(`${key}Right`)) / 2;

  const smile = both('mouthSmile');
  const jaw = change('jawOpen');
  const blinkLeft = change('eyeBlinkLeft');
  const blinkRight = change('eyeBlinkRight');
  const winkGap = Math.abs(blinkLeft - blinkRight);
  const mouthSide = Math.abs(change('mouthLeft') - change('mouthRight'));
  const browUp = Math.max(change('browInnerUp'), both('browOuterUp'));

  const isSmiling = smile > 0.4;
  const isOpen = jaw > 0.25;
  const when = (condition, score) => (condition ? score : 0);

  return {
    kikir: smile / 0.45,
    hoot: when(!isSmiling, jaw / 0.35),
    homur: when(!isSmiling, both('browDown') / 0.3),
    pirpir: winkGap / 0.3,
    horul: when(!isSmiling && winkGap < 0.3, Math.min(blinkLeft, blinkRight) / 0.4),
    lupur: when(!isOpen, change('mouthPucker') / 0.45),
    vak: when(!isOpen && !isSmiling, browUp / 0.35),
    tursu: when(!isOpen, both('mouthFrown') / 0.2),
    pispis: Math.abs(change('yaw')) / limits.yaw,
    yamuk: when(!isOpen, mouthSide / 0.3),
    cakil: change('pitch') / limits.pitch,
  };
}

// En çok değişen ifade kazanır. Belirgin bir değişim yoksa sonuç Taş Surat'tır, yani her zaman bir sonuç çıkar.
function pickStrongest(neutral, face, limits) {
  const isClear = ([id, score]) => score >= (id === 'pispis' || id === 'cakil' ? limits.clearHead : limits.clearFace);
  const [best] = Object.entries(scoreFaces(neutral, face, limits)).filter(isClear).sort((a, b) => b[1] - a[1]);
  return best ? { id: best[0], score: best[1] } : { id: 'tas', score: 0 };
}

export function findCharacter(neutral, face) {
  return pickStrongest(neutral, face, CAMERA).id;
}

// Süreyi üçe bölüp suratın en güçlü olduğu bölümü alır. Her bölümün ortancası alındığı için
// kısa bir göz kırpma sonucu değiştirmez.
export function findStrongest(neutral, frames) {
  const size = Math.ceil(frames.length / 3);
  const parts = [0, 1, 2].map((i) => frames.slice(i * size, (i + 1) * size)).filter((part) => part.length > 0);
  return parts
    .map((part) => pickStrongest(neutral, medianOf(part), CAMERA))
    .reduce((a, b) => (b.score > a.score ? b : a)).id;
}

// Fotoğrafta yüzün düz ve ifadesiz hâli sıfır kabul edilir
export function findCharacterInPhoto(face) {
  const straight = Object.fromEntries(Object.keys(face).map((key) => [key, 0]));
  return pickStrongest(straight, face, PHOTO).id;
}
