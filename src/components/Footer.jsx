import React from 'react';
import { MapPin, Phone, Mail, Instagram, Clock, Navigation, Star } from 'lucide-react';
import { restaurant } from '../config/restaurant';
import { useT } from '../i18n';

export default function Footer() {
  const { t } = useT();
  const { address, hours } = restaurant;

  return (
    <footer id="contact" className="bg-black/70 border-t border-amber-400/20 mt-10 scroll-mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="text-2xl font-bold text-amber-400 mb-4">{t('contact.title')}</h3>
          <p className="flex items-start gap-2 text-gray-400 mb-3 text-sm">
            <MapPin size={18} className="text-amber-400 shrink-0 mt-0.5" />
            {address.line}, {address.city}, {address.country}
          </p>
          <p className="flex items-center gap-2 text-gray-400 mb-3 text-sm">
            <Phone size={18} className="text-amber-400 shrink-0" />
            <a href={`tel:${restaurant.whatsapp}`} className="hover:text-amber-400 transition-colors">
              {restaurant.phoneDisplay}
            </a>
          </p>
          <p className="flex items-center gap-2 text-gray-400 mb-3 text-sm">
            <Mail size={18} className="text-amber-400 shrink-0" />
            <a href={`mailto:${restaurant.email}`} className="hover:text-amber-400 transition-colors">
              {restaurant.email}
            </a>
          </p>
          <p className="flex items-center gap-2 text-gray-400 text-sm">
            <Instagram size={18} className="text-amber-400 shrink-0" />
            <a href={restaurant.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
              {restaurant.socials.instagramHandle}
            </a>
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            <a href={address.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-2 rounded-lg transition-colors">
              <Navigation size={14} /> {t('common.directions')}
            </a>
            <a href={`tel:${restaurant.whatsapp}`} className="inline-flex items-center gap-1.5 text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-2 rounded-lg transition-colors">
              <Phone size={14} /> {t('common.call')}
            </a>
            {restaurant.googleReviewUrl && (
              <a href={restaurant.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-black px-3 py-2 rounded-lg transition-colors">
                <Star size={14} /> {t('common.review')}
              </a>
            )}
          </div>
        </div>

        <div>
          <h3 className="flex items-center gap-2 text-2xl font-bold text-amber-400 mb-4">
            <Clock size={20} /> {t('hours.title')}
          </h3>
          <ul className="space-y-1.5">
            {[1, 2, 3, 4, 5, 6, 0].map((d) => (
              <li key={d} className="flex justify-between text-sm border-b border-zinc-800/60 py-1">
                <span className="text-gray-300">{t(`days.${d}`)}</span>
                <span className={hours[d] ? 'text-gray-400' : 'text-gray-600'}>
                  {hours[d] || t('hours.closed')}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-800 py-5 text-center">
        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()} {restaurant.name} {restaurant.tagline}. {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}
