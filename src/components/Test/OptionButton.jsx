import Icon from '../common/Icon';
import { colors } from '../../data/colors';

const optionIcons = ['optionA', 'optionB', 'optionC', 'optionD'];

export default function OptionButton({ text, index, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        width: '100%',
        padding: '16px',
        borderRadius: '12px',
        border: 'none',
        borderLeft: `4px solid ${isSelected ? colors.neonGreen : colors.lilac}`,
        backgroundColor: isSelected ? 'rgba(0,255,67,0.1)' : '#26363F',
        color: colors.cream,
        fontSize: '15px',
        textAlign: 'left',
        cursor: 'pointer',
        marginBottom: '12px',
        transition: 'all 0.15s ease',
      }}
    >
      <Icon
        name={optionIcons[index]}
        size={22}
        color={isSelected ? colors.neonGreen : colors.lightBlue}
      />
      <span>{text}</span>
    </button>
  );
}