import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SHOWROOMS } from '../data/storeContent';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(SHOWROOMS[0].city);
  const [topic, setTopic] = useState('Test ride inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please include a brief message (at least 10 characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 animate-fade-rise">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

      <div className="pb-8 border-b border-[#E4E7EC] dark:border-[#232730]">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#101216] dark:text-white">
          Contact & showrooms
        </h1>
        <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
          Questions about financing, delivery cities, or booking a group test ride? Reach our desk.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
        {/* Form */}
        <div className="p-6 sm:p-8 rounded-lg bg-[#F7F8FA] dark:bg-[#13161C] border border-[#E4E7EC] dark:border-[#232730]">
          {submitted ? (
            <div className="space-y-4 py-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#16A34A] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-xl font-bold text-[#101216] dark:text-white">
                    Message received
                  </h2>
                  <p className="mt-1.5 text-sm text-[#4B5563] dark:text-[#9CA3AF]">
                    Thanks, {name.trim()}. Your {topic.toLowerCase()} for our {city} hub has been
                    recorded in this demo preview.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="h-10 px-5 rounded-md bg-[#101216] dark:bg-white text-white dark:text-[#0B0D10] text-sm font-semibold"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#101216] dark:text-white mb-2">
                Send a message
              </h2>

              {error && (
                <p className="p-3 rounded-md bg-[#FEF2F2] dark:bg-[#2A1414] border border-[#FECACA] dark:border-[#7F1D1D] text-xs font-medium text-[#991B1B] dark:text-[#FCA5A5]">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-name" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                    Full name
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Vikram Rao"
                    className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="ct-email" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                    Email address
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vikram@example.com"
                    className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-city" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                    Nearest hub
                  </label>
                  <select
                    id="ct-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                  >
                    {SHOWROOMS.map((s) => (
                      <option key={s.id} value={s.city}>
                        {s.city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="ct-topic" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                    Topic
                  </label>
                  <select
                    id="ct-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-10 px-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                  >
                    <option>Test ride inquiry</option>
                    <option>On-road & RTO quotation</option>
                    <option>Doorstep delivery availability</option>
                    <option>EMI & financing options</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="ct-message" className="block text-xs font-medium text-[#374151] dark:text-[#D1D5DB] mb-1.5">
                  Message
                </label>
                <textarea
                  id="ct-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which model you are interested in and when you would like to visit."
                  className="w-full p-3 rounded-md bg-white dark:bg-[#0B0D10] border border-[#D1D5DB] dark:border-[#2B303B] text-sm text-[#101216] dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="h-11 px-6 rounded-md bg-[#C8281E] hover:bg-[#A82018] dark:bg-[#F04438] dark:hover:bg-[#FF5B50] text-white dark:text-[#0B0D10] text-sm font-semibold transition-colors"
              >
                Send message
              </button>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                Demo form: submissions validate locally with no backend server.
              </p>
            </form>
          )}
        </div>

        {/* Showroom Directory */}
        <div className="space-y-6">
          <div className="flex flex-wrap gap-6 pb-6 border-b border-[#E4E7EC] dark:border-[#232730] text-sm">
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C8281E] dark:text-[#F04438]" />
              <span className="font-mono tabular-nums text-[#101216] dark:text-white">
                +91 80 4128 7740
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C8281E] dark:text-[#F04438]" />
              <span className="text-[#101216] dark:text-white">hello@bikesale.example</span>
            </div>
          </div>

          <div className="divide-y divide-[#E4E7EC] dark:divide-[#232730]">
            {SHOWROOMS.map((hub) => (
              <div key={hub.id} className="py-5 first:pt-0">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C8281E] dark:text-[#F04438] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#101216] dark:text-white">
                      {hub.city} — {hub.area}
                    </h3>
                    <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] mt-1">
                      {hub.address}
                    </p>
                    <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-2 font-mono tabular-nums">
                      {hub.phone} · {hub.hours}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
