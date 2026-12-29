import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { BrushRevealPortrait } from './BrushRevealPortrait';
import { CornerBotanical, GoldDivider } from './BotanicalDecor';
import { FloatingPetals } from './FloatingPetals';

export function HeroSection({ config, isOpen, onOpenInvitation }) {
  const { couple, hero } = config;

  return (
    <section
      id="hero"
      className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-5 py-10 sm:px-8 sm:py-14"
    >
      {/* Floating flower petals & antique-gold particles */}
      <FloatingPetals density={26} className="absolute inset-0 z-10 h-full w-full" />

      {/* Delicate botanical watercolor corners */}
      <CornerBotanical className="absolute -left-2 -top-2 z-10 h-28 w-28 sm:h-40 sm:w-40 md:h-48 md:w-48 opacity-85" />
      <CornerBotanical className="absolute -right-2 -top-2 z-10 h-28 w-28 sm:h-40 sm:w-40 md:h-48 md:w-48 -scale-x-100 opacity-85" />
      <CornerBotanical className="absolute -bottom-3 -left-3 z-10 h-24 w-24 sm:h-36 sm:w-36 -scale-y-100 opacity-65" />
      <CornerBotanical className="absolute -bottom-3 -right-3 z-10 h-24 w-24 sm:h-36 sm:w-36 scale-[-1] opacity-65" />

      {/* Dark-green & gold ambient watercolor corner flecks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(23, 56, 40, 0.36) 0%, transparent 70%)',
          filter: 'blur(34px)',
        }}
      />

      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Eyebrow: "Together Forever" */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-1 flex items-center gap-2.5"
        >
          <span className="h-[1px] w-7 bg-[#b58724]/70 sm:w-10" />
          <p className="font-ui text-[11px] font-medium uppercase tracking-[0.34em] text-[#173828] sm:text-xs">
            {hero.eyebrow}
          </p>
          <span className="h-[1px] w-7 bg-[#b58724]/70 sm:w-10" />
        </motion.div>

        {/* Subtitle: "Two Hearts, One Beautiful Journey" */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mb-3 text-lg italic tracking-wide text-[#6b4d38] sm:mb-4 sm:text-xl md:text-2xl"
        >
          {hero.tagline}
        </motion.p>

        {/* Signature Brush-Stroke Couple Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="my-1 w-full sm:my-2"
        >
          <BrushRevealPortrait photo={hero.couplePhoto} />
        </motion.div>

        {/* Couple Names in Antique Gold Typography */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 sm:mt-3"
        >
          <h1 className="font-display text-gold-foil text-[3.1rem] font-semibold leading-[1.02] tracking-[0.03em] sm:text-6xl md:text-7xl">
            <span>{couple.brideFirst}</span>
            <span className="font-script mx-2.5 text-[2.9rem] font-normal text-[#173828] sm:mx-4 sm:text-6xl">
              &amp;
            </span>
            <span>{couple.groomFirst}</span>
          </h1>
          <GoldDivider className="mt-3 sm:mt-4" />
          <p className="font-ui mt-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#5e432f] sm:text-xs">
            {hero.dateLabel}
          </p>
        </motion.div>

        {/* Open Invitation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.98, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 sm:mt-8"
        >
          <motion.button
            type="button"
            onClick={onOpenInvitation}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex min-h-[50px] items-center gap-3 overflow-hidden rounded-full border border-[#b58724]/80 bg-[#173828] px-8 py-3.5 font-ui text-xs font-medium uppercase tracking-[0.24em] text-[#faf3e0] shadow-[0_14px_30px_-10px_rgba(23,56,40,0.48)] transition-colors hover:bg-[#1e4733] focus:outline-none focus:ring-2 focus:ring-[#c19332] focus:ring-offset-2 focus:ring-offset-[#faf5ea] sm:px-10 sm:text-[13px]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#dfbe6c] transition-transform duration-500 group-hover:rotate-12" />
            <span>{isOpen ? 'View Invitation' : hero.ctaLabel}</span>
            <ChevronDown className="h-4 w-4 text-[#dfbe6c] transition-transform duration-300 group-hover:translate-y-0.5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
