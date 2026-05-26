import React, { useState } from 'react';
import { LanguageProvider } from './i18n';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import PromoModal from './components/Promo/PromoModal';
import Menu from './components/Menu/Menu';
import Gallery from './components/Gallery/Gallery';
import Events from './components/Events/Events';
import ReservationForm from './components/Reservation/ReservationForm';
import Footer from './components/Footer';
import CartDrawer from './components/Cart/CartDrawer';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <LanguageProvider>
      <CartProvider>
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-amber-950 text-white">
          <Header onCartClick={() => setCartOpen(true)} />
          <PromoModal />
          <main>
            <Menu />
            <Gallery />
            <Events />
            <ReservationForm />
          </main>
          <Footer />
          <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        </div>
      </CartProvider>
    </LanguageProvider>
  );
}
