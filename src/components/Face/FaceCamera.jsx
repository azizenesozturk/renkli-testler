import { useEffect, useRef, useState } from 'react';
import { cameraMessage, collectFrames, openCamera, stopCamera, wait } from '../../services/faceCamera';
import { loadFaceReader } from '../../services/faceReader';
import { findStrongest, medianOf } from '../../services/faceRules';

// Ekrana gelince başlar: okuyucu iner, kamera açılır, normal duruş ve surat okunur, kamera kapanır.
// Sonunda onFound(karakter) ya da onProblem({ message }) / onProblem({ problem }) çağrılır.
export default function FaceCamera({ onFound, onProblem, onCancel }) {
  const videoRef = useRef(null);
  const [text, setText] = useState('Surat okuyucu açılıyor…');
  const [isLive, setIsLive] = useState(false);
  // Yalnızca açılışta kullanılır, sonraki çizimler okumayı yeniden başlatmasın
  const handlers = useRef({ onFound, onProblem });

  useEffect(() => {
    let isActive = true;
    let stream = null;

    function close() {
      isActive = false;
      stopCamera(stream);
    }

    function fail(problem) {
      if (!isActive) return;
      close();
      handlers.current.onProblem(problem);
    }

    async function run() {
      // Önce okuyucu iner: indirme sürerken kamera boşuna açık kalmasın
      const reader = await loadFaceReader('VIDEO', (percent) => {
        if (isActive) setText(percent === null ? 'Surat okuyucu açılıyor…' : `Surat okuyucu iniyor, %${percent}`);
      });
      if (!isActive) return;

      setText('Kameraya izin ver');
      stream = await openCamera();
      // İzin beklerken vazgeçildiyse kamera açık kalmasın
      if (!isActive) return stopCamera(stream);
      const video = videoRef.current;
      video.srcObject = stream;
      await video.play();
      if (!isActive) return;
      setIsLive(true);

      setText('Normal dur, kameraya bak');
      await wait(1500);
      if (!isActive) return;
      const neutral = await collectFrames(reader, video, 1000);
      if (neutral.problem) return fail({ message: neutral.problem });

      for (const count of [3, 2, 1]) {
        if (!isActive) return;
        setText(`Suratını hazırla: ${count}`);
        await wait(900);
      }
      if (!isActive) return;
      setText('Yap ve tut!');
      await wait(300);
      if (!isActive) return;
      const face = await collectFrames(reader, video, 1500);
      if (face.problem) return fail({ message: face.problem });
      if (!isActive) return;

      close();
      handlers.current.onFound(findStrongest(medianOf(neutral.frames), face.frames));
    }

    function handleHide() {
      if (document.hidden && stream) fail({ message: 'Sayfadan ayrılınca kamera kapandı. Yeniden dene.' });
    }

    document.addEventListener('visibilitychange', handleHide);
    run().catch((err) => {
      console.error('Kamerayla okunamadı:', err);
      const message = cameraMessage(err);
      fail(message ? { message } : { problem: err.problem ?? 'reader' });
    });

    return () => {
      document.removeEventListener('visibilitychange', handleHide);
      close();
    };
  }, []);

  return (
    <div className="face-camera">
      <h1 className="screen-title" role="status">{text}</h1>
      <video ref={videoRef} muted playsInline hidden={!isLive} className="measure-video" />
      <p className="screen-lead">Görüntün telefonundan çıkmaz.</p>
      <button onClick={onCancel} className="pixel-box pixel-button is-dark is-wide">Vazgeç</button>
    </div>
  );
}
