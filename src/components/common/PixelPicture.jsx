import { palette, pictures } from '../../data/pictures';

// Aynı renkteki bütün kareleri tek çizgide toplar: 100 resimlik koleksiyon telefonda takılmasın
function toPaths(rows) {
  const paths = {};
  rows.forEach((row, y) => {
    for (const { 0: run, 1: letter, index } of row.matchAll(/([a-z])\1*/g)) {
      paths[letter] = `${paths[letter] ?? ''}M${index} ${y}h${run.length}v1h-${run.length}z`;
    }
  });
  return Object.entries(paths);
}

// Süs resmidir, adı yanında yazdığı için ekran okuyucudan gizlenir. Büyüyünce bulanıklaşmaz.
// "name" pictures.js içindeki bir resmi seçer; başka bir çizim için doğrudan "rows" verilir.
export default function PixelPicture({ name, rows = pictures[name].rows, className }) {
  return (
    <svg className={className} viewBox={`0 0 ${rows.length} ${rows.length}`} shapeRendering="crispEdges" aria-hidden="true">
      {toPaths(rows).map(([letter, d]) => <path key={letter} d={d} fill={palette[letter]} />)}
    </svg>
  );
}
