import { restaurant } from '../config/restaurant';

// "E255" -> 255 ; "Market Price" -> null
export function parsePrice(price) {
  if (typeof price !== 'string') return null;
  const n = parseInt(price.replace(/[^0-9]/g, ''), 10);
  return Number.isFinite(n) && /\d/.test(price) ? n : null;
}

export function formatMoney(amount) {
  return `${restaurant.currency}${amount}`;
}

// Build a wa.me deep link. Number must be digits-only intl format.
export function waLink(text) {
  const num = String(restaurant.whatsapp).replace(/[^0-9]/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

export function buildReservationMsg({ name, date, time, party, notes }) {
  const lines = [
    `*New reservation — ${restaurant.name}*`,
    name && `Name: ${name}`,
    date && `Date: ${date}`,
    time && `Time: ${time}`,
    party && `Guests: ${party}`,
    notes && `Notes: ${notes}`,
  ].filter(Boolean);
  return lines.join('\n');
}

export function buildOrderMsg({ items, orderType }) {
  const lines = [`*New order — ${restaurant.name}*`];
  if (orderType) lines.push(`Type: ${orderType}`);
  lines.push('');
  let total = 0;
  items.forEach((it) => {
    const unit = parsePrice(it.price) || 0;
    const lineTotal = unit * it.qty;
    total += lineTotal;
    lines.push(`${it.qty} x ${it.name} — ${formatMoney(lineTotal)}`);
  });
  lines.push('');
  lines.push(`*Total: ${formatMoney(total)}*`);
  return lines.join('\n');
}
