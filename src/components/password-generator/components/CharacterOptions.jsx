import { CHARACTER_OPTIONS } from '../utils/characterSets';
import { CharacterOption } from './CharacterOption';

export function CharacterOptions({ options, onToggle }) {
  const enabledCount = Object.values(options).filter(Boolean).length;
  return (
    <div className="spg-options-grid">
      {CHARACTER_OPTIONS.map((option) => (
        <CharacterOption
          key={option.key}
          option={option}
          checked={!!options[option.key]}
          onToggle={onToggle}
          disableOff={enabledCount === 1}
        />
      ))}
    </div>
  );
}
