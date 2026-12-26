import { useLayoutEffect, useRef } from 'react';
import { palette } from '../../data/pictures';

// Koleksiyondaki küçük resim. 100 tanesi telefonda takılmasın diye SVG yerine 32x32 tuvale çizilir,
// CSS büyütür. Bulunmayan sonuç tek renk gölge olarak görünür.
export default function CollectionPicture({ rows, isShadow }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = ref.current.getContext('2d');
    ctx.clearRect(0, 0, 32, 32);
    rows.forEach((row, y) => {
      for (const { 0: run, 1: letter, index } of row.matchAll(/([a-z])\1*/g)) {
        ctx.fillStyle = palette[isShadow ? 'k' : letter];
        ctx.fillRect(index, y, run.length, 1);
      }
    });
  }, [rows, isShadow]);

  return <canvas ref={ref} width="32" height="32" aria-hidden="true" />;
}
