import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import {
  CornerBotanical,
  GoldDivider,
  SacredLotusCrest,
} from './BotanicalDecor';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

export function InvitationSection({ config }) {
  const { couple, wedding, invitation } = config;

  return (
    <section
      id="invitation"
      className="relative scroll-mt-16 px-4 py-16 sm:px-8 sm:py-24"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.22 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.14 } },
        }}
        className="paper-card relative mx-auto max-w-3xl overflow-hidden rounded-[26px] border border-[#c8a24b]/40 px-6 py-12 text-center sm:px-12 sm:py-16 md:px-16"
      >
        {/* Inner antique gold double hairline border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#b58724]/30 sm:inset-4"
        />

        {/* Subtle botanical corners */}
        <CornerBotanical className="absolute -left-2 -top-2 h-24 w-24 opacity-60 sm:h-32 sm:w-32" />
        <CornerBotanical className="absolute -right-2 -top-2 h-24 w-24 -scale-x-100 opacity-60 sm:h-32 sm:w-32" />
        <CornerBotanical className="absolute -bottom-2 -left-2 h-20 w-20 -scale-y-100 opacity-50 sm:h-28 sm:w-28" />
        <CornerBotanical className="absolute -bottom-2 -right-2 h-20 w-20 scale-[-1] opacity-50 sm:h-28 sm:w-28" />

        <motion.div variants={fadeUp} className="relative z-10 flex flex-col items-center">
          <SacredLotusCrest className="mb-3 h-12 w-20 sm:h-14 sm:w-24" />
          <p className="font-display text-sm tracking-[0.2em] text-[#8f6716] sm:text-base">
            {invitation.invocation}
          </p>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="font-display relative z-10 mt-5 text-3xl font-semibold leading-tight text-[#173828] sm:text-4xl md:text-5xl"
        >
          {invitation.heading}
        </motion.h2>

        <motion.div variants={fadeUp} className="relative z-10 my-5">
          <GoldDivider />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="font-editorial relative z-10 mx-auto max-w-xl text-base leading-relaxed text-[#4f3626] sm:text-lg"
        >
          {invitation.message}
        </motion.p>

        {/* Bride & Groom Names with family blessings */}
        <motion.div
          variants={fadeUp}
          className="relative z-10 mt-9 grid items-center gap-6 sm:mt-11 sm:grid-cols-[1fr_auto_1fr] sm:gap-5"
        >
          <div className="space-y-1.5">
            <p className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#8f6716]">
              The Bride
            </p>
            <h3 className="font-display text-gold-foil text-3xl font-semibold sm:text-4xl">
              {couple.brideFull}
            </h3>
            <p className="font-editorial text-xs italic text-[#6d503b] sm:text-sm">
              {couple.brideParents}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center">
            <span className="font-script text-4xl text-[#173828] sm:text-5xl">
              &amp;
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#8f6716]">
              The Groom
            </p>
            <h3 className="font-display text-gold-foil text-3xl font-semibold sm:text-4xl">
              {couple.groomFull}
            </h3>
            <p className="font-editorial text-xs italic text-[#6d503b] sm:text-sm">
              {couple.groomParents}
            </p>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="relative z-10 my-8">
          <GoldDivider />
        </motion.div>

        {/* Wedding Date, Time, Venue details */}
        <motion.div
          variants={fadeUp}
          className="relative z-10 grid gap-5 sm:grid-cols-3 sm:gap-6"
        >
          <div className="flex flex-col items-center gap-1.5 px-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c19332]/45 bg-[#173828]/6 text-[#173828]">
              <Calendar className="h-4 w-4" />
            </span>
            <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8f6716]">
              Wedding Date
            </p>
            <p className="font-display text-lg font-semibold text-[#2f1f14]">
              {wedding.dateDisplay}
            </p>
          </div>

          <div className="flex flex-col items-center gap-1.5 border-y border-[#c19332]/25 py-5 sm:border-x sm:border-y-0 sm:px-3 sm:py-0">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c19332]/45 bg-[#173828]/6 text-[#173828]">
              <Clock className="h-4 w-4" />
            </span>
            <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8f6716]">
              Ceremony Time
            </p>
            <p className="font-display text-lg font-semibold text-[#2f1f14]">
              {wedding.timeDisplay}
            </p>
          </div>

          <div className="flex flex-col items-center gap-1.5 px-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c19332]/45 bg-[#173828]/6 text-[#173828]">
              <MapPin className="h-4 w-4" />
            </span>
            <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8f6716]">
              Wedding Venue
            </p>
            <p className="font-display text-lg font-semibold text-[#2f1f14]">
              {wedding.venueName}
            </p>
          </div>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="font-display relative z-10 mt-9 text-base italic text-[#6d503b] sm:text-lg"
        >
          {invitation.closingNote}
        </motion.p>
      </motion.div>
    </section>
  );
}
