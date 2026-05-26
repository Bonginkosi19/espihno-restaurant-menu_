// Single source of truth for all restaurant info.
// Edit values here — components and SEO read from this file.

export const restaurant = {
  name: 'Espinho',
  tagline: 'Restaurant & Bar',
  description: 'Modern Contemporary Italian Dining',
  currency: 'E', // Eswatini Lilangeni

  // ⚠️ CONFIRM THIS NUMBER. International format, digits only, no "+" or spaces.
  // Eswatini country code is 268. The two numbers found in the old code were
  // "+268 78760543" and "76796708" — defaulting to the first; update if wrong.
  whatsapp: '26878760543',

  phoneDisplay: '+268 7876 0543',
  email: 'info.espinho@swazi.net',

  address: {
    line: 'Plot 136/180, Flame Tree Park',
    city: 'Siteki',
    country: 'Eswatini',
    // Approximate Siteki coords — refine with the real venue location for maps/SEO.
    geo: { lat: -26.4561, lng: 31.9486 },
    // Paste a Google Maps share link to the venue for the "Directions" button.
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Flame+Tree+Park+Siteki+Eswatini',
  },

  socials: {
    instagram: 'https://www.instagram.com/espinho_restaurant_bar/',
    instagramHandle: '@espinho_restaurant_bar',
  },

  // Paste your Google "write a review" link / place URL to enable the review button.
  // Leave empty ('') to hide it. Find it via Google Business Profile → Get more reviews.
  googleReviewUrl: '',

  // Public URL the site is deployed at (used for share links + SEO canonical/sitemap).
  siteUrl: 'https://bonginkosi19.github.io/espihno-restaurant-menu_/',

  // Opening hours per weekday (0 = Sunday). null = closed. ⚠️ Confirm Sunday.
  hours: {
    0: null,
    1: '08:00 – 22:00',
    2: '08:00 – 22:00',
    3: '08:00 – 22:00',
    4: '09:00 – 22:00',
    5: '08:00 – 22:00',
    6: '09:00 – 22:00',
  },

  // Promotional pop-up shown once per session. Set enabled:false to disable.
  promo: {
    enabled: true,
    title: 'Welcome to Espinho',
    body: 'Book your table or order ahead on WhatsApp — fresh seafood, prime cuts & signature cocktails await.',
    ctaLabel: 'Reserve a table',
    ctaHref: '#reserve',
    delayMs: 3000,
  },

  // Events / daily specials shown in the Events section. Edit freely.
  events: [
    { day: 'Friday', title: 'Live Music Night', detail: 'Live acoustic sets from 19:00. Book early.' },
    { day: 'Daily', title: 'Happy Hour', detail: 'Selected cocktails at special prices, 17:00 – 19:00.' },
  ],
};

// Apps Script web-app URL for logging reservations/orders to Google Sheets.
// Leave '' (default) and logging silently no-ops — WhatsApp still works.
// Set via env (REACT_APP_SHEETS_URL) or paste the deployed /exec URL here.
export const sheetsEndpoint = process.env.REACT_APP_SHEETS_URL || '';

export default restaurant;
