# İçerik nasıl düzeltilir?

Dosyaları herhangi bir metin düzenleyiciyle aç, yazıyı değiştir, kaydet. Sonra `npm run kontrol` yaz: hata varsa dosyayı ve satırı söyler.

## Test (`testler/`)

- `# ` testin adı, `### ` sonuç adı ya da soru.
- Sonucun altındaki yazı, o sonucun yorumudur.
- Sonucun altındaki `simge:` satırı o sonucun kendi resmini seçer, dokunma. Satır yoksa testin resmi çıkar.
- Şık satırı: `- Sonuç adı: şık yazısı`. Baştaki ad ekranda görünmez, puanın kime gideceğini söyler.
- Bir sonucun adını değiştirirsen şıkların başındaki adı da değiştir.
- Sonuç adında iki nokta (`:`) kullanma.
- **Şıklar bir insanın gerçekten yapacağı ya da söyleyeceği şey olsun, sonuçtaki eşyanın ağzından konuşmasın.** Sonuç yorumunda eşya gibi konuşmak serbest.
  - Yanlış: "Dolaptan herkesin üstüne düştüm."
  - Doğru: "Bir çekmeceyi düzelteyim dedim, üç saat oldu."
- Şıkların sırası önemli değil, site her seferinde karıştırır.

## Kelime listesi (`kelimeler/`)

- `# ` konunun adı.
- Kelime satırı: `Kelime: ipucu, ipucu, ipucu`. İpuçları "Serbest Anlat"ta yasaklı, "Karma Mod"da yardımcı kelime olur.

Dosya adının başındaki sayı sırayı belirler. Adın geri kalanı testin adresidir, değişirse eski bağlantılar çalışmaz.
