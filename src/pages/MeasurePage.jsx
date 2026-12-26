import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { characters } from '../data/characters';
import { loadFaceReader, readFrame } from '../services/faceReader';
import { findCharacter, medianOf } from '../services/faceRules';
import Icon from '../components/common/Icon';
import PixelPicture from '../components/common/PixelPicture';

// Surat okuma ölçümü. Yalnızca yerelde açılır (vite.config.js içindeki OLCUM ayarı).
// Kaydedilen tek şey sayılardır; görüntü ekranda gösterilir, saklanmaz.
const TRIES = 3;
const STORAGE_KEY = 'renkli-testler:surat-olcum';
const instructions = {
  kikir: 'Dişlerin görünecek kadar kocaman gül.',
  hoot: 'Ağzını kocaman aç, şaşır.',
  homur: 'Kaşlarını sertçe çat.',
  pirpir: 'Tek gözünü kırp ve öyle tut.',
  horul: 'İki gözünü de kapat. İkinci bip sesinde aç.',
  lupur: 'Dudaklarını öpücük verir gibi büz.',
  vak: 'Ağzın kapalıyken kaşlarını yukarı kaldır.',
  tursu: 'Ağzının iki kenarını aşağı sarkıt.',
  pispis: 'Kokudan kaçar gibi başını hafifçe yana çevir.',
  yamuk: 'Ağzını bir yana kaydır, başın düz dursun.',
  cakil: 'Çeneni yukarı kaldır.',
  tas: 'Hiçbir şey yapma, boş boş bak.',
};
const cameraErrors = {
  NotAllowedError: 'Kameraya izin verilmedi. Adres çubuğundaki kamera simgesinden izin ver.',
  NotFoundError: 'Bu bilgisayarda kamera bulunamadı.',
  NotReadableError: 'Kamera şu an başka bir programda açık. Onu kapatıp yeniden dene.',
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const nameOf = (id) => characters.find((item) => item.id === id).name;
const round = (values) => Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value.toFixed(3))]));

function beep(audio, frequency) {
  const tone = audio.createOscillator();
  tone.frequency.value = frequency;
  tone.connect(audio.destination);
  tone.start();
  tone.stop(audio.currentTime + 0.15);
}

// Belirtilen süre boyunca kareleri okur. Yüz yoksa ya da birden çoksa sebebini döner.
async function collect(reader, video, ms) {
  const frames = [];
  const counts = { none: 0, many: 0 };
  const end = performance.now() + ms;
  while (performance.now() < end) {
    const { faces, values } = readFrame(reader, video);
    if (faces === 1) frames.push(values);
    else counts[faces === 0 ? 'none' : 'many'] += 1;
    await new Promise(requestAnimationFrame);
  }
  if (counts.many > frames.length) return { problem: 'Birden fazla yüz görünüyor, yalnız sen kal.' };
  if (frames.length < 3 || counts.none > frames.length) return { problem: 'Yüzün görünmüyor. Işığa dön, kameraya yaklaş.' };
  return { values: round(medianOf(frames)), frames: frames.length };
}

