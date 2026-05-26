import React, { useState } from 'react';
import { Plus, Leaf, Flame } from 'lucide-react';
import { categories } from '../../data/menu';
import { parsePrice } from '../../lib/whatsapp';
import { useCart } from '../../context/CartContext';
import { useT } from '../../i18n';
import DietaryFilter from './DietaryFilter';

const TAG_META = {
  vegetarian: { Icon: Leaf, label: 'filter.vegetarian' },
  spicy: { Icon: Flame, label: 'filter.spicy' },
};

export default function Menu() {
  const { t } = useT();
  const { add } = useCart();
  const [activeCategory, setActiveCategory] = useState('seafood');
  const [diet, setDiet] = useState('all');

  const cat = categories[activeCategory];
  const items =
    diet === 'all' ? cat.items : cat.items.filter((it) => (it.tags || []).includes(diet));

  return (
    <section id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 scroll-mt-32">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">
          <span className="text-amber-400">{t('menu.title')}</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto" />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-3 mb-6 justify-start md:justify-center">
        {Object.entries(categories).map(([key, c]) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              activeCategory === key
                ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/30'
                : 'bg-zinc-800/50 text-gray-300 hover:bg-zinc-700'
            }`}
          >
            <span className="mr-2">{c.icon}</span>
            {c.title}
          </button>
        ))}
      </div>

      <DietaryFilter active={diet} onChange={setDiet} />

      <div className="grid md:grid-cols-2 gap-5">
        {items.map((item, idx) => {
          const numeric = parsePrice(item.price);
          return (
            <div
              key={idx}
              className="bg-gradient-to-br from-zinc-900/90 to-zinc-800/50 backdrop-blur-sm rounded-lg p-5 border border-amber-400/10 hover:border-amber-400/30 transition-all group"
            >
              <div className="flex justify-between items-start gap-3 mb-2">
                <h3 className="text-lg font-bold text-amber-400 group-hover:text-amber-300 transition-colors">
                  {item.name}
                </h3>
                <span className="text-xl font-bold text-amber-400 whitespace-nowrap">{item.price}</span>
              </div>

              {item.category && (
                <p className="text-[11px] uppercase tracking-wider text-amber-400/60 mb-1">{item.category}</p>
              )}

              {item.description && (
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              )}

              {item.bottlePrice && (
                <p className="text-sm text-gray-500 mt-2">
                  {t('item.bottle')}: <span className="text-amber-400 font-semibold">{item.bottlePrice}</span>
                </p>
              )}

              <div className="flex items-center justify-between mt-3">
                <div className="flex gap-1.5">
                  {(item.tags || []).map((tag) => {
                    const meta = TAG_META[tag];
                    if (!meta) return null;
                    const { Icon, label } = meta;
                    return (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wide text-emerald-300/80 bg-emerald-900/30 px-2 py-0.5 rounded-full"
                      >
                        <Icon size={11} /> {t(label)}
                      </span>
                    );
                  })}
                </div>

                {numeric != null && (
                  <button
                    onClick={() => add(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-400 text-black px-3 py-1.5 rounded-full hover:bg-amber-300 transition-colors"
                  >
                    <Plus size={14} /> {t('item.add')}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
