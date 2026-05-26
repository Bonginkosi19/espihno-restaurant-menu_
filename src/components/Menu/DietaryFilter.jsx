import React from 'react';
import { Leaf, Flame, Utensils } from 'lucide-react';
import { useT } from '../../i18n';

const OPTIONS = [
  { key: 'all', label: 'filter.all', Icon: Utensils },
  { key: 'vegetarian', label: 'filter.vegetarian', Icon: Leaf },
  { key: 'spicy', label: 'filter.spicy', Icon: Flame },
];

export default function DietaryFilter({ active, onChange }) {
  const { t } = useT();
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {OPTIONS.map(({ key, label, Icon }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
            active === key
              ? 'bg-amber-400 text-black'
              : 'bg-zinc-800/50 text-gray-300 hover:bg-zinc-700'
          }`}
        >
          <Icon size={14} />
          {t(label)}
        </button>
      ))}
    </div>
  );
}
