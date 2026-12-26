import { palette, pictures } from '../../data/pictures';

// Yan yana aynı renkteki kareleri tek dikdörtgen yapar
function toRects(rows) {
  return rows.flatMap((row, y) =>
    [...row.matchAll(/([a-z])\1*/g)].map((run) => ({ x: run.index, y, width: run[0].length, fill: palette[run[1]] }))
  );
}

// Süs resmidir, adı yanında yazdığı için ekran okuyucudan gizlenir. Büyüyünce bulanıklaşmaz.
export default function PixelPicture({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
      {toRects(pictures[name].rows).map((rect) => (
        <rect key={`${rect.x}-${rect.y}`} height="1" {...rect} />
      ))}
    </svg>
  );
}
