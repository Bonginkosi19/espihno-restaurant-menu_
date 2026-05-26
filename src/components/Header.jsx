import React from 'react';
import { ShoppingCart, Share2, Star } from 'lucide-react';
import { restaurant } from '../config/restaurant';
import { useT } from '../i18n';
import { useCart } from '../context/CartContext';

const NAV = [
  ['#menu', 'nav.menu'],
  ['#gallery', 'nav.gallery'],
  ['#events', 'nav.events'],
  ['#reserve', 'nav.reserve'],
  ['#contact', 'nav.contact'],
];

export default function Header({ onCartClick }) {
  const { t, lang, setLang, languages } = useT();
  const { count } = useCart();

  const shareText = `${restaurant.name} ${restaurant.tagline} — ${restaurant.description}. ${restaurant.siteUrl}`;
  const shareHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <header className="bg-black/70 backdrop-blur-lg sticky top-0 z-50 border-b border-amber-400/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              <span className="text-amber-400">{restaurant.name}</span>
            </h1>
            <p className="text-amber-400/70 text-[10px] sm:text-xs uppercase tracking-widest">
              {restaurant.tagline} • {restaurant.address.city}, {restaurant.address.country}
            </p>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden xs:flex items-center rounded-full bg-zinc-800/60 p-0.5">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  aria-label={`Switch language to ${l.label}`}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                    lang === l.code ? 'bg-amber-400 text-black' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <a
              href={shareHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('common.share')}
              className="p-2 rounded-full bg-zinc-800/60 text-gray-300 hover:text-amber-400 transition-colors"
            >
              <Share2 size={18} />
            </a>

            {restaurant.googleReviewUrl && (
              <a
                href={restaurant.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('common.review')}
                className="p-2 rounded-full bg-zinc-800/60 text-gray-300 hover:text-amber-400 transition-colors"
              >
                <Star size={18} />
              </a>
            )}

            <button
              onClick={onCartClick}
              aria-label={t('cart.view')}
              className="relative p-2 rounded-full bg-amber-400 text-black hover:bg-amber-300 transition-colors"
            >
              <ShoppingCart size={18} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-amber-400 text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border border-amber-400">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        <nav className="mt-3 flex gap-1 overflow-x-auto -mx-1 px-1">
          {NAV.map(([href, key]) => (
            <a
              key={href}
              href={href}
              className="px-3 py-1.5 rounded-full text-sm text-gray-300 hover:text-black hover:bg-amber-400 whitespace-nowrap transition-colors"
            >
              {t(key)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
