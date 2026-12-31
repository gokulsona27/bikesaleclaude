import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/compare', label: 'Compare' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { totalCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { ids: compareIds } = useCompare();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#0B0D10]/95 backdrop-blur-md border-b border-[#E4E7EC] dark:border-[#232730]">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-tight text-[#101216] dark:text-white whitespace-nowrap shrink-0"
        >
          Bike<span className="text-[#C8281E] dark:text-[#F04438]">Sale</span>
        </Link>

        {/* Zone 2: Primary Text Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 py-1 ${
                  isActive
                    ? 'text-[#101216] dark:text-white border-[#C8281E] dark:border-[#F04438]'
                    : 'text-[#4B5563] dark:text-[#9CA3AF] border-transparent hover:text-[#101216] dark:hover:text-white'
                }`
              }
            >
              {link.label}
              {link.to === '/compare' && compareIds.length > 0 && (
                <span className="ml-1.5 font-mono text-xs tabular-nums text-[#C8281E] dark:text-[#F04438]">
                  ({compareIds.length})
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Utility & Primary Bag Action */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] transition-colors shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved)`}
            className="relative w-10 h-10 inline-flex items-center justify-center rounded-md text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] transition-colors shrink-0"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 inline-flex items-center justify-center rounded-full bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] font-mono text-[10px] font-semibold tabular-nums">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`Cart (${totalCount} items)`}
            className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Cart</span>
            <span className="font-mono text-xs tabular-nums">({totalCount})</span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-md text-[#101216] dark:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] transition-colors shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white dark:bg-[#0B0D10] border-b border-[#E4E7EC] dark:border-[#232730] px-4 py-4 animate-fade-rise"
        >
          <div className="flex flex-col divide-y divide-[#F0F2F5] dark:divide-[#1C2028]">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `py-3 text-base font-medium flex items-center justify-between ${
                    isActive
                      ? 'text-[#C8281E] dark:text-[#F04438]'
                      : 'text-[#101216] dark:text-[#E5E7EB]'
                  }`
                }
              >
                <span>{link.label}</span>
                {link.to === '/compare' && compareIds.length > 0 && (
                  <span className="font-mono text-xs tabular-nums">{compareIds.length}/3</span>
                )}
              </NavLink>
            ))}
            <NavLink
              to="/wishlist"
              className="py-3 text-base font-medium flex items-center justify-between text-[#101216] dark:text-[#E5E7EB]"
            >
              <span>Wishlist</span>
              <span className="font-mono text-xs tabular-nums">{wishlistCount}</span>
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}