export default function MeasurePage() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const audioRef = useRef(null);
  const continueRef = useRef(null);
  const [step, setStep] = useState({ phase: 'start' });
  const [records, setRecords] = useState([]);

  function closeCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    audioRef.current?.close();
    audioRef.current = null;
  }

  // Sayfadan çıkınca kamera kapanır
  useEffect(() => closeCamera, []);

  async function measureOnce(reader, character, tryNumber) {
    const show = (phase, extra) => setStep({ phase, character, tryNumber, ...extra });
    const video = videoRef.current;

    show('neutral');
    await wait(1500);
    if (!streamRef.current) return null;
    const neutral = await collect(reader, video, 1000);
    if (neutral.problem) return neutral;

    for (const count of [3, 2, 1]) {
      show('count', { count });
      await wait(800);
      if (!streamRef.current) return null;
    }
    show('hold');
    await wait(300);
    if (!streamRef.current) return null;
    beep(audioRef.current, 880);
    const face = await collect(reader, video, 1000);
    if (!streamRef.current) return null;
    beep(audioRef.current, 440);
    if (face.problem) return face;
    return {
      record: {
        wanted: character.id,
        found: findCharacter(neutral.values, face.values),
        frames: [neutral.frames, face.frames],
        neutral: neutral.values,
        face: face.values,
      },
    };
  }

  async function handleStart() {
    setRecords([]);
    setStep({ phase: 'loading' });
    try {
      // Kamera izni yalnızca bu düğmeye basınca istenir
      streamRef.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 640, height: 480 } });
      audioRef.current = new AudioContext();
      videoRef.current.srcObject = streamRef.current;
      await videoRef.current.play();
      const reader = await loadFaceReader('VIDEO', (percent) => setStep({ phase: 'loading', percent }));

      const done = [];
      for (const character of characters) {
        setStep({ phase: 'ready', character });
        await new Promise((resolve) => {
          continueRef.current = resolve;
        });
        for (let tryNumber = 1; tryNumber <= TRIES; ) {
          const result = await measureOnce(reader, character, tryNumber);
          if (!result) return;
          if (result.problem) {
            setStep({ phase: 'problem', character, tryNumber, message: result.problem });
            await wait(2500);
            if (!streamRef.current) return;
            continue;
          }
          done.push(result.record);
          setRecords([...done]);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
          tryNumber += 1;
        }
      }
      handleFinish();
    } catch (err) {
      console.error(err);
      closeCamera();
      setStep({ phase: 'error', message: cameraErrors[err.name] ?? `Surat okuyucu açılamadı: ${err.message}` });
    }
  }

  function handleFinish() {
    closeCamera();
    setStep({ phase: 'done' });
  }

  function handleDownload() {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(records)], { type: 'application/json' }));
    link.download = 'surat-olcum.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  const { phase, character, tryNumber, count, message } = step;
  const isRunning = !['start', 'done', 'error'].includes(phase);
  const title = {
    loading: step.percent == null ? 'Kamera ve surat okuyucu açılıyor…' : `Surat okuyucu iniyor, %${step.percent}`,
    ready: 'Sıradaki surat',
    neutral: 'Normal dur, kameraya bak',
    count: `Hazırlan: ${count}`,
    hold: 'Şimdi yap ve tut!',
    problem: message,
  }[phase];

  return (
    <div className="page is-narrow" style={{ '--color': character?.color ?? colors.cream }}>
      <Link to="/surat-yap" aria-label="Surat Yap'a dön" className="back-link">
        <Icon name="back" color={colors.cream} size={28} />
      </Link>
      <h1 className="screen-title">Surat ölçümü</h1>

      {(phase === 'start' || phase === 'error') && (
        <>
          <p className="screen-lead">
            12 suratı sırayla, her birini 3 kez yapacaksın. Yaklaşık 5 dakika sürer. Sesin açık olsun.
            Fotoğrafın bilgisayarından çıkmaz, yalnızca sayılar kaydedilir.
          </p>
          {message && <p className="error-text" role="alert">{message}</p>}
          <button onClick={handleStart} className="pixel-box pixel-button is-wide">Kamerayı aç ve başla</button>
        </>
      )}

      <div className="measure-stage" hidden={!isRunning}>
        <video ref={videoRef} muted playsInline className="measure-video" />
        {isRunning && (
          <div className="pixel-box measure-panel" aria-live="polite">
            <h2 className="panel-title">{title}</h2>
            {character && (
              <>
                <PixelPicture rows={character.rows} className="measure-picture" />
                <p className="panel-text"><strong>{character.name}:</strong> {instructions[character.id]}</p>
              </>
            )}
            {phase === 'ready' && (
              <button onClick={() => continueRef.current()} className="pixel-box pixel-button is-quiet is-wide">Hazırım</button>
            )}
            {tryNumber && <p>Deneme {tryNumber} / {TRIES}</p>}
          </div>
        )}
      </div>
      {isRunning && phase !== 'loading' && (
        <button onClick={handleFinish} className="end-button">Ölçümü bitir</button>
      )}

      {phase === 'done' && (
        <>
          <p className="screen-lead">Bitti, kamera kapandı. Sayıları indirip bana "ölçüm bitti" yaz.</p>
          <button onClick={handleDownload} disabled={records.length === 0} className="pixel-box pixel-button is-wide">
            Sayıları indir
          </button>
          <table className="measure-table">
            <thead><tr><th>Surat</th><th>Doğru</th><th>Karıştığı</th></tr></thead>
            <tbody>
              {characters.map((item) => {
                const tries = records.filter((record) => record.wanted === item.id);
                const wrong = tries.filter((record) => record.found !== item.id).map((record) => nameOf(record.found));
                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{tries.length ? `${tries.length - wrong.length} / ${tries.length}` : 'Yapılmadı'}</td>
                    <td>{wrong.join(', ') || '-'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
