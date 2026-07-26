const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${API_KEY}`;

// Gemini'ye konuya göre test soruları ürettirir
export async function generateTestQuestions(topic, questionCount = 8) {
  const prompt = `
Konu: "${topic}"

Bu konu için bir kişilik testi hazırla. Şunları JSON formatında üret, başka hiçbir açıklama ekleme:

{
  "profiles": [
    { "id": "profil_id", "label": "Görünen İsim" }
  ],
  "questions": [
    {
      "question": "Soru metni",
      "options": [
        { "text": "Şık metni", "weights": { "profil_id": 2 } }
      ]
    }
  ]
}

Kurallar:
- 3-4 farklı profil oluştur
- ${questionCount} soru üret
- Her sorunun 4 şıkkı olsun
- Her şık, ilgili olduğu profil(ler)e 0-2 arası puan versin
- Sorular senaryo bazlı ve eğlenceli olsun
- Sadece geçerli JSON döndür, başka metin ekleme
`;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  const data = await response.json();

  const rawText = data.candidates[0].content.parts[0].text;

  // Gemini bazen ```json ile sarmalıyor, temizleyelim
  const cleanText = rawText.replace(/```json|```/g, '').trim();

  return JSON.parse(cleanText);
}

// Sonuç için Gemini'den kısa yorum ister
export async function generateResultComment(topic, winnerProfile, percentage) {
  const prompt = `
Konu: "${topic}"
Kullanıcının sonucu: "${winnerProfile}" profiline %${percentage} yakın çıktı.

Bu sonuç için kişiselleştirilmiş, eğlenceli, 2-3 cümlelik bir yorum yaz.
Kesin yargılarda bulunma, yumuşak bir dil kullan.
Sadece yorum metnini döndür, başka açıklama ekleme.
`;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  const data = await response.json();
  return data.candidates[0].content.parts[0].text.trim();
}

export async function generateRandomTopic() {
  const seedWords = ['renkler', 'hayvanlar', 'mevsimler', 'yemekler', 'müzik', 'seyahat', 'geçmiş', 'gelecek', 'doğa', 'şehirler', 'duygular', 'rüyalar'];
  const randomSeed = seedWords[Math.floor(Math.random() * seedWords.length)];

  const prompt = `
Eğlenceli, YARATICI ve SIRA DIŞI bir kişilik testi konusu öner.
İlham kaynağı olarak şu temayı kullanabilirsin: "${randomSeed}" (zorunlu değil, sadece esinlen).
Klasik/beklenen konulardan kaçın, özgün bir başlık üret.
Sadece konu başlığını yaz, başka hiçbir şey ekleme. Tırnak işareti kullanma.
`;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 1.5,
        topP: 0.98,
      },
    }),
  });

  const data = await response.json();
  return data.candidates[0].content.parts[0].text.trim();
}

// Tahmin oyunu için kelime + mod + yardımcı/yasaklı kelimeler üretir
export async function generateGameWord(topic) {
  // Modu biz seçiyoruz (gerçek rastgelelik için), Gemini'ye sormuyoruz
  const modes = ['sessiz', 'serbest', 'karma'];
  const chosenMode = modes[Math.floor(Math.random() * modes.length)];

  let modeInstructions = '';
  if (chosenMode === 'serbest') {
    modeInstructions = `
"mode": "serbest",
"forbiddenWords": ["kelimeyi çağrıştıran 3-5 yasaklı kelime"],
"hintWords": []
`;
  } else if (chosenMode === 'sessiz') {
    modeInstructions = `
"mode": "sessiz",
"forbiddenWords": [],
"hintWords": []
`;
  } else {
    modeInstructions = `
"mode": "karma",
"forbiddenWords": [],
"hintWords": [
  { "text": "yardımcı kelime 1", "mode": "sessiz" },
  { "text": "yardımcı kelime 2", "mode": "serbest" },
  { "text": "yardımcı kelime 3", "mode": "sessiz" },
  { "text": "yardımcı kelime 4", "mode": "serbest" }
]
`;
  }

  const prompt = `
Konu: "${topic}"

Bu konuyla ilgili bir "tabu/tahmin oyunu" kelimesi üret. JSON formatında dön, başka hiçbir açıklama ekleme:

{
  "word": "Hedef kelime",
  ${modeInstructions}
}

Sadece geçerli JSON döndür, başka metin ekleme. "mode" alanını değiştirme, tam olarak "${chosenMode}" olarak bırak.
`;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 1.3,
        topP: 0.95,
      },
    }),
  });

  const data = await response.json();

  if (data.error) {
    if (data.error.code === 429) {
      throw new Error('Çok fazla istek gönderildi, lütfen birkaç dakika bekleyip tekrar deneyin.');
    }
    throw new Error(data.error.message || 'Bilinmeyen bir hata oluştu.');
  }

  const rawText = data.candidates[0].content.parts[0].text;
  const cleanText = rawText.replace(/```json|```/g, '').trim();
  const result = JSON.parse(cleanText);

  result.mode = chosenMode;

  return result;
}

export async function generateGameTopic() {
  const seedWords = ['spor', 'tarih', 'bilim', 'sanat', 'teknoloji', 'doğa', 'müzik', 'yemek', 'meslekler', 'hayvanlar', 'objeler', 'duygular'];
  const randomSeed = seedWords[Math.floor(Math.random() * seedWords.length)];

  const prompt = `
Bir tahmin/tabu oyunu için eğlenceli ve ÖZGÜN bir kategori/konu öner.
İlham kaynağı olarak şu temayı kullanabilirsin: "${randomSeed}" (zorunlu değil, sadece esinlen).
Klasik/tekrar eden kategorilerden kaçın.
Sadece konu ismini yaz, başka hiçbir şey ekleme. Tırnak işareti kullanma.
`;

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 1.5,
        topP: 0.98,
      },
    }),
  });

  const data = await response.json();
  return data.candidates[0].content.parts[0].text.trim();
}