import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { useState, useRef } from 'react';
import { colors } from '../data/colors';
import { pictures } from '../data/pictures';
import { tests, pickRandomTest, resultPicture } from '../services/content';
import { calculateResult, shuffleOptions } from '../services/scoring';
import { useResultPictures } from '../services/useResultPictures';
import { saveTestResult } from '../services/historyService';
import Icon from '../components/common/Icon';
import PixelPicture from '../components/common/PixelPicture';
import ShareButton from '../components/common/ShareButton';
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
      <div className="page is-narrow">
        <h1 className="screen-title">Böyle bir test yok</h1>
        <p className="screen-lead">Adres yanlış yazılmış ya da test kaldırılmış olabilir.</p>
        <Link to="/" className="pixel-box pixel-button is-quiet is-wide">Ana sayfaya dön</Link>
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
  // Test başlarken iner, sonuç gelene kadar hazır olur
  const resultPictures = useResultPictures();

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
        window.scrollTo(0, 0);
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
    window.scrollTo(0, 0);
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
    const picture = resultPicture(test.title, result.winner.name, resultPictures);
    return (
      <div className="page result" style={{ '--color': picture.color }}>
        <Link to="/" aria-label="Ana sayfaya dön" className="back-link">
          <Icon name="back" color={colors.cream} size={28} />
        </Link>

        <div className="result-layout">
          <section className="pixel-box result-prize">
            <p className="result-test">{test.title}</p>
            <div className={`result-stage ${picture.rows.length === 32 ? 'is-large' : ''}`}>
              <PixelPicture rows={picture.rows} className="result-picture" />
            </div>
            <h1 className="result-name">{result.winner.name}</h1>
            <p className="result-comment">{result.winner.comment}</p>
          </section>

          <div>
            {saveError && <p className="error-text">{saveError}</p>}
            <h2 className="result-heading">Sende ne kadar var?</h2>
            <ul className="result-list">
              {result.percentages.map(({ name, percentage }) => (
                <li key={name} className={name === result.winner.name ? 'is-winner' : undefined}>
                  <span className="result-row">
                    <span>{name}</span>
                    <span className="result-percent">%{percentage}</span>
                  </span>
                  <span className="result-bar"><span style={{ width: `${percentage}%` }} /></span>
                </li>
              ))}
            </ul>
            <ShareButton
              card={{ title: test.title, name: result.winner.name, rows: picture.rows, color: picture.color }}
            />
            <div className="result-actions">
              <button onClick={handleRestart} className="pixel-box pixel-button is-dark">Tekrar çöz</button>
              <Link to="/test" state={{ except: test.id }} className="pixel-box pixel-button is-quiet">Başka test</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ------- TEST DEVAM EDİYOR -------
  const currentQuestion = questions[currentIndex];
  return (
    <div className="page is-narrow" style={{ '--color': pictures[test.icon].color }}>
      <QuestionCard
        title={test.title}
        picture={test.icon}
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
