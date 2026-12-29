/**
 * Traditional Indian watercolor floral ornaments, gold dividers, corner motifs,
 * and unique event illustrations for Haldi, Mehendi, Wedding & Reception.
 */

export function GoldDivider({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex items-center justify-center gap-3 ${className}`}
    >
      <span className="gold-rule block w-16 sm:w-28" />
      <svg
        width="34"
        height="18"
        viewBox="0 0 34 18"
        fill="none"
        className="shrink-0 text-[#b58724]"
      >
        <path
          d="M17 1.5C15.1 4.6 13.8 7 13.8 9.2C13.8 11.4 15.2 13 17 13C18.8 13 20.2 11.4 20.2 9.2C20.2 7 18.9 4.6 17 1.5Z"
          fill="currentColor"
          fillOpacity="0.88"
        />
        <path
          d="M17 13C14 13 11 11.2 8.2 8.2C7.4 11.1 9.1 13.7 12.1 14.3C14 14.7 15.7 14 17 13Z"
          fill="#1f4933"
          fillOpacity="0.8"
        />
        <path
          d="M17 13C20 13 23 11.2 25.8 8.2C26.6 11.1 24.9 13.7 21.9 14.3C20 14.7 18.3 14 17 13Z"
          fill="#1f4933"
          fillOpacity="0.8"
        />
        <circle cx="4" cy="9" r="1.6" fill="currentColor" />
        <circle cx="30" cy="9" r="1.6" fill="currentColor" />
      </svg>
      <span className="gold-rule block w-16 sm:w-28" />
    </div>
  );
}

export function CornerBotanical({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Delicate gold curved vine */}
      <path
        d="M8 172C22 112 68 48 168 12"
        stroke="#b58724"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M12 128C46 92 84 62 128 46"
        stroke="#1b432e"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Dark green mango/ashoka leaves */}
      <path
        d="M36 122C16 96 14 68 28 48C48 64 52 94 36 122Z"
        fill="#193d2b"
        fillOpacity="0.86"
      />
      <path
        d="M66 86C52 54 62 28 84 18C96 42 90 68 66 86Z"
        fill="#245139"
        fillOpacity="0.78"
      />
      <path
        d="M104 54C108 26 128 12 152 10C148 36 132 52 104 54Z"
        fill="#193d2b"
        fillOpacity="0.76"
      />
      <path
        d="M52 128C78 118 106 118 126 132C102 146 72 146 52 128Z"
        fill="#2b5d42"
        fillOpacity="0.62"
      />
      {/* Tiny mustard marigold & ivory jasmine buds */}
      <circle cx="88" cy="70" r="8" fill="#d9a124" fillOpacity="0.88" />
      <circle cx="88" cy="70" r="4" fill="#f3cd63" />
      <circle cx="122" cy="36" r="5" fill="#fcf7eb" stroke="#cbb582" strokeWidth="1" />
      <circle cx="48" cy="96" r="5.5" fill="#fcf7eb" stroke="#cbb582" strokeWidth="1" />
      <circle cx="146" cy="24" r="3" fill="#c19332" />
      <circle cx="62" cy="144" r="3.5" fill="#d9a124" fillOpacity="0.75" />
    </svg>
  );
}

export function SacredLotusCrest({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 76"
      fill="none"
      className={className}
    >
      <path
        d="M60 8C53 20 49 32 49 42C49 51 54 57 60 57C66 57 71 51 71 42C71 32 67 20 60 8Z"
        fill="#c7972f"
        fillOpacity="0.9"
      />
      <path
        d="M49 50C38 45 29 36 24 22C22 36 28 49 41 55C46 57 52 57 56 55"
        fill="#1a402d"
        fillOpacity="0.82"
      />
      <path
        d="M71 50C82 45 91 36 96 22C98 36 92 49 79 55C74 57 68 57 64 55"
        fill="#1a402d"
        fillOpacity="0.82"
      />
      <path
        d="M40 58C26 56 14 48 8 36C12 50 22 61 38 64C48 66 55 64 60 61C65 64 72 66 82 64C98 61 108 50 112 36C106 48 94 56 80 58"
        stroke="#b58724"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="#dfbe6c"
        fillOpacity="0.35"
      />
      <circle cx="60" cy="40" r="3.5" fill="#faf4e6" />
      <circle cx="60" cy="68" r="2.2" fill="#b58724" />
    </svg>
  );
}

/**
 * Unique floral emblem for each wedding event card.
 */
export function EventFloralMotif({ type, className = '' }) {
  if (type === 'haldi') {
    return (
      <svg aria-hidden="true" viewBox="0 0 96 96" fill="none" className={className}>
        {/* Radiant Marigold Blossom */}
        <circle cx="48" cy="48" r="36" fill="#e6b032" fillOpacity="0.16" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <ellipse
            key={deg}
            cx="48"
            cy="26"
            rx="7"
            ry="13"
            fill={deg % 60 === 0 ? '#dca01e' : '#eab83a'}
            transform={`rotate(${deg} 48 48)`}
          />
        ))}
        <circle cx="48" cy="48" r="14" fill="#c78312" />
        <circle cx="48" cy="48" r="7" fill="#f7d56c" />
        <path
          d="M16 74C24 62 34 58 40 62C36 72 26 78 16 74Z"
          fill="#224c34"
        />
        <path
          d="M80 74C72 62 62 58 56 62C60 72 70 78 80 74Z"
          fill="#224c34"
        />
      </svg>
    );
  }

  if (type === 'mehendi') {
    return (
      <svg aria-hidden="true" viewBox="0 0 96 96" fill="none" className={className}>
        {/* Botanical Henna Paisley Mandala */}
        <circle cx="48" cy="48" r="36" fill="#1b432e" fillOpacity="0.12" />
        <circle cx="48" cy="48" r="28" stroke="#1c442f" strokeWidth="1.5" strokeDasharray="3 4" />
        <path
          d="M48 16C62 28 70 42 64 58C59 71 44 77 33 69C22 61 24 44 37 38C45 34 52 38 51 45C50 51 43 52 40 48"
          stroke="#193d2b"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="#295b40"
          fillOpacity="0.22"
        />
        <circle cx="48" cy="24" r="2.8" fill="#c19332" />
        <circle cx="67" cy="42" r="2.8" fill="#c19332" />
        <circle cx="29" cy="44" r="2.8" fill="#c19332" />
        <circle cx="48" cy="76" r="2.8" fill="#c19332" />
        <path d="M18 32Q26 22 36 22" stroke="#b58724" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M78 64Q70 74 60 74" stroke="#b58724" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'wedding') {
    return (
      <svg aria-hidden="true" viewBox="0 0 96 96" fill="none" className={className}>
        {/* Sacred Kalash & Lotus */}
        <circle cx="48" cy="48" r="36" fill="#c19332" fillOpacity="0.14" />
        {/* Mango leaves */}
        <path d="M48 42C36 30 28 24 26 16C34 19 42 26 48 42Z" fill="#1a402d" />
        <path d="M48 42C60 30 68 24 70 16C62 19 54 26 48 42Z" fill="#1a402d" />
        <path d="M48 42C44 26 44 18 48 12C52 18 52 26 48 42Z" fill="#2c5d42" />
        {/* Coconut */}
        <circle cx="48" cy="36" r="9" fill="#7c4f2a" />
        {/* Brass Kalash pot */}
        <ellipse cx="48" cy="45" rx="12" ry="4" fill="#d8a93e" />
        <path
          d="M35 46C27 56 29 73 48 76C67 73 69 56 61 46Z"
          fill="#c49027"
          stroke="#8a6113"
          strokeWidth="1.5"
        />
        <path d="M32 61C40 65 56 65 64 61" stroke="#f5dfa0" strokeWidth="1.6" />
        <circle cx="48" cy="56" r="2.6" fill="#fcf5e3" />
      </svg>
    );
  }

  // Reception: Glowing Lantern & Botanical Crescent
  return (
    <svg aria-hidden="true" viewBox="0 0 96 96" fill="none" className={className}>
      <circle cx="48" cy="48" r="36" fill="#173828" fillOpacity="0.13" />
      <line x1="48" y1="10" x2="48" y2="26" stroke="#b58724" strokeWidth="2" />
      <path d="M38 28H58L62 34H34L38 28Z" fill="#a87b1e" />
      <rect x="35" y="34" width="26" height="32" rx="10" fill="#f3d27a" fillOpacity="0.88" stroke="#9e7117" strokeWidth="2" />
      <ellipse cx="48" cy="50" rx="6" ry="9" fill="#fff7dd" />
      <path d="M38 66H58L54 72H42L38 66Z" fill="#a87b1e" />
      <circle cx="24" cy="36" r="2" fill="#c7972f" />
      <circle cx="72" cy="30" r="2.2" fill="#c7972f" />
      <circle cx="76" cy="56" r="1.8" fill="#1b432e" />
      <circle cx="20" cy="58" r="2" fill="#1b432e" />
      <path d="M22 70Q48 84 74 70" stroke="#1b432e" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}
