import React, { useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { useT } from '../../i18n';
import { waLink, buildReservationMsg } from '../../lib/whatsapp';
import { logReservation } from '../../lib/sheets';

const FIELD = 'w-full bg-zinc-900/70 border border-zinc-700 focus:border-amber-400 rounded-lg px-3 py-2.5 text-sm text-white outline-none transition-colors';

export default function ReservationForm() {
  const { t } = useT();
  const [form, setForm] = useState({ name: '', date: '', time: '', party: '2', notes: '' });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const href = waLink(buildReservationMsg(form));

  return (
    <section id="reserve" className="max-w-2xl mx-auto px-4 sm:px-6 py-14 scroll-mt-32">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">
          <span className="text-amber-400">{t('reserve.title')}</span>
        </h2>
        <p className="text-gray-400 text-sm max-w-md mx-auto">{t('reserve.intro')}</p>
      </div>

      <form className="bg-gradient-to-br from-zinc-900/90 to-zinc-800/50 rounded-xl p-6 border border-amber-400/10 space-y-4">
        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-400 mb-1">{t('reserve.name')}</label>
          <input className={FIELD} value={form.name} onChange={set('name')} autoComplete="name" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-400 mb-1">{t('reserve.date')}</label>
            <input type="date" className={FIELD} value={form.date} onChange={set('date')} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wide text-gray-400 mb-1">{t('reserve.time')}</label>
            <input type="time" className={FIELD} value={form.time} onChange={set('time')} />
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-400 mb-1">{t('reserve.party')}</label>
          <input type="number" min="1" className={FIELD} value={form.party} onChange={set('party')} />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-gray-400 mb-1">{t('reserve.notes')}</label>
          <textarea rows="2" className={FIELD} value={form.notes} onChange={set('notes')} />
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => logReservation(form)}
          className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-400 text-black font-bold py-3 rounded-lg transition-colors"
        >
          <CalendarCheck size={18} /> {t('reserve.cta')}
        </a>
      </form>
    </section>
  );
}
