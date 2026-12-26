import { Link } from 'react-router-dom';
import OptionButton from './OptionButton';
import { colors } from '../../data/colors';
import Icon from '../common/Icon';
import PixelPicture from '../common/PixelPicture';

export default function QuestionCard({
  title,
  picture,
  question,
  options,
  selectedIndex,
  onSelectOption,
  onGoBack,
  currentNumber,
  totalQuestions,
}) {
  return (
    <>
      <div className="question-bar">
        {currentNumber > 1 ? (
          <button onClick={onGoBack} title="Önceki soru" aria-label="Önceki soru">
            <Icon name="back" color={colors.cream} size={28} />
          </button>
        ) : (
          <PixelPicture name={picture} className="question-picture" />
        )}
        <h1 className="question-test">{title}</h1>
        <Link to="/" title="Testten çık" aria-label="Testten çık">
          <Icon name="close" color={colors.cream} size={28} />
        </Link>
      </div>

      <div className="progress" aria-hidden="true">
        {Array.from({ length: totalQuestions }, (_, i) => (
          <span key={i} className={i < currentNumber ? 'is-done' : undefined} />
        ))}
      </div>
      <p className="question-count">Soru {currentNumber} / {totalQuestions}</p>

      <h2 className="question-text">{question}</h2>

      <div className="option-list">
        {options.map((option, index) => (
          <OptionButton
            key={option.text}
            text={option.text}
            index={index}
            isSelected={selectedIndex === index}
            onClick={() => onSelectOption(index)}
          />
        ))}
      </div>
    </>
  );
}
