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

// Her surat için "değer / eşik". 1 ve üstü "bu surat yapılmış" demektir.
export function scoreFaces(neutral, face, headLimits = { yaw: 14, pitch: 12 }) {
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
    pispis: Math.abs(change('yaw')) / headLimits.yaw,
    yamuk: when(!isOpen, mouthSide / 0.3),
    cakil: change('pitch') / headLimits.pitch,
  };
}

// Baş belirgin dönünce ağız ve kaş sayıları da kayar, o yüzden önce başa bakılır
export function findCharacter(neutral, face, headLimits) {
  const scores = scoreFaces(neutral, face, headLimits);
  const best = (ids) => ids.reduce((a, b) => (scores[b] > scores[a] ? b : a));

  const head = best(['pispis', 'cakil']);
  if (scores[head] >= 1) return head;
  const expression = best(Object.keys(scores).filter((id) => id !== 'pispis' && id !== 'cakil'));
  return scores[expression] >= 1 ? expression : 'tas';
}

// Fotoğrafta normal duruş bilinmez: yüzün düz baktığı varsayılır, baş için daha belirgin bir hareket istenir
export function findCharacterInPhoto(face) {
  const straight = Object.fromEntries(Object.keys(face).map((key) => [key, 0]));
  return findCharacter(straight, face, { yaw: 20, pitch: 15 });
}
