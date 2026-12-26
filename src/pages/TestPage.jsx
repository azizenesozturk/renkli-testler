import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useState, useRef } from 'react';
import { colors } from '../data/colors';
import { tests, pickRandomTest } from '../services/content';
import { calculateResult, shuffleOptions } from '../services/scoring';
import { saveTestResult } from '../services/historyService';
import Icon from '../components/common/Icon';
import QuestionCard from '../components/Test/QuestionCard';

// /test adresi rastgele bir teste gönderir
export function RandomTestRedirect() {
  const location = useLocation();
  const [test] = useState(() => pickRandomTest(location.state?.except));
  return <Navigate to={`/test/${test.id}`} replace />;
}

export default function TestPage() {
  const { id } = useParams();
  const test = tests.find((t) => t.id === id);

  if (!test) {
    return (
      <div className="container">
        <h1 className="title" style={{ marginBottom: '6px' }}>Böyle bir test yok</h1>
        <p className="subtitle" style={{ marginBottom: '24px' }}>Adres yanlış yazılmış ya da test kaldırılmış olabilir.</p>
        <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>Ana sayfaya dön</Link>
      </div>
    );
  }
  return <TestRunner key={id} test={test} />;
}

function TestRunner({ test }) {
  const [questions, setQuestions] = useState(() => shuffleOptions(test.questions));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [saveError, setSaveError] = useState('');
  const advancing = useRef(false);

  function handleSelectOption(optionIndex) {
    // Hızlı çift tıklama soruyu atlamasın, sonucu iki kez kaydetmesin
    if (advancing.current) return;
    advancing.current = true;

    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);

    setTimeout(() => {
      advancing.current = false;
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        finishTest(newAnswers);
      }
    }, 300);
  }

  function handleGoBack() {
    if (!advancing.current && currentIndex > 0) setCurrentIndex(currentIndex - 1);
  }

  function finishTest(finalAnswers) {
    const newResult = calculateResult(test.results, questions, finalAnswers);
    setResult(newResult);
    try {
      saveTestResult(test.title, newResult.winner.name, newResult.percentage);
      setSaveError('');
    } catch (err) {
      console.error(err);
      setSaveError('Sonuç bu cihaza kaydedilemedi, geçmişte görünmeyecek.');
    }
  }

  function handleRestart() {
    setQuestions(shuffleOptions(test.questions));
    setCurrentIndex(0);
    setAnswers([]);
    setResult(null);
  }

  // ------- SONUÇ EKRANI -------
  if (result) {
    return (
      <div className="container">
        <Link to="/" aria-label="Ana sayfaya dön" style={{ display: 'inline-flex', marginBottom: '20px' }}>
          <Icon name="back" color={colors.cream} size={28} />
        </Link>
        <p className="subtitle" style={{ marginBottom: '4px' }}>{test.title}</p>
        <h1 className="title" style={{ marginBottom: '20px' }}>
          {result.winner.name} · %{result.percentage}
        </h1>

        <div className="card static" style={{ marginBottom: '20px' }}>
          <p style={{ color: colors.cream, lineHeight: '1.6', fontSize: '15px' }}>
            {result.winner.comment}
          </p>
        </div>

        {saveError && <p style={{ color: colors.pink, marginBottom: '20px', fontSize: '14px' }}>{saveError}</p>}

        <div style={{ marginBottom: '24px' }}>
          {result.percentages.map(({ name, percentage }) => (
            <div key={name} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: colors.cream, fontSize: '14px', marginBottom: '4px' }}>
                <span>{name}</span>
                <span>%{percentage}</span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                <div
                  style={{
                    width: `${percentage}%`,
                    height: '100%',
                    backgroundColor: name === result.winner.name ? colors.neonGreen : colors.lilac,
                    borderRadius: '4px',
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <Link
          to="/test"
          state={{ except: test.id }}
          className="btn btn-primary"
          style={{ width: '100%', marginBottom: '10px', textDecoration: 'none' }}
        >
          Başka Test
        </Link>
        <button onClick={handleRestart} className="btn btn-secondary" style={{ width: '100%' }}>
          Tekrar Çöz
        </button>
      </div>
    );
  }

  // ------- TEST DEVAM EDİYOR -------
  const currentQuestion = questions[currentIndex];
  return (
    <div className="container">
      <p style={{ color: colors.cream, fontWeight: 700, marginBottom: '14px' }}>{test.title}</p>
      <QuestionCard
        question={currentQuestion.question}
        options={currentQuestion.options}
        selectedIndex={answers[currentIndex]}
        onSelectOption={handleSelectOption}
        onGoBack={handleGoBack}
        currentNumber={currentIndex + 1}
        totalQuestions={questions.length}
      />
    </div>
  );
}
