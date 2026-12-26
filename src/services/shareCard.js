// Paylaşma kartını cihazda çizer. Karta yalnızca hazır yazılar ve piksel çizimler girer;
// bu dosyaya hiçbir zaman fotoğraf ya da kamera görüntüsü verilmez.
import { palette } from '../data/pictures';

const SITE = 'renkli-testler.vercel.app';
const WIDTH = 1080;
const HEIGHT = 1350;
const INK = '#17232B';
const TITLE_FONT = "'Jersey 15'";
const TEXT_FONT = 'system-ui, sans-serif';

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  for (const word of text.split(' ')) {
    const longer = lines.length ? `${lines.at(-1)} ${word}` : word;
    if (lines.length && ctx.measureText(longer).width <= maxWidth) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}

// Yazıyı verilen satır sayısına sığacak kadar küçültür
function fitText(ctx, text, font, size, maxWidth, maxLines = 2) {
  for (; ; size -= 4) {
    ctx.font = `${size}px ${font}`;
    const lines = wrapText(ctx, text, maxWidth);
    if (size <= 32 || (lines.length <= maxLines && lines.every((line) => ctx.measureText(line).width <= maxWidth))) {
      return { lines, size };
    }
  }
}

function drawLines(ctx, { lines, size }, y) {
  lines.forEach((line, i) => ctx.fillText(line, WIDTH / 2, y + i * size * 1.1));
  return y + lines.length * size * 1.1;
}

export async function createShareCard({ title, name, comment, rows, color }) {
  // Canvas yazı tipini kendiliğinden beklemez
  await document.fonts.load(`100px ${TITLE_FONT}`, title + name);

  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  // Koyu zemin üstünde köşeleri piksel piksel eksik renkli kutu
  ctx.fillStyle = '#202F39';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = color;
  ctx.fillRect(48, 64, WIDTH - 96, HEIGHT - 208);
  ctx.fillRect(64, 48, WIDTH - 128, HEIGHT - 176);

  ctx.fillStyle = INK;
  drawLines(ctx, fitText(ctx, title, TITLE_FONT, 64, 880, 1), 92);

  const pixel = Math.floor(608 / rows.length);
  const left = Math.round((WIDTH - pixel * rows.length) / 2);
  rows.forEach((row, y) =>
    [...row].forEach((letter, x) => {
      if (letter === '.') return;
      ctx.fillStyle = palette[letter];
      ctx.fillRect(left + x * pixel, 220 + y * pixel, pixel, pixel);
    })
  );

  ctx.fillStyle = INK;
  // İki satıra inen uzun adlar küçülür, yoksa alttaki yazı kutudan taşar
  let nameText = fitText(ctx, name, TITLE_FONT, comment ? 128 : 152, 900);
  if (comment && nameText.lines.length > 1) nameText = fitText(ctx, name, TITLE_FONT, 100, 900);
  const nameEnd = drawLines(ctx, nameText, 860);
  if (comment) drawLines(ctx, fitText(ctx, comment, TEXT_FONT, 46, 860), nameEnd + 16);

  ctx.fillStyle = '#FCEFCD';
  ctx.font = `600 44px ${TEXT_FONT}`;
  ctx.fillText(SITE, WIDTH / 2, HEIGHT - 92);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Kart resmi oluşturulamadı'))), 'image/png');
  });
}

function download(file) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

// Telefonda paylaşma menüsünü açar, desteklenmiyorsa resmi indirir.
// Ne olduğunu döner: 'shared', 'cancelled' ya da 'downloaded'
export async function shareCard(card) {
  const file = new File([await createShareCard(card)], 'renkli-testler.png', { type: 'image/png' });
  const data = { files: [file], text: `${card.title} ${card.name} https://${SITE}` };
  const isPhone = window.matchMedia('(pointer: coarse)').matches;

  if (isPhone && navigator.canShare?.(data)) {
    try {
      await navigator.share(data);
      return 'shared';
    } catch (err) {
      if (err.name === 'AbortError') return 'cancelled';
      console.error('Paylaşma menüsü açılamadı, resim indiriliyor:', err);
    }
  }
  download(file);
  return 'downloaded';
}
