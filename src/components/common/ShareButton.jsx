import { useState } from 'react';
import { shareCard } from '../../services/shareCard';

export default function ShareButton({ card }) {
  const [message, setMessage] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  async function handleShare() {
    setIsBusy(true);
    setMessage('');
    try {
      const outcome = await shareCard(card);
      if (outcome === 'downloaded') setMessage('Resim indirildi, istediğin yerde paylaşabilirsin.');
    } catch (err) {
      console.error(err);
      setMessage('Resim hazırlanamadı. Yeniden dene.');
    }
    setIsBusy(false);
  }

  return (
    <div className="share">
      <button onClick={handleShare} disabled={isBusy} className="pixel-box pixel-button is-wide">Paylaş</button>
      <p className="share-message" role="status">{message}</p>
    </div>
  );
}
