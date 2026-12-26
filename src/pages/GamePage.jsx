import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { wordLists } from '../services/content';
import { drawWord, pick, unusedWords } from '../services/words';
import { getRandomPenalty } from '../data/penalties';
import { withDative } from '../services/turkish';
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

  const [usedWords, setUsedWords] = useState([]);
  const [wordData, setWordData] = useState(null);
  const [wordVisible, setWordVisible] = useState(false);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [roundResult, setRoundResult] = useState(null);
  const [penalty, setPenalty] = useState('');

  const timerRef = useRef(null);
  const openTopics = wordLists.filter((list) => unusedWords(list, usedWords).length > 0);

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
    if (players.length + 1 >= 2) setError('');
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

  function handlePickTopic(wordList) {
    const data = drawWord(wordList, usedWords);
    if (!data) return;
    // Aynı oyunda aynı kelime bir daha çıkmasın
    setUsedWords([...usedWords, data.word]);
    setWordVisible(false);
    setRoundResult(null);
    setWordData(data);
  }

  function handleRandomTopic() {
    handlePickTopic(pick(openTopics));
  }

  // Süre, kelime görününce başlar
  function handleShowWord() {
    setWordVisible(true);
    setTimeLeft(ROUND_SECONDS);
    setTimerRunning(true);
  }

  function handleCorrectGuess() {
    setTimerRunning(false);
    setScores((prev) => ({ ...prev, [guesserName]: prev[guesserName] + 1 }));
    setRoundResult('won');
  }

  function handleTimeUp() {
    setTimerRunning(false);
    setPenalty(getRandomPenalty());
    setRoundResult('timeUp');
  }

  function handleGiveUp() {
    setTimerRunning(false);
    setPenalty(getRandomPenalty());
    setRoundResult('gaveUp');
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
    setUsedWords([]);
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
        <Link to="/" aria-label="Ana sayfaya dön" style={{ display: 'inline-flex', marginBottom: '20px' }}>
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
              <button
                onClick={() => removePlayer(p)}
                aria-label={`${p} oyuncusunu sil`}
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', padding: '8px', color: colors.pink, fontSize: '14px', fontWeight: 600 }}
              >
                <Icon name="delete" color={colors.pink} />
                Sil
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

      {/* Konu seçme */}
      {!wordData && openTopics.length > 0 && (
        <>
          <h2 style={{ color: colors.cream, fontSize: '18px', marginBottom: '14px' }}>Bir konu seç</h2>
          <button onClick={handleRandomTopic} className="btn btn-primary" style={{ width: '100%', marginBottom: '12px' }}>
            <Icon name="random" />
            Rastgele konu
          </button>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {wordLists.map((list) => (
              <button
                key={list.id}
                onClick={() => handlePickTopic(list)}
                disabled={!openTopics.includes(list)}
                className="btn btn-secondary"
              >
                {list.topic}
              </button>
            ))}
          </div>
        </>
      )}
      {!wordData && openTopics.length === 0 && (
        <p style={{ color: colors.cream, fontSize: '16px' }}>
          Bütün kelimeleri bitirdiniz! "Oyunu Bitir"e basıp skorlara bakın.
        </p>
      )}

      {/* Telefonu anlatana verme ekranı: kelime burada görünmez */}
      {wordData && !wordVisible && (
        <div className="card static" style={{ textAlign: 'center', padding: '28px 24px' }}>
          <h2 style={{ color: colors.cream, fontSize: '24px', marginBottom: '10px' }}>
            Telefonu {withDative(currentPlayer)} ver
          </h2>
          <p className="subtitle" style={{ marginBottom: '24px' }}>
            Kelimeyi yalnızca {currentPlayer} görsün. Süre, kelime görününce başlar.
          </p>
          <button onClick={handleShowWord} className="btn btn-primary" style={{ width: '100%' }}>
            Kelimeyi göster
          </button>
        </div>
      )}

      {/* Kelime kartı + sayaç */}
      {wordData && wordVisible && roundResult === null && (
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

      {/* Sonuç: süre doldu ya da pes edildi / ceza */}
      {(roundResult === 'timeUp' || roundResult === 'gaveUp') && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ color: colors.red, fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>
            {roundResult === 'gaveUp' ? 'Pes ettin!' : '⏰ Süre doldu!'}
          </p>
          <p style={{ color: colors.cream, fontSize: '16px', marginBottom: '10px' }}>
            Doğru kelime: <strong>{wordData.word}</strong>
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