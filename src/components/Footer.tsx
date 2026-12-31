import { Link } from 'react-router-dom';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4E7EC] dark:border-[#232730] bg-[#F7F8FA] dark:bg-[#0E1116] mt-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3">
            <Link
              to="/"
              className="font-display text-xl font-bold tracking-tight text-[#101216] dark:text-white inline-block"
            >
              Bike<span className="text-[#C8281E] dark:text-[#F04438]">Sale</span>
            </Link>
            <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed max-w-xs">
              Curated motorcycles across five riding classes with transparent Indian Rupee pricing,
              side-by-side comparison, and showroom test rides.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#101216] dark:text-white mb-4">
              Motorcycles
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
              <li>
                <Link to="/shop" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  All Motorcycles
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Sport" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  Sport
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Street" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  Street Naked
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Adventure" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  Adventure Touring
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Cruiser" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  Cruisers
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Retro" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  Retro Classics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#101216] dark:text-white mb-4">
              Store
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
              <li>
                <Link to="/compare" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  Compare Bikes
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  About BikeSale
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#101216] dark:hover:text-white transition-colors">
                  Contact & Showrooms
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#101216] dark:text-white mb-4">
              Customer Desk
            </h3>
            <ul className="space-y-2.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
              <li>Bengaluru · Mumbai · Pune · Delhi NCR</li>
              <li className="font-mono tabular-nums">+91 80 4128 7740</li>
              <li>hello@bikesale.example</li>
              <li className="text-xs pt-2 text-[#6B7280] dark:text-[#9CA3AF]">
                All prices listed in Indian Rupees (INR). Demo storefront with local cart and checkout simulation.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E4E7EC] dark:border-[#232730] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
          <p>© {year} BikeSale. Fictional brands and catalog data created for demonstration.</p>
          <p>Prices shown exclude RTO & insurance unless selected in cart.</p>
        </div>
      </div>
    </footer>
  );
}
