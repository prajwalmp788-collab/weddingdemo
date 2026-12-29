import { GoldDivider, SacredLotusCrest } from './BotanicalDecor';

export function Footer({ config }) {
  const { couple, wedding, navigation } = config;

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#c19332]/30 bg-[#f2e8d2]/65 px-4 pb-24 pt-14 text-center sm:px-8 sm:pb-16 sm:pt-16">
      <div className="mx-auto max-w-3xl">
        <SacredLotusCrest className="mx-auto h-11 w-20 opacity-90" />

        <p className="font-display text-gold-foil mt-4 text-4xl font-semibold sm:text-5xl">
          {couple.brideFirst}{' '}
          <span className="font-script text-3xl font-normal text-[#173828] sm:text-4xl">
            &amp;
          </span>{' '}
          {couple.groomFirst}
        </p>

        <p className="font-editorial mt-2 text-sm italic text-[#634733] sm:text-base">
          {wedding.dateDisplay} &middot; {wedding.venueShort}
        </p>

        <p className="font-ui mt-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#8f6716]">
          {couple.hashtag}
        </p>

        <GoldDivider className="my-6" />

        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {navigation.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => jumpTo(item.id)}
                className="font-ui text-[10px] font-medium uppercase tracking-[0.2em] text-[#4f3626] transition-colors hover:text-[#173828]"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <p className="font-editorial mt-8 text-xs text-[#7a5d48]">
          Crafted with love, blessings, and timeless grace.
        </p>
      </div>
    </footer>
  );
}
