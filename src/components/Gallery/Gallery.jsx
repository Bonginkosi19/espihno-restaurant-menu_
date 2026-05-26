import React from 'react';
import { Camera } from 'lucide-react';
import { galleryHighlights } from '../../data/menu';
import { useT } from '../../i18n';

// Placeholder tiles until real photos are added. To use real images, drop files
// in public/images/ and replace the gradient tile with:
//   <img src={`${process.env.PUBLIC_URL}/images/<file>.jpg`} alt={name} loading="lazy" ... />
const GRADIENTS = [
  'from-amber-900/40 to-zinc-900',
  'from-rose-900/40 to-zinc-900',
  'from-emerald-900/40 to-zinc-900',
  'from-sky-900/40 to-zinc-900',
  'from-purple-900/40 to-zinc-900',
  'from-orange-900/40 to-zinc-900',
];

export default function Gallery() {
  const { t } = useT();
  return (
    <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 py-14 scroll-mt-32">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">
          <span className="text-amber-400">{t('gallery.title')}</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {galleryHighlights.map((name, i) => (
          <div
            key={name}
            className={`relative aspect-[4/3] rounded-xl overflow-hidden border border-amber-400/10 bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} flex items-end`}
          >
            <Camera size={20} className="absolute top-3 right-3 text-amber-400/30" />
            <div className="p-3 sm:p-4 w-full bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-sm sm:text-base font-semibold text-amber-400">{name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
