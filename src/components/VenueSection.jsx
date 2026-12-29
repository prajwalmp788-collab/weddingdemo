import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { CornerBotanical, GoldDivider } from './BotanicalDecor';

export function VenueSection({ wedding }) {
  return (
    <section
      id="venue"
      className="relative scroll-mt-16 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center sm:mb-14"
        >
          <p className="font-ui text-[11px] font-medium uppercase tracking-[0.32em] text-[#8f6716]">
            Location &amp; Directions
          </p>
          <h2 className="font-display mt-2 text-4xl font-semibold text-[#173828] sm:text-5xl">
            Wedding Venue
          </h2>
          <GoldDivider className="mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="paper-card relative overflow-hidden rounded-[26px] border border-[#c19332]/40 p-5 sm:p-8 md:grid md:grid-cols-[1fr_1.2fr] md:items-stretch md:gap-8 md:p-9"
        >
          <CornerBotanical className="absolute -bottom-3 -left-3 h-24 w-24 -scale-y-100 opacity-50" />

          {/* Venue Details */}
          <div className="relative z-10 flex flex-col justify-center px-2 py-4 sm:py-6 md:py-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#c19332]/50 bg-[#173828]/8 text-[#173828]">
              <MapPin className="h-5 w-5" />
            </span>

            <h3 className="font-display mt-5 text-3xl font-semibold leading-snug text-[#173828] sm:text-4xl">
              {wedding.venueName}
            </h3>

            <p className="font-editorial mt-3 text-sm leading-relaxed text-[#523928] sm:text-base">
              {wedding.address}
            </p>

            <div className="my-6 h-[1px] w-24 bg-[#c19332]/55" />

            <p className="font-editorial text-xs italic text-[#725541] sm:text-sm">
              {wedding.dateDisplay} &middot; {wedding.timeDisplay}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={wedding.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#b58724]/70 bg-[#173828] px-7 py-3 font-ui text-xs font-medium uppercase tracking-[0.2em] text-[#faf4e6] shadow-[0_10px_24px_-10px_rgba(23,56,40,0.45)] transition-colors hover:bg-[#1f4a35] focus:outline-none focus:ring-2 focus:ring-[#c19332] focus:ring-offset-2 focus:ring-offset-[#faf5ea]"
              >
                <Navigation className="h-4 w-4 text-[#dfbe6c]" />
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
            </div>
          </div>

          {/* Embedded Google Maps Frame */}
          <div className="relative z-10 mt-6 overflow-hidden rounded-[20px] border border-[#c19332]/40 bg-[#ebe0c8] md:mt-0">
            <iframe
              title={`Map of ${wedding.venueName}`}
              src={wedding.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[290px] w-full border-0 sm:h-[340px] md:h-full md:min-h-[340px]"
              style={{ filter: 'sepia(0.18) saturate(0.86) contrast(0.96)' }}
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
