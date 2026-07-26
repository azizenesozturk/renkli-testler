import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { colors } from '../data/colors';
import {
  generateTestQuestions,
  generateRandomTopic,
  generateResultComment,
} from '../services/geminiService';
import { calculateScores } from '../services/scoring';
import { saveTestResult } from '../services/firebaseService';
import Icon from '../components/common/Icon';
import QuestionCard from '../components/Test/QuestionCard';

export default function TestPage() {
  const location = useLocation();
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [testData, setTestData] = useState(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);
  const [resultComment, setResultComment] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);

  useEffect(() => {
    if (location.state?.topic) {
      setTopic(location.state.topic);
    }
  }, [location.state]);

  async function handleCreateTest() {
    if (!topic.trim()) {
      setError('Lütfen bir konu yazın');
      return;
    }
    setError('');
    setLoading(true);
    setTestData(null);
    setShowResult(false);

    try {
      const data = await generateTestQuestions(topic, 8);
      setTestData(data);
      setAnswers(new Array(data.questions.length).fill(null));
      setCurrentIndex(0);
    } catch (err) {
      console.error(err);
      setError('Bir hata oluştu: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleRandomTopic() {
    setError('');
    setLoading(true);
    try {
      const randomTopic = await generateRandomTopic();
      setTopic(randomTopic);
    } catch (err) {
      console.error(err);
      setError('Rastgele konu alınamadı: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleSelectOption(optionIndex) {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentIndex < testData.questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        finishTest(newAnswers);
      }
    }, 300);
  }

  function handleGoBack() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  async function finishTest(finalAnswers) {
    const scoreResult = calculateScores(testData.profiles, testData.questions, finalAnswers);
    setResult(scoreResult);
    setShowResult(true);

    setCommentLoading(true);
    try {
      const comment = await generateResultComment(
        topic,
        scoreResult.winnerProfile.label,
        scoreResult.winnerPercentage
      );
      setResultComment(comment);
      await saveTestResult(topic, scoreResult.winnerProfile.label, scoreResult.winnerPercentage, comment);
    } catch (err) {
      console.error(err);
      setResultComment('Sonucun harika görünüyor!');
    } finally {
      setCommentLoading(false);
    }
  }

  function handleRestart() {
    setTestData(null);
    setTopic('');
    setShowResult(false);
    setResult(null);
    setResultComment('');
  }

  // ------- SONUÇ EKRANI -------
  if (showResult && result) {
    return (
      <div className="container">
        <Link to="/" style={{ display: 'inline-flex', marginBottom: '20px' }}>
          <Icon name="back" color={colors.cream} size={28} />
        </Link>
        <p className="subtitle" style={{ marginBottom: '4px' }}>Sonucun:</p>
        <h1 className="title" style={{ marginBottom: '20px' }}>
          {result.winnerProfile.label} · %{result.winnerPercentage}
        </h1>

        <div className="card" style={{ marginBottom: '20px' }}>
          {commentLoading ? (
            <p className="subtitle">Yorum hazırlanıyor...</p>
          ) : (
            <p style={{ color: colors.cream, lineHeight: '1.6', fontSize: '15px' }}>
              {resultComment}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '24px' }}>
          {testData.profiles.map((p) => (
            <div key={p.id} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: colors.cream, fontSize: '14px', marginBottom: '4px' }}>
                <span>{p.label}</span>
                <span>%{result.percentages[p.id]}</span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                <div
                  style={{
                    width: `${result.percentages[p.id]}%`,
                    height: '100%',
                    backgroundColor: p.id === result.winnerProfile.id ? colors.neonGreen : colors.lilac,
                    borderRadius: '4px',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <button onClick={handleRestart} className="btn btn-primary" style={{ width: '100%' }}>
          Yeni Test Oluştur
        </button>
      </div>
    );
  }

  // ------- TEST DEVAM EDİYOR -------
  if (testData) {
    const currentQuestion = testData.questions[currentIndex];
    return (
      <div className="container">
        <Link to="/" style={{ display: 'inline-flex', marginBottom: '20px' }}>
          <Icon name="back" color={colors.cream} size={28} />
        </Link>
        <QuestionCard
          question={currentQuestion.question}
          options={currentQuestion.options}
          selectedIndex={answers[currentIndex]}
          onSelectOption={handleSelectOption}
          onGoBack={handleGoBack}
          currentNumber={currentIndex + 1}
          totalQuestions={testData.questions.length}
        />
      </div>
    );
  }

  // ------- KONU GİRME EKRANI -------
  return (
    <div className="container">
      <Link to="/" style={{ display: 'inline-flex', marginBottom: '20px' }}>
        <Icon name="back" color={colors.cream} size={28} />
      </Link>
      <h1 className="title" style={{ marginBottom: '6px' }}>Test Oluştur</h1>
      <p className="subtitle" style={{ marginBottom: '24px' }}>
        Bir konu yaz, kişilik testin hazır olsun
      </p>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
        <input
          type="text"
          className="input"
          style={{ flex: 1 }}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Örn: Ben gay mıyım"
        />
        <button
          onClick={handleRandomTopic}
          title="Rastgele konu"
          className="btn btn-secondary"
          style={{ padding: '14px' }}
        >
          <Icon name="random" color="#F3701E" />
        </button>
      </div>

      <button
        onClick={handleCreateTest}
        disabled={loading}
        className="btn btn-primary"
        style={{ width: '100%' }}
      >
        {loading ? 'Oluşturuluyor...' : 'Testi Oluştur'}
      </button>

      {error && <p style={{ color: colors.red, marginTop: '12px', fontSize: '14px' }}>{error}</p>}
    </div>
  );
}