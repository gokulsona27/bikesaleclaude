import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HERO_IMAGE } from '../data/assets';
import { ABOUT_METRICS, SHOWROOMS } from '../data/storeContent';

export function AboutPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-rise">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About BikeSale' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <p className="text-xs font-medium text-[#C8281E] dark:text-[#F04438] mb-2">
            Our approach
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#101216] dark:text-white">
            Built to make buying a motorcycle clear and honest.
          </h1>
          <p className="mt-5 text-base text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
            BikeSale brings five independent motorcycle marques under one transparent roof. Every
            model page shows realistic Indian ex-showroom pricing, honest kerb weights, mileage
            expectations, and side-by-side specification comparisons—without hidden handling fees
            or pushy showroom calls.
          </p>
          <p className="mt-4 text-base text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
            Whether you are commuting through weekday traffic in Bengaluru or preparing for a
            monsoon loop through the Western Ghats, our team prepares test ride fleets so you can
            judge ergonomics and comfort firsthand before reserving.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
            >
              Browse lineup
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center h-11 px-6 rounded-md border border-[#D1D5DB] dark:border-[#2B303B] text-sm font-semibold text-[#101216] dark:text-white hover:bg-[#F4F5F7] dark:hover:bg-[#191D24] transition-colors"
            >
              Visit a showroom
            </Link>
          </div>
        </div>

        <div className="aspect-[16/10] rounded-lg overflow-hidden border border-[#E4E7EC] dark:border-[#232730]">
          <img
            src={HERO_IMAGE}
            alt="BikeSale minimalist showroom interior"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Metrics */}
      <section className="mt-16 py-10 border-y border-[#E4E7EC] dark:border-[#232730] grid grid-cols-2 lg:grid-cols-4 gap-8">
        {ABOUT_METRICS.map((item) => (
          <div key={item.label}>
            <p className="font-mono text-3xl font-bold tabular-nums text-[#101216] dark:text-white">
              {item.value}
            </p>
            <p className="mt-1 text-sm text-[#4B5563] dark:text-[#9CA3AF]">{item.label}</p>
          </div>
        ))}
      </section>

      {/* Standards */}
      <section className="mt-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101216] dark:text-white mb-8">
          Three showroom standards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: '01. Itemised INR pricing',
              body: 'Every motorcycle displays ex-showroom pricing upfront alongside optional estimates for RTO registration and comprehensive insurance.',
            },
            {
              title: '02. Timed 40-minute test rides',
              body: 'Book a slot online and ride real city and bypass stretches with a clean fleet maintained by factory-trained technicians.',
            },
            {
              title: '03. Verified handover checklist',
              body: 'Every delivery—showroom pickup or insured flatbed drop—includes a 32-point pre-delivery inspection signed with you.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="p-6 rounded-lg bg-[#F7F8FA] dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730]"
            >
              <h3 className="font-display text-lg font-semibold text-[#101216] dark:text-white">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#4B5563] dark:text-[#9CA3AF] leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Hubs */}
      <section className="mt-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101216] dark:text-white mb-8">
          Experience hubs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SHOWROOMS.map((hub) => (
            <div
              key={hub.id}
              className="p-5 rounded-lg border border-[#E4E7EC] dark:border-[#232730] bg-white dark:bg-[#13161C]"
            >
              <h3 className="font-display text-lg font-semibold text-[#101216] dark:text-white">
                {hub.city}
              </h3>
              <p className="text-xs font-medium text-[#C8281E] dark:text-[#F04438] mt-0.5">
                {hub.area}
              </p>
              <p className="text-xs text-[#4B5563] dark:text-[#9CA3AF] mt-3 leading-relaxed">
                {hub.address}
              </p>
              <p className="text-xs font-mono tabular-nums text-[#374151] dark:text-[#D1D5DB] mt-3">
                {hub.phone}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
