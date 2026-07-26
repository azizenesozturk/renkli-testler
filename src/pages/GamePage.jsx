import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { generateGameWord, generateGameTopic } from '../services/geminiService';
import { getRandomPenalty } from '../data/penalties';
import Icon from '../components/common/Icon';

const ROUND_SECONDS = 60;

export default function GamePage() {
  const [players, setPlayers] = useState([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [gameStarted, setGameStarted] = useState(false);
  const [gameEnded, setGameEnded] = useState(false);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [guesserName, setGuesserName] = useState('');
  const [scores, setScores] = useState({});

  const [topic, setTopic] = useState('');
  const [wordData, setWordData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [roundResult, setRoundResult] = useState(null);
  const [penalty, setPenalty] = useState('');

  const timerRef = useRef(null);

  useEffect(() => {
    if (timerRunning && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timerRunning && timeLeft === 0) {
      handleTimeUp();
    }
    return () => clearTimeout(timerRef.current);
  }, [timerRunning, timeLeft]);

  function addPlayer() {
    if (!newPlayerName.trim()) return;
    setPlayers([...players, newPlayerName.trim()]);
    setScores((prev) => ({ ...prev, [newPlayerName.trim()]: 0 }));
    setNewPlayerName('');
  }

  function removePlayer(name) {
    setPlayers(players.filter((p) => p !== name));
  }

  function startGame() {
    if (players.length < 2) {
      setError('En az 2 oyuncu ekleyin');
      return;
    }
    setError('');
    setGameStarted(true);
    const firstAnlatanIndex = Math.floor(Math.random() * players.length);
    setCurrentPlayerIndex(firstAnlatanIndex);
    const candidates = players.filter((_, i) => i !== firstAnlatanIndex);
    setGuesserName(candidates[Math.floor(Math.random() * candidates.length)]);
  }

  async function handleGetWord() {
    if (!topic.trim()) {
      setError('Lütfen bir konu yazın');
      return;
    }
    setError('');
    setLoading(true);
    setWordData(null);
    setRoundResult(null);

    try {
      const data = await generateGameWord(topic);
      setWordData(data);
      setTimeLeft(ROUND_SECONDS);
      setTimerRunning(true);
    } catch (err) {
      console.error(err);
      setError('Kelime alınamadı: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRandomTopic() {
    setError('');
    setLoading(true);
    try {
      const randomTopic = await generateGameTopic();
      setTopic(randomTopic);
    } catch (err) {
      console.error(err);
      setError('Rastgele konu alınamadı: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleCorrectGuess() {
    setTimerRunning(false);
    setScores((prev) => ({ ...prev, [guesserName]: prev[guesserName] + 1 }));
    setRoundResult('won');
  }

  function handleTimeUp() {
    setTimerRunning(false);
    setPenalty(getRandomPenalty());
    setRoundResult('lost');
  }

  function handleGiveUp() {
    setTimerRunning(false);
    setPenalty(getRandomPenalty());
    setRoundResult('lost');
  }

  function pickRandomPlayerIndex() {
    return Math.floor(Math.random() * players.length);
  }

  function pickRandomGuesser(excludeIndex) {
    const candidates = players.filter((_, i) => i !== excludeIndex);
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function nextTurn() {
    const newAnlatanIndex = pickRandomPlayerIndex();
    setCurrentPlayerIndex(newAnlatanIndex);
    setGuesserName(pickRandomGuesser(newAnlatanIndex));
    setTopic('');
    setWordData(null);
    setRoundResult(null);
    setPenalty('');
  }

  function endGame() {
    setTimerRunning(false);
    setGameEnded(true);
  }

  function startNewGame() {
    setGameStarted(false);
    setGameEnded(false);
    setPlayers([]);
    setScores({});
    setTopic('');
    setWordData(null);
    setRoundResult(null);
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  // ------- OYUN BİTİŞ EKRANI -------
  if (gameEnded) {
    const sortedPlayers = [...players].sort((a, b) => scores[b] - scores[a]);
    const winner = sortedPlayers[0];
    const isTie = sortedPlayers.length > 1 && scores[sortedPlayers[0]] === scores[sortedPlayers[1]];

    return (
      <div className="container" style={{ textAlign: 'center' }}>
        <p style={{ color: colors.neonGreen, fontSize: '22px', fontWeight: 700, marginBottom: '16px' }}>
            Bildi! +1 puan
          </p>
        <h1 className="title" style={{ marginBottom: '6px' }}>
          {isTie ? 'Berabere!' : `${winner} Kazandı!`}
        </h1>
        <p className="subtitle" style={{ marginBottom: '30px' }}>
          Oyun sona erdi, işte son skorlar:
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
          {sortedPlayers.map((p, i) => (
            <div
              key={p}
              className="card"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderLeftColor: i === 0 && !isTie ? colors.neonGreen : colors.lilac,
              }}
            >
              <span style={{ color: colors.cream, fontWeight: i === 0 ? 700 : 400, fontSize: '16px' }}>
                {i === 0 && !isTie ? '🏆 ' : ''}{p}
              </span>
              <span style={{ color: colors.neonGreen, fontWeight: 700, fontSize: '18px' }}>
                {scores[p]}
              </span>
            </div>
          ))}
        </div>

        <button onClick={startNewGame} className="btn btn-primary" style={{ width: '100%' }}>
          Yeni Oyun Başlat
        </button>
      </div>
    );
  }

  // ------- OYUNCU EKLEME EKRANI -------
  if (!gameStarted) {
    return (
      <div className="container">
        <Link to="/" style={{ display: 'inline-flex', marginBottom: '20px' }}>
          <Icon name="back" color={colors.cream} size={28} />
        </Link>
        <h1 className="title" style={{ marginBottom: '6px' }}>Tahmin Oyunu</h1>
        <p className="subtitle" style={{ marginBottom: '24px' }}>
          Oyuncuları ekle, anlat, buldur, kazan
        </p>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
          <input
            type="text"
            className="input"
            style={{ flex: 1 }}
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
            placeholder="Oyuncu adı yaz"
          />
          <button className="btn btn-secondary" onClick={addPlayer}>
            Ekle
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
          {players.map((p) => (
            <div
              key={p}
              className="card"
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px' }}
            >
              <span style={{ color: colors.cream, fontSize: '15px' }}>{p}</span>
              <button onClick={() => removePlayer(p)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}>
                <Icon name="delete" color={colors.red} />
              </button>
            </div>
          ))}
        </div>

        {error && <p style={{ color: colors.red, marginBottom: '12px', fontSize: '14px' }}>{error}</p>}

        <button className="btn btn-primary" style={{ width: '100%' }} onClick={startGame}>
          Oyunu Başlat
        </button>
      </div>
    );
  }

  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="container">
      {/* Skor tablosu */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          {players.map((p) => (
            <span
              key={p}
              style={{
                color: p === currentPlayer ? colors.neonGreen : colors.lightBlue,
                fontWeight: p === currentPlayer ? 700 : 400,
                fontSize: '14px',
              }}
            >
              {p}: {scores[p]}
            </span>
          ))}
        </div>
        <button onClick={endGame} className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '13px' }}>
          Oyunu Bitir
        </button>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <p style={{ color: colors.cream, fontSize: '16px' }}>
          Anlatan: <strong style={{ color: colors.neonGreen }}>{currentPlayer}</strong>
        </p>
        <p style={{ color: colors.cream, fontSize: '16px' }}>
          Tahmin eden: <strong style={{ color: '#FCA019' }}>{guesserName}</strong>
        </p>
      </div>

      {/* Konu girme */}
      {!wordData && (
        <>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
            <input
              type="text"
              className="input"
              style={{ flex: 1 }}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Tahmin edilecek kelimenin konusunu gir"
            />
            <button onClick={handleRandomTopic} className="btn btn-secondary" title="Rastgele konu" style={{ padding: '14px' }}>
              <Icon name="random" color="#F3701E" />
            </button>
          </div>
          <button
            onClick={handleGetWord}
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            {loading ? 'Kelime hazırlanıyor...' : 'Kelimeyi Getir'}
          </button>
          {error && <p style={{ color: colors.red, marginTop: '12px', fontSize: '14px' }}>{error}</p>}
        </>
      )}

      {/* Kelime kartı + sayaç */}
      {wordData && roundResult === null && (
        <div className="card static" style={{ border: `2px solid ${colors.lilac}`, padding: '28px 24px' }}>
          {/* Mod rozeti */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '18px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: 'rgba(255,255,255,0.08)',
                color: colors.lightBlue,
                padding: '6px 16px',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
              }}
            >
              {wordData.mode === 'sessiz' ? '🔇 Sessiz Anlat' : wordData.mode === 'serbest' ? '🗣️ Serbest Anlat' : '🔀 Karma Mod'}
            </span>
          </div>

          {/* Kelime */}
          <h2
            style={{
              textAlign: 'center',
              color: colors.cream,
              fontSize: '34px',
              marginBottom: '20px',
              fontWeight: 800,
              letterSpacing: '-0.5px',
            }}
          >
            {wordData.word}
          </h2>

          {/* Yasaklı kelimeler */}
          {wordData.mode === 'serbest' && wordData.forbiddenWords?.length > 0 && (
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
              <p style={{ color: colors.lightBlue, fontSize: '11px', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Yasaklı Kelimeler
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
                {wordData.forbiddenWords.map((w, i) => (
                  <span
                    key={i}
                    style={{
                      backgroundColor: colors.red,
                      color: colors.cream,
                      padding: '6px 14px',
                      borderRadius: '10px',
                      fontSize: '13px',
                      fontWeight: 600,
                    }}
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Karma mod yardımcı kelimeler */}
          {wordData.mode === 'karma' && wordData.hintWords?.length > 0 && (
            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
              <p style={{ color: colors.lightBlue, fontSize: '11px', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Yardımcı Kelimeler
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
                {wordData.hintWords.map((h, i) => (
                  <span
                    key={i}
                    style={{
                      backgroundColor: h.mode === 'sessiz' ? 'rgba(255,255,255,0.06)' : colors.red,
                      border: h.mode === 'sessiz' ? `1px solid ${colors.lightBlue}` : 'none',
                      color: colors.cream,
                      padding: '6px 14px',
                      borderRadius: '10px',
                      fontSize: '13px',
                      fontWeight: 600,
                    }}
                  >
                    {h.mode === 'sessiz' ? '🔇' : '🗣️'} {h.text}
                  </span>
                ))}
              </div>
            </div>
          )}

          
          {/* Sayaç */}
          <div style={{ marginBottom: '24px' }}>
            <p
              style={{
                textAlign: 'center',
                fontSize: '52px',
                fontWeight: 800,
                fontFamily: 'monospace',
                color: timeLeft <= 10 ? colors.red : colors.cream,
                marginBottom: '10px',
              }}
            >
              {formatTime(timeLeft)}
            </p>
            <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${(timeLeft / ROUND_SECONDS) * 100}%`,
                  height: '100%',
                  backgroundColor: timeLeft <= 10 ? colors.red : colors.lilac,
                  borderRadius: '4px',
                  transition: 'width 1s linear, background-color 0.3s ease',
                }}
              />
            </div>
          </div>

          {/* Butonlar */}
          <button onClick={handleCorrectGuess} className="btn btn-primary" style={{ width: '100%', marginBottom: '10px' }}>
            Bildi!
          </button>
          <button onClick={handleGiveUp} className="btn btn-secondary" style={{ width: '100%' }}>
            Pes Et
          </button>
        </div>
      )}

      {/* Sonuç: kazandı */}
      {roundResult === 'won' && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ color: colors.neonGreen, fontSize: '22px', fontWeight: 700, marginBottom: '16px' }}>
            {guesserName} 1 puan kazandı!
          </p>
          <button onClick={nextTurn} className="btn btn-primary" style={{ width: '100%' }}>
            Sıradaki Oyuncu
          </button>
        </div>
      )}

      {/* Sonuç: süre doldu / ceza */}
      {roundResult === 'lost' && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ color: colors.red, fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>
            ⏰ Süre doldu!
          </p>
          <p style={{ color: colors.cream, fontSize: '16px', marginBottom: '20px' }}>
            Ceza: <strong>{penalty}</strong>
          </p>
          <button onClick={nextTurn} className="btn btn-primary" style={{ width: '100%' }}>
            Cezayı Yaptım, Devam Et
          </button>
        </div>
      )}
    </div>
  );
}