import { Link } from 'react-router-dom';
import OptionButton from './OptionButton';
import { colors } from '../../data/colors';
import Icon from '../common/Icon';

export default function QuestionCard({
  question,
  options,
  selectedIndex,
  onSelectOption,
  onGoBack,
  currentNumber,
  totalQuestions,
}) {
  return (
    <div>
      {/* Üst satır: önceki soru + ilerleme + testten çık */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
        {currentNumber > 1 && (
          <button
            onClick={onGoBack}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex' }}
            title="Önceki soru"
            aria-label="Önceki soru"
          >
            <Icon name="back" color={colors.lightBlue} size={22} />
          </button>
        )}
        <div style={{ flex: 1, height: '8px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
          <div
            style={{
              width: `${(currentNumber / totalQuestions) * 100}%`,
              height: '100%',
              backgroundColor: colors.red,
              transition: 'width 0.3s ease',
            }}
          />
        </div>
        <Link to="/" title="Testten çık" aria-label="Testten çık" style={{ display: 'flex', padding: '4px' }}>
          <Icon name="close" color={colors.lightBlue} size={22} />
        </Link>
      </div>
      <p className="subtitle" style={{ marginBottom: '20px' }}>
        Soru {currentNumber} / {totalQuestions}
      </p>

      {/* Soru metni */}
      <h2 style={{ color: colors.cream, marginBottom: '24px', fontSize: '22px', fontWeight: 700 }}>
        {question}
      </h2>

      {/* Şıklar */}
      <div>
        {options.map((option, index) => (
          <OptionButton
            key={index}
            text={option.text}
            index={index}
            isSelected={selectedIndex === index}
            onClick={() => onSelectOption(index)}
          />
        ))}
      </div>
    </div>
  );
}