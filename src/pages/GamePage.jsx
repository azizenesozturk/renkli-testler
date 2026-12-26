import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { colors } from '../data/colors';
import { pictures } from '../data/pictures';
import { wordLists } from '../services/content';
import { drawWord, pick, unusedWords } from '../services/words';
import { getRandomPenalty } from '../data/penalties';
import { withDative } from '../services/turkish';
import Icon from '../components/common/Icon';
import PixelPicture from '../components/common/PixelPicture';

const ROUND_SECONDS = 60;
const gameStyle = { '--color': pictures.game.color };

export default function GamePage() {
  const [players, setPlayers] = useState([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [gameStarted, setGameStarted] = useState(false);
  const [gameEnded, setGameEnded] = useState(false);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [scores, setScores] = useState({});

  const [usedWords, setUsedWords] = useState([]);
  const [wordData, setWordData] = useState(null);
  const [wordVisible, setWordVisible] = useState(false);
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [roundResult, setRoundResult] = useState(null);
  const [penalty, setPenalty] = useState('');

  // Sıra listeye göre döner: bu turda tahmin eden, sonraki turda anlatır
  const nextPlayerIndex = (currentPlayerIndex + 1) % players.length;
  const guesserName = players[nextPlayerIndex];
  const openTopics = wordLists.filter((list) => unusedWords(list, usedWords).length > 0);

  function addPlayer() {
    const name = newPlayerName.trim();
    if (!name) return;
    // Puanlar ada yazılır, aynı adda iki oyuncunun puanı karışır
    if (players.includes(name)) {
      setError(`${name} zaten listede, başka bir ad yaz`);
      return;
    }
    setPlayers([...players, name]);
    setError('');
    setScores((prev) => ({ ...prev, [name]: 0 }));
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
    setCurrentPlayerIndex(Math.floor(Math.random() * players.length));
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

  // Son saniye ile turun bitişi aynı adımda olur: 00:00'da basılabilecek düğme kalmaz
  useEffect(() => {
    if (!timerRunning) return;
    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
      if (timeLeft === 1) handleTimeUp();
    }, 1000);
    return () => clearTimeout(timer);
  }, [timerRunning, timeLeft]);

  function handleGiveUp() {
    setTimerRunning(false);
    setPenalty(getRandomPenalty());
    setRoundResult('gaveUp');
  }

  function nextTurn() {
    setCurrentPlayerIndex(nextPlayerIndex);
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
      <div className="page is-narrow" style={gameStyle}>
        <div className="pixel-box panel">
          <PixelPicture name="trophy" className="panel-picture" />
          <h1 className="panel-title">{isTie ? 'Berabere!' : `${winner} Kazandı!`}</h1>
          <p className="panel-text">Oyun sona erdi, işte son skorlar:</p>
          <ul className="score-list">
            {sortedPlayers.map((p) => (
              <li key={p}>
                <span>{p}</span>
                <strong>{scores[p]}</strong>
              </li>
            ))}
          </ul>
        </div>
        <button onClick={startNewGame} className="pixel-box pixel-button is-quiet is-wide">Yeni Oyun Başlat</button>
      </div>
    );
  }

  // ------- OYUNCU EKLEME EKRANI -------
  if (!gameStarted) {
    return (
      <div className="page is-narrow" style={gameStyle}>
        <Link to="/" aria-label="Ana sayfaya dön" className="back-link">
          <Icon name="back" color={colors.cream} size={28} />
        </Link>
        <div className="screen-head">
          <PixelPicture name="game" className="screen-picture" />
          <div>
            <h1 className="screen-title">Tahmin Oyunu</h1>
            <p className="screen-lead">Oyuncuları ekle, anlat, buldur, kazan</p>
          </div>
        </div>

        <div className="player-form">
          <input
            type="text"
            className="input"
            value={newPlayerName}
            onChange={(e) => setNewPlayerName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
            placeholder="Oyuncu adı yaz"
            aria-label="Oyuncu adı"
          />
          <button className="pixel-box pixel-button is-quiet" onClick={addPlayer}>Ekle</button>
        </div>

        <ul className="player-list">
          {players.map((p) => (
            <li key={p} className="pixel-box is-dark">
              <span>{p}</span>
              <button onClick={() => removePlayer(p)} aria-label={`${p} oyuncusunu sil`} className="delete-button">
                <Icon name="delete" />
                Sil
              </button>
            </li>
          ))}
        </ul>

        {error && <p className="error-text" role="alert">{error}</p>}

        <button className="pixel-box pixel-button is-wide" onClick={startGame}>Oyunu Başlat</button>
      </div>
    );
  }

  const currentPlayer = players[currentPlayerIndex];
  const isHurry = timeLeft <= 10;

  return (
    <div className="page is-narrow" style={gameStyle}>
      {/* Skor tablosu */}
      <div className="game-bar">
        <div className="score-chips">
          {players.map((p) => (
            <span key={p}>{p}: <strong>{scores[p]}</strong></span>
          ))}
        </div>
        <button onClick={endGame} className="end-button">Oyunu Bitir</button>
      </div>

      <div className="turn">
        <p>Anlatan: <strong>{currentPlayer}</strong></p>
        <p>Tahmin eden: <strong>{guesserName}</strong></p>
      </div>

      {/* Konu seçme */}
      {!wordData && openTopics.length > 0 && (
        <>
          <h2 className="screen-title">Bir konu seç</h2>
          <button onClick={handleRandomTopic} className="pixel-box pixel-button is-wide">
            <Icon name="random" />
            Rastgele konu
          </button>
          <div className="topic-grid">
            {wordLists.map((list) => (
              <button
                key={list.id}
                onClick={() => handlePickTopic(list)}
                disabled={!openTopics.includes(list)}
                className="pixel-box pixel-button is-dark"
              >
                {list.topic}
              </button>
            ))}
          </div>
        </>
      )}
      {!wordData && openTopics.length === 0 && (
        <p className="screen-lead">Bütün kelimeleri bitirdiniz! "Oyunu Bitir"e basıp skorlara bakın.</p>
      )}

      {/* Telefonu anlatana verme ekranı: kelime burada görünmez */}
      {wordData && !wordVisible && (
        <div className="pixel-box panel">
          <PixelPicture name="game" className="panel-picture" />
          <h2 className="panel-title">Telefonu {withDative(currentPlayer)} ver</h2>
          <p className="panel-text">Kelimeyi yalnızca {currentPlayer} görsün. Süre, kelime görününce başlar.</p>
          <button onClick={handleShowWord} className="pixel-box pixel-button is-quiet is-wide">Kelimeyi göster</button>
        </div>
      )}

      {/* Kelime kartı + sayaç */}
      {wordData && wordVisible && roundResult === null && (
        <div className="pixel-box panel">
          <p className="mode-badge">
            {wordData.mode === 'sessiz' ? '🔇 Sessiz Anlat' : wordData.mode === 'serbest' ? '🗣️ Serbest Anlat' : '🔀 Karma Mod'}
          </p>
          <h2 className="panel-title">{wordData.word}</h2>

          {wordData.forbiddenWords.length > 0 && (
            <>
              <p className="chip-label">Yasaklı kelimeler</p>
              <ul className="chips">
                {wordData.forbiddenWords.map((w) => <li key={w} className="is-forbidden">{w}</li>)}
              </ul>
            </>
          )}
          {wordData.hintWords.length > 0 && (
            <>
              <p className="chip-label">Yardımcı kelimeler</p>
              <ul className="chips">
                {wordData.hintWords.map((h) => (
                  <li key={h.text}>{h.mode === 'sessiz' ? '🔇' : '🗣️'} {h.text}</li>
                ))}
              </ul>
            </>
          )}

          <div className={isHurry ? 'timer is-hurry' : 'timer'}>
            <p>{formatTime(timeLeft)}</p>
            <div className="timer-bar"><div style={{ width: `${(timeLeft / ROUND_SECONDS) * 100}%` }} /></div>
          </div>

          <div className="panel-actions">
            <button onClick={handleCorrectGuess} className="pixel-box pixel-button is-good">Bildi!</button>
            <button onClick={handleGiveUp} className="pixel-box pixel-button is-quiet">Pes Et</button>
          </div>
        </div>
      )}

      {/* Sonuç: kazandı */}
      {roundResult === 'won' && (
        <div className="pixel-box panel is-good">
          <PixelPicture name="trophy" className="panel-picture" />
          <h2 className="panel-title">{guesserName} 1 puan kazandı!</h2>
          <button onClick={nextTurn} className="pixel-box pixel-button is-quiet is-wide">Sıradaki Oyuncu</button>
        </div>
      )}

      {/* Sonuç: süre doldu ya da pes edildi / ceza */}
      {(roundResult === 'timeUp' || roundResult === 'gaveUp') && (
        <div className="pixel-box panel">
          <h2 className="panel-title">{roundResult === 'gaveUp' ? 'Pes ettin!' : '⏰ Süre doldu!'}</h2>
          <p className="panel-text">Doğru kelime: <strong>{wordData.word}</strong></p>
          <p className="penalty">{currentPlayer} cezayı yapıyor: <strong>{penalty}</strong></p>
          <button onClick={nextTurn} className="pixel-box pixel-button is-quiet is-wide">Cezayı Yaptım, Devam Et</button>
        </div>
      )}
    </div>
  );
}
