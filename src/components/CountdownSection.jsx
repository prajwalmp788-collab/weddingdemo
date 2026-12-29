import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GoldDivider } from './BotanicalDecor';

function calculateTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownSection({ wedding }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(wedding.isoDate));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(wedding.isoDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [wedding.isoDate]);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="relative scroll-mt-16 overflow-hidden px-4 py-16 sm:px-8 sm:py-24"
    >
      {/* Signature dark-green watercolor ink band */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#143123]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 80% at 15% 20%, rgba(212, 160, 42, 0.16), transparent 65%), radial-gradient(ellipse 55% 75% at 88% 82%, rgba(12, 30, 22, 0.72), transparent 70%)',
        }}
      />
      <div className="paper-grain-overlay absolute inset-0 opacity-30" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <p className="font-ui text-[11px] font-medium uppercase tracking-[0.32em] text-[#dfbe6c]">
          Counting Down the Moments
        </p>
        <h2 className="font-display mt-2 text-3xl font-semibold text-[#faf4e6] sm:text-5xl">
          Until We Say &ldquo;Forever&rdquo;
        </h2>
        <GoldDivider className="mt-4" />

        {timeLeft.finished ? (
          <div className="mt-10 rounded-2xl border border-[#dfbe6c]/40 bg-[#faf4e6]/10 px-6 py-10">
            <p className="font-display text-3xl italic text-[#f3d27a] sm:text-4xl">
              Today We Begin Our Forever
            </p>
            <p className="font-editorial mt-2 text-sm text-[#e9dec4]">
              Thank you for celebrating this auspicious day with us.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-12 sm:grid-cols-4 sm:gap-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative overflow-hidden rounded-t-[44px] rounded-b-2xl border border-[#d6b15c]/45 bg-[#faf5ea] px-4 py-6 shadow-[0_18px_34px_-16px_rgba(0,0,0,0.48)] sm:py-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 rounded-t-[38px] rounded-b-xl border border-[#c19332]/28"
                />
                <span className="font-display text-gold-foil relative z-10 block text-4xl font-semibold tabular-nums sm:text-5xl md:text-6xl">
                  {unit.value}
                </span>
                <span className="font-ui relative z-10 mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.26em] text-[#173828] sm:text-[11px]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <p className="font-editorial mt-8 text-sm italic text-[#e5d6b5]/90 sm:text-base">
          {wedding.dateDisplay} &middot; {wedding.venueShort}
        </p>
      </motion.div>
    </section>
  );
}
