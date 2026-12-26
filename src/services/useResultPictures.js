import { useEffect, useState } from 'react';

// Sonuç resimleri ana sayfayı yavaşlatmasın diye ayrı dosyadır, yalnızca test ya da geçmiş açılınca iner.
// İnerken null, inemezse boş nesne döner.
export function useResultPictures() {
  const [pictures, setPictures] = useState(null);

  useEffect(() => {
    let isActive = true;
    import('../data/resultPictures')
      .then((module) => isActive && setPictures(module.resultPictures))
      .catch((err) => {
        console.error('Sonuç resimleri inemedi, testin resmi gösteriliyor:', err);
        if (isActive) setPictures({});
      });
    return () => {
      isActive = false;
    };
  }, []);

  return pictures;
}
