import type { Dictionary } from '@/content/dictionaries/types';

type FilterValue = 'all' | 'real' | 'exploration';

export function WorkFilter({
  value,
  onChange,
  dictionary,
}: {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
  dictionary: Dictionary;
}) {
  const options: Array<{ value: FilterValue; label: string }> = [
    { value: 'all', label: dictionary.work.filters.all },
    { value: 'real', label: dictionary.work.filters.real },
    { value: 'exploration', label: dictionary.work.filters.exploration },
  ];

  return (
    <div role="group" className="flex items-center gap-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`min-h-11 min-w-11 cursor-pointer rounded-full px-3.5 text-sm font-medium transition-colors ${
            value === option.value
              ? 'bg-ink text-paper'
              : 'text-muted hover:bg-panel hover:text-ink'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
