import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { restaurant } from '../../config/restaurant';
import { useT } from '../../i18n';

const SEEN_KEY = 'espinho-promo-seen';

function alreadySeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch (_) {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch (_) {
    // ignore
  }
}

export default function PromoModal() {
  const { t } = useT();
  const promo = restaurant.promo;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!promo?.enabled || alreadySeen()) return undefined;
    const timer = setTimeout(() => setOpen(true), promo.delayMs ?? 3000);
    return () => clearTimeout(timer);
  }, [promo]);

  const close = () => {
    setOpen(false);
    markSeen();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/70" onClick={close}>
      <div
        className="relative max-w-sm w-full bg-gradient-to-br from-zinc-900 to-black border border-amber-400/30 rounded-2xl p-7 text-center shadow-2xl shadow-amber-400/10"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={promo.title}
      >
        <button onClick={close} aria-label={t('common.close')} className="absolute top-3 right-3 text-gray-500 hover:text-white">
          <X size={20} />
        </button>
        <p className="text-amber-400 text-xs uppercase tracking-widest mb-2">{restaurant.name}</p>
        <h2 className="text-2xl font-bold text-white mb-3">{promo.title}</h2>
        <p className="text-gray-400 text-sm mb-6">{promo.body}</p>
        <a
          href={promo.ctaHref}
          onClick={close}
          className="inline-block bg-amber-400 hover:bg-amber-300 text-black font-bold px-6 py-2.5 rounded-full transition-colors"
        >
          {promo.ctaLabel}
        </a>
      </div>
    </div>
  );
}
