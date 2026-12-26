// Surat yaparak bulunan karakterler ve ülkeler yalnızca bu cihazda (tarayıcıda) saklanır.
// Kaydedilen tek şey bulunanların kısa adıdır, bulunma sırasıyla. İki oyunun koleksiyonu ayrı durur.
const STORAGE_KEYS = {
  karakter: 'renkli-testler:koleksiyon',
  ulke: 'renkli-testler:ulke-koleksiyonu',
};

// Yalnızca listede olanları sayar.
export function getFound(game, items) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS[game]));
    return Array.isArray(saved) ? [...new Set(saved)].filter((id) => items.some((item) => item.id === id)) : [];
  } catch (err) {
    console.error('Koleksiyon okunamadı:', err);
    return [];
  }
}

// Kaydedemezse (gizli sekme, dolu depo) hata fırlatır
export function saveFound(game, found) {
  localStorage.setItem(STORAGE_KEYS[game], JSON.stringify(found));
}
