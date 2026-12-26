import Icon from '../common/Icon';

const optionIcons = ['optionA', 'optionB', 'optionC', 'optionD'];

export default function OptionButton({ text, index, isSelected, onClick }) {
  return (
    <button onClick={onClick} aria-pressed={isSelected} className={`pixel-box option ${isSelected ? 'is-selected' : 'is-dark'}`}>
      <Icon name={optionIcons[index]} size={32} />
      <span>{text}</span>
    </button>
  );
}
