import React from 'react';
import { CalendarDays } from 'lucide-react';
import { restaurant } from '../../config/restaurant';
import { useT } from '../../i18n';

export default function Events() {
  const { t } = useT();
  const events = restaurant.events || [];
  if (events.length === 0) return null;

  return (
    <section id="events" className="max-w-5xl mx-auto px-4 sm:px-6 py-14 scroll-mt-32">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">
          <span className="text-amber-400">{t('events.title')}</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {events.map((ev, i) => (
          <div
            key={i}
            className="flex gap-4 bg-gradient-to-br from-zinc-900/90 to-zinc-800/50 rounded-xl p-5 border border-amber-400/10"
          >
            <div className="shrink-0 mt-0.5 text-amber-400">
              <CalendarDays size={22} />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-amber-400/70">{ev.day}</p>
              <h3 className="text-lg font-bold text-white">{ev.title}</h3>
              <p className="text-sm text-gray-400 mt-1">{ev.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
