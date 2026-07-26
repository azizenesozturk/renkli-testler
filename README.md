# Renkli Testler 🎨

🔗 **Canlı Site:** [renkli-testler.vercel.app](https://renkli-testler.vercel.app/)

Google Gemini yapay zeka API'si ile **dinamik olarak** içerik üreten, eğlenceli kişilik testleri ve tahmin oyunu uygulaması.

## 🤖 Yapay Zeka Entegrasyonu (Projenin Kalbi)

Bu projenin temel amacı, **Google Gemini API**'sini gerçek zamanlı içerik üretimi için kullanmaktır. Sabit/önceden yazılmış sorular yerine, uygulama her istekte **anlık olarak yeni içerik üretir**:

### Nasıl Çalışıyor?

1. **Kullanıcı bir konu girer** (örn. "Ben gay mıyım", "Hangi hayvan ruh eşimdir")
2. **Gemini API'ye özel bir prompt gönderilir** — bu prompt, modelden belirli bir JSON formatında (profiller + sorular + puanlama ağırlıkları) veri üretmesini ister
3. **Gemini'nin ürettiği ham metin işlenir** — JSON olarak parse edilir, uygulama arayüzüne dönüştürülür
4. **Kullanıcı testi çözer** — her cevap, arka planda biriktirilen bir puanlama sistemine göre işlenir (kod tarafında hesaplanır, tekrar Gemini'ye sorulmaz — hız ve maliyet avantajı)
5. **Sonuç yine Gemini'ye gönderilir** — bu sefer sadece kullanıcının çıkan profiline göre kişiselleştirilmiş, doğal dilde bir yorum yazması istenir

### Kullanılan Gemini Fonksiyonları (`src/services/geminiService.js`)

| Fonksiyon | Görevi |
|---|---|
| `generateTestQuestions()` | Konuya göre profil + soru + şık + puanlama JSON'u üretir |
| `generateResultComment()` | Kullanıcının test sonucuna özel, doğal dilde yorum yazar |
| `generateRandomTopic()` | Rastgele, yaratıcı bir test konusu önerir |
| `generateGameWord()` | Tahmin oyunu için kelime + anlatım modu + yasaklı/yardımcı kelimeler üretir |
| `generateGameTopic()` | Tahmin oyunu için rastgele kategori önerir |

### Neden Bu Yaklaşım?

- **Sonsuz çeşitlilik**: Sabit bir soru bankası yerine, her konu için özgün içerik üretiliyor
- **Kişiselleştirme**: Sonuç yorumları şablon değil, gerçek zamanlı üretilen doğal metin
- **Maliyet kontrolü**: Puanlama gibi tekrarlayan/mekanik işler kod tarafında yapılıyor, Gemini sadece "yaratıcılık gerektiren" kısımlarda (soru üretme, yorum yazma) kullanılıyor
- **Rastgelelik kalitesi**: Oyun modundaki mod seçimi (sessiz/serbest/karma) bilinçli olarak Gemini'ye değil, koda bırakıldı — çünkü LLM'ler gerçek istatistiksel rastgelelikte tutarsız olabiliyor; `temperature` ve `topP` parametreleri de içerik çeşitliliğini artırmak için özellikle ayarlandı

## Diğer Özellikler

### 🧪 Kişilik Testleri
- Konu girme veya rastgele konu üretme
- Senaryo bazlı, 4 şıklı sorular
- Şık seçimini geri alma/değiştirme
- Firebase üzerinde geçmiş test kaydı ve silme

### 🎮 Tahmin Oyunu
- Grup halinde oynanan tabu/pandomim tarzı oyun
- 3 farklı anlatım modu: Sessiz, Serbest, Karma
- Otomatik rastgele oyuncu ataması (anlatan/tahmin eden, eşit olasılıklı)
- 60 saniyelik süre sınırı + ilerleme çubuğu
- Ceza sistemi (24 farklı görev)
- Oyun sonu kazanan ekranı

## Kullanılan Teknolojiler

- **React** (Vite) — arayüz
- **Google Gemini API** (`gemini-3.5-flash-lite`) — yapay zeka içerik üretimi
- **Firebase Firestore** — veri kaydetme (testler, geçmiş)

## Kurulum

```bash
npm install
```

Proje kök dizininde bir `.env` dosyası oluşturup Gemini API anahtarınızı ekleyin: