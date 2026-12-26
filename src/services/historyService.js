// Çözülen testler yalnızca bu cihazda (tarayıcıda) saklanır
const STORAGE_KEY = 'renkli-testler:gecmis';
const MAX_ITEMS = 50;

export function getTestHistory() {
  try {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(items) ? items : [];
  } catch (err) {
    console.error('Geçmiş okunamadı:', err);
    return [];
  }
}

// Kaydedemezse (gizli sekme, dolu depo) hata fırlatır
export function saveTestResult(topic, winnerLabel, percentage) {
  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    topic,
    winnerLabel,
    percentage,
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([item, ...getTestHistory()].slice(0, MAX_ITEMS)));
}

export function deleteTestResult(id) {
  const items = getTestHistory().filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  return items;
}
