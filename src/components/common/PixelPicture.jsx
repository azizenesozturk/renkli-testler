import { palette, pictures } from '../../data/pictures';

// Yan yana aynı renkteki kareleri tek dikdörtgen yapar
function toRects(rows) {
  return rows.flatMap((row, y) =>
    [...row.matchAll(/([a-z])\1*/g)].map((run) => ({ x: run.index, y, width: run[0].length, fill: palette[run[1]] }))
  );
}

// Süs resmidir, adı yanında yazdığı için ekran okuyucudan gizlenir. Büyüyünce bulanıklaşmaz.
// "name" pictures.js içindeki bir resmi seçer; başka bir çizim için doğrudan "rows" verilir.
export default function PixelPicture({ name, rows = pictures[name].rows, className }) {
  return (
    <svg className={className} viewBox={`0 0 ${rows.length} ${rows.length}`} shapeRendering="crispEdges" aria-hidden="true">
      {toRects(rows).map((rect) => (
        <rect key={`${rect.x}-${rect.y}`} height="1" {...rect} />
      ))}
    </svg>
  );
}
