import { useState } from 'react';
import { FiHeart, FiMenu, FiSearch, FiShoppingCart, FiUser, FiX } from 'react-icons/fi';
import { NAV_ITEMS } from '../../data/storeContent';

export function Navbar({ currentRoute, cartCount, onNavigate, onOpenCart }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function go(route) {
    onNavigate(route);
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 md:h-[92px] md:px-14">
        <button
          onClick={() => go('home')}
          className="font-brand flex items-center gap-2 text-2xl font-bold text-black md:text-3xl"
        >
          <svg viewBox="0 0 50 32" fill="none" className="h-8 w-12">
            <path d="M17.2 29.5L4.5 6.8L9.6 2.5L22.3 25.2L17.2 29.5Z" fill="#D4A64A" />
            <path d="M32.8 29.5L45.5 6.8L40.4 2.5L27.7 25.2L32.8 29.5Z" fill="#B88E2F" />
            <path d="M25 16.4L34.2 2.5H40.4L28.1 21.1L25 16.4Z" fill="#C89B3C" />
            <path d="M25 16.4L15.8 2.5H9.6L21.9 21.1L25 16.4Z" fill="#E0B85C" />
            <path d="M2 29.5L13.4 9.2L16.5 14.8L8.2 29.5H2Z" fill="#B88E2F" />
            <path d="M48 29.5L36.6 9.2L33.5 14.8L41.8 29.5H48Z" fill="#997422" />
          </svg>
          <span>Furniro</span>
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-14 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.route}
              onClick={() => go(item.route)}
              className={`text-base font-medium transition-colors ${
                currentRoute === item.route ? 'text-[#B88E2F]' : 'text-black hover:text-[#B88E2F]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action icons */}
        <div className="flex items-center gap-4">
          <button onClick={() => go('shop')} aria-label="Account" className="hidden p-2 hover:text-[#B88E2F] sm:block">
            <FiUser className="h-5 w-5" />
          </button>
          <button onClick={() => go('shop')} aria-label="Search" className="p-2 hover:text-[#B88E2F]">
            <FiSearch className="h-5 w-5" />
          </button>
          <button onClick={onOpenCart} aria-label="Favorites" className="hidden p-2 hover:text-[#B88E2F] sm:block">
            <FiHeart className="h-5 w-5" />
          </button>
          <button onClick={onOpenCart} aria-label="Cart" className="relative p-2 hover:text-[#B88E2F]">
            <FiShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B88E2F] px-1 text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="p-2 md:hidden"
          >
            {mobileOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav className="flex flex-col border-t border-black/10 bg-white px-6 py-4 md:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.route}
              onClick={() => go(item.route)}
              className="border-b border-black/5 py-3 text-left text-base font-medium"
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}