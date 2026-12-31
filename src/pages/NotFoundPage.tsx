import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="max-w-[720px] mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center animate-fade-rise">
      <p className="font-mono text-sm font-semibold text-[#C8281E] dark:text-[#F04438]">404</p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#101216] dark:text-white mt-2">
        Wrong turn on the highway
      </h1>
      <p className="mt-4 text-base text-[#4B5563] dark:text-[#9CA3AF] max-w-md mx-auto">
        The page you are looking for does not exist or may have moved. Head back to the showroom to
        keep browsing.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
        >
          Back to home
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center h-11 px-6 rounded-md border border-[#D1D5DB] dark:border-[#2B303B] text-sm font-semibold text-[#101216] dark:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] transition-colors"
        >
          Shop motorcycles
        </Link>
      </div>
    </div>
  );
}
