import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt } from 'lucide-react';
import { EventFloralMotif, GoldDivider } from './BotanicalDecor';

const accentStyles = {
  haldi: {
    border: 'border-[#d49d27]/45',
    badge: 'bg-[#d49d27]/15 text-[#875e0c]',
    wash: 'radial-gradient(ellipse at top right, rgba(218, 165, 38, 0.18), transparent 62%)',
    rule: 'bg-[#d49d27]/50',
  },
  mehendi: {
    border: 'border-[#1d4832]/38',
    badge: 'bg-[#173828]/10 text-[#173828]',
    wash: 'radial-gradient(ellipse at top right, rgba(23, 56, 40, 0.14), transparent 62%)',
    rule: 'bg-[#1d4832]/40',
  },
  wedding: {
    border: 'border-[#b88924]/50',
    badge: 'bg-[#b88924]/15 text-[#7f5911]',
    wash: 'radial-gradient(ellipse at top right, rgba(193, 147, 50, 0.2), transparent 62%)',
    rule: 'bg-[#b88924]/55',
  },
  reception: {
    border: 'border-[#1f3b2e]/42',
    badge: 'bg-[#173828]/12 text-[#173828]',
    wash: 'radial-gradient(ellipse at top right, rgba(23, 56, 40, 0.16), transparent 64%)',
    rule: 'bg-[#c19332]/50',
  },
};

export function EventsSection({ events }) {
  return (
    <section
      id="events"
      className="relative scroll-mt-16 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="font-ui text-[11px] font-medium uppercase tracking-[0.32em] text-[#8f6716]">
            The Celebrations
          </p>
          <h2 className="font-display mt-2 text-4xl font-semibold text-[#173828] sm:text-5xl">
            Wedding Events
          </h2>
          <GoldDivider className="mt-4" />
          <p className="font-editorial mx-auto mt-4 max-w-lg text-sm text-[#5e432f] sm:text-base">
            Four moments steeped in tradition, laughter, and floral splendor.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          {events.map((event, idx) => {
            const style = accentStyles[event.accent] || accentStyles.wedding;
            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className={`paper-card relative overflow-hidden rounded-[22px] border ${style.border} p-7 transition-shadow duration-500 hover:shadow-[0_22px_44px_-20px_rgba(23,56,40,0.28)] sm:p-9`}
              >
                {/* Watercolor wash accent unique to each event */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ backgroundImage: style.wash }}
                />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 font-ui text-[10px] font-semibold uppercase tracking-[0.22em] ${style.badge}`}
                    >
                      Event {event.number}
                    </span>
                    <h3 className="font-display mt-3 text-3xl font-semibold text-[#173828] sm:text-4xl">
                      {event.title}
                    </h3>
                    <p className="font-display text-base italic text-[#8f6716] sm:text-lg">
                      {event.subtitle}
                    </p>
                  </div>

                  {/* Unique floral emblem */}
                  <EventFloralMotif
                    type={event.accent}
                    className="h-20 w-20 shrink-0 sm:h-24 sm:w-24"
                  />
                </div>

                <div className={`relative z-10 my-5 h-[1px] w-full ${style.rule}`} />

                <p className="font-editorial relative z-10 text-sm leading-relaxed text-[#523928]">
                  {event.description}
                </p>

                <dl className="relative z-10 mt-6 space-y-2.5 font-editorial text-sm text-[#352318]">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 shrink-0 text-[#b58724]" />
                    <dt className="sr-only">Date</dt>
                    <dd className="font-medium">{event.date}</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-[#b58724]" />
                    <dt className="sr-only">Time</dt>
                    <dd>{event.time}</dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b58724]" />
                    <dt className="sr-only">Venue</dt>
                    <dd>{event.venue}</dd>
                  </div>
                  {event.attire ? (
                    <div className="flex items-start gap-3 pt-1">
                      <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-[#173828]/80" />
                      <dt className="sr-only">Dress Code</dt>
                      <dd className="italic text-[#6d503b]">{event.attire}</dd>
                    </div>
                  ) : null}
                </dl>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
