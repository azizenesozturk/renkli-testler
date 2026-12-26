// Surat okuyucunun dosyalarını indirir ve yüzdeyi söyler.
// Toplam süre sınırı yoktur; indirme yalnızca STALL_SECONDS boyunca hiç ilerlemezse durur.
const STALL_SECONDS = 20;

// problem: 'offline' internet yetmedi, 'missing' dosya sunucuda bulunamadı
function downloadError(problem, message) {
  return Object.assign(new Error(message), { problem });
}

async function downloadFile({ url, size }, signal, onChunk) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw downloadError('missing', `${url} indirilemedi: ${response.status}`);

  const bytes = new Uint8Array(size);
  const reader = response.body.getReader();
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (received + value.length > size) throw downloadError('missing', `${url} beklenenden büyük`);
    bytes.set(value, received);
    received += value.length;
    onChunk(received / size);
  }
  if (received !== size) throw downloadError('offline', `${url} yarım kaldı`);
  return bytes;
}

function loadScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`${url} indirilemedi`));
    document.head.append(script);
  });
}

// files: [{ url, size }] (size açılmış boyuttur), scriptUrl: okuyucunun başlatma betiği.
// Geriye dosyaların içeriğini ve kütüphaneyi verir.
export async function downloadReader({ files, scriptUrl, importLibrary, onProgress }) {
  const controller = new AbortController();
  const parts = files.map(() => 0);
  let idleSeconds = 0;
  let timer;

  const stalled = new Promise((_, reject) => {
    timer = setInterval(() => {
      // Fotoğraf seçerken sayfa arka planda durabilir, o süre sayılmaz
      idleSeconds = document.hidden ? 0 : idleSeconds + 1;
      if (idleSeconds >= STALL_SECONDS) reject(downloadError('offline', `${STALL_SECONDS} saniye hiç ilerlemedi`));
    }, 1000);
  });

  onProgress(0);
  try {
    const downloads = files.map((file, i) =>
      downloadFile(file, controller.signal, (part) => {
        idleSeconds = 0;
        parts[i] = part;
        onProgress(Math.floor((parts.reduce((sum, item) => sum + item, 0) / parts.length) * 100));
      })
    );
    const [library, , ...contents] = await Promise.race([
      Promise.all([importLibrary(), loadScript(scriptUrl), ...downloads]),
      stalled,
    ]);
    return { library, contents };
  } catch (err) {
    controller.abort();
    // Bağlantı koptuğunda tarayıcı kendi hatasını verir, o da internet sorunudur
    throw err.problem ? err : Object.assign(err, { problem: 'offline' });
  } finally {
    clearInterval(timer);
    onProgress(null);
  }
}
