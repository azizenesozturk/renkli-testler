# Renkli Testler 🎨

🔗 **Canlı Site:** [renkli-testler.vercel.app](https://renkli-testler.vercel.app/)

Eğlenceli kişilik testleri ve grupça oynanan bir tahmin oyunu. Bütün içerik hazır gelir; hesap, sunucu ya da anahtar gerekmez.

## Özellikler

### 🧪 Kişilik Testleri
- 12 hazır test: 8 soru, 6 sonuç, her sonuca komik bir yorum
- Şıklar her seferinde karışır
- "Rastgele Test" ile sürpriz bir test
- Geçmiş sonuçlar yalnızca cihazda (tarayıcıda) saklanır ve silinebilir

### 🎮 Tahmin Oyunu
- 10 konu, 400 kelime; aynı oyunda kelime tekrar etmez
- 3 anlatım modu: Sessiz, Serbest, Karma
- Anlatan ve tahmin eden her turda sırayla değişir
- 60 saniyelik süre, 24 farklı ceza

## İçeriği düzenlemek

Testler `icerik/testler/`, kelimeler `icerik/kelimeler/` klasöründedir. Biçimi `icerik/OKU-BENI.md` anlatır.

```bash
npm run kontrol
```

Bu komut yazım hatalarını, sonucu ele veren şıkları ve sonuçların dengeli dağılıp dağılmadığını denetler.

## Kurulum

```bash
npm install
npm run dev
```

**Teknolojiler:** React, Vite, React Router
