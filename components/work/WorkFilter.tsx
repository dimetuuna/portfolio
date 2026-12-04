import type { Dictionary } from '@/content/dictionaries/types';
import { projects } from '@/content/projects';

type FilterValue = 'all' | 'real' | 'exploration';

const counts: Record<FilterValue, number> = {
  all: projects.length,
  real: projects.filter((project) => project.category === 'real').length,
  exploration: projects.filter((project) => project.category === 'exploration').length,
};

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
          {option.label}{' '}
          <span className="text-xs tabular-nums opacity-60">{counts[option.value]}</span>
        </button>
      ))}
    </div>
  );
}
