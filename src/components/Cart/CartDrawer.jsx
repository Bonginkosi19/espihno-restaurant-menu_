import React, { useState } from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useT } from '../../i18n';
import { waLink, buildOrderMsg, formatMoney } from '../../lib/whatsapp';
import { logOrder } from '../../lib/sheets';

const TYPES = [
  ['dinein', 'cart.dinein'],
  ['takeaway', 'cart.takeaway'],
  ['delivery', 'cart.delivery'],
];

export default function CartDrawer({ open, onClose }) {
  const { t } = useT();
  const { items, updateQty, remove, total, count } = useCart();
  const [type, setType] = useState('dinein');

  const orderTypeLabel = t(`cart.${type}`);
  const href = items.length
    ? waLink(buildOrderMsg({ items, orderType: orderTypeLabel }))
    : undefined;

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 z-[60] transition-opacity ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-zinc-950 border-l border-amber-400/20 z-[70] flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-label={t('cart.title')}
      >
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <h2 className="text-lg font-bold text-amber-400">
            {t('cart.title')} {count > 0 && `(${count})`}
          </h2>
          <button onClick={onClose} aria-label={t('common.close')} className="p-1 text-gray-400 hover:text-white">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="text-gray-500 text-sm text-center mt-10">{t('cart.empty')}</p>
          ) : (
            <ul className="space-y-3">
              {items.map((it) => (
                <li key={it.name} className="flex items-center gap-3 bg-zinc-900/60 rounded-lg p-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{it.name}</p>
                    <p className="text-xs text-amber-400/80">{it.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(it.name, it.qty - 1)}
                      aria-label="decrease"
                      className="p-1 rounded-full bg-zinc-800 text-gray-300 hover:text-white"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-5 text-center text-sm font-semibold">{it.qty}</span>
                    <button
                      onClick={() => updateQty(it.name, it.qty + 1)}
                      aria-label="increase"
                      className="p-1 rounded-full bg-zinc-800 text-gray-300 hover:text-white"
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      onClick={() => remove(it.name)}
                      aria-label={t('cart.remove')}
                      className="p-1 text-gray-500 hover:text-red-400"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-zinc-800 p-4 space-y-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-gray-500 mb-1.5">{t('cart.type')}</p>
              <div className="flex gap-1.5">
                {TYPES.map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setType(key)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      type === key ? 'bg-amber-400 text-black' : 'bg-zinc-800 text-gray-300'
                    }`}
                  >
                    {t(label)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between text-base font-bold">
              <span>{t('cart.total')}</span>
              <span className="text-amber-400">{formatMoney(total)}</span>
            </div>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logOrder({ items, orderType: orderTypeLabel, total })}
              className="block w-full text-center bg-green-500 hover:bg-green-400 text-black font-bold py-3 rounded-lg transition-colors"
            >
              {t('cart.order')}
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
