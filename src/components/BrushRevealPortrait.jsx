import { motion } from 'framer-motion';

/**
 * SIGNATURE HERO VISUAL ELEMENT
 * Recreates the artistic watercolor brush-stroke couple photograph effect:
 *  - Irregular organic paint-brush shape (never a rectangle or simple circle)
 *  - Layered dark forest-green & charcoal-black ink splashes around edges
 *  - Delicate mustard-yellow watercolor paint splatters
 *  - Diagonal animated brush-stroke reveal animation on mount
 *  - Gentle continuous cinematic Ken Burns zoom on the natural portrait
 */
export function BrushRevealPortrait({ photo }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[290px] sm:max-w-[390px] md:max-w-[430px] items-center justify-center select-none">
      {/* Ambient dark-green & gold back-bleed wash */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.84 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -inset-6 sm:-inset-9"
        style={{
          background:
            'radial-gradient(ellipse 46% 42% at 24% 28%, rgba(16, 46, 32, 0.28), transparent 72%), radial-gradient(ellipse 40% 38% at 78% 72%, rgba(212, 157, 39, 0.24), transparent 70%), radial-gradient(ellipse 38% 36% at 74% 22%, rgba(23, 25, 22, 0.14), transparent 68%)',
          filter: 'blur(20px)',
        }}
      />

      <svg
        viewBox="0 0 600 720"
        className="relative z-10 h-auto w-full overflow-visible drop-shadow-[0_22px_34px_rgba(18,38,27,0.16)]"
        role="img"
        aria-label={photo.alt}
      >
        <defs>
          {/* Organic wet-on-wet bristle displacement filter for brush edges */}
          <filter id="brushDisplace" x="-18%" y="-18%" width="136%" height="136%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.018 0.032"
              numOctaves="4"
              seed="11"
              result="turb"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="turb"
              scale="24"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Finer splash filter for outer ink droplets & dry-brush streaks */}
          <filter id="inkSplatterFilter" x="-22%" y="-22%" width="144%" height="144%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035"
              numOctaves="3"
              seed="23"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="13"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Animated brush-stroke mask that sweeps across the portrait */}
          <mask id="coupleBrushMask">
            <rect width="600" height="720" fill="black" />
            <g filter="url(#brushDisplace)">
              {/* Core irregular painted canvas silhouette */}
              <motion.path
                d="M112,155 C165,86 305,66 420,96 C508,118 548,210 538,332 C532,422 544,515 492,586 C434,660 282,666 176,626 C88,592 54,484 62,368 C68,284 72,208 112,155 Z"
                fill="white"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.05, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformBox: 'view-box', transformOrigin: '300px 360px' }}
              />
              {/* Expressive sweeping diagonal brush reveal strokes */}
              <motion.path
                d="M52,250 C175,180 345,140 520,122"
                stroke="white"
                strokeWidth="128"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.32, 0, 0.2, 1] }}
              />
              <motion.path
                d="M40,390 C190,320 380,275 562,258"
                stroke="white"
                strokeWidth="148"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, delay: 0.42, ease: [0.32, 0, 0.2, 1] }}
              />
              <motion.path
                d="M66,528 C210,468 380,435 552,415"
                stroke="white"
                strokeWidth="148"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, delay: 0.62, ease: [0.32, 0, 0.2, 1] }}
              />
              <motion.path
                d="M118,622 C240,595 365,578 498,554"
                stroke="white"
                strokeWidth="112"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.32, 0, 0.2, 1] }}
              />
            </g>
          </mask>
        </defs>

        {/* LAYER 1: Dark forest-green watercolor back-splashes */}
        <motion.g
          filter="url(#inkSplatterFilter)"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformBox: 'view-box', transformOrigin: '300px 360px' }}
        >
          <path
            d="M78,195 C44,122 108,42 222,56 C272,62 296,90 250,124 C178,176 118,225 78,195 Z"
            fill="#143324"
            opacity="0.92"
          />
          <path
            d="M446,568 C508,524 576,554 558,622 C540,680 434,698 378,656 C356,638 402,598 446,568 Z"
            fill="#1b422f"
            opacity="0.88"
          />
          <path
            d="M36,410 C12,350 48,290 92,315 C118,330 88,430 62,452 C50,462 44,432 36,410 Z"
            fill="#122c1f"
            opacity="0.72"
          />
          <path
            d="M522,190 C556,172 586,214 568,266 C554,308 518,302 510,256 C504,224 504,200 522,190 Z"
            fill="#24523a"
            opacity="0.7"
          />
        </motion.g>

        {/* LAYER 2: Expressive charcoal-black dry-brush ink strokes */}
        <motion.g
          filter="url(#inkSplatterFilter)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
        >
          <path
            d="M28,255 Q95,120 264,74"
            stroke="#171916"
            strokeWidth="22"
            strokeLinecap="round"
            fill="none"
            opacity="0.82"
          />
          <path
            d="M342,658 Q490,628 572,492"
            stroke="#171916"
            strokeWidth="18"
            strokeLinecap="round"
            fill="none"
            opacity="0.78"
          />
          <path
            d="M462,88 Q544,126 574,218"
            stroke="#1a1d19"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
            opacity="0.68"
          />
          <path
            d="M32,482 Q60,574 148,632"
            stroke="#191c18"
            strokeWidth="11"
            strokeLinecap="round"
            fill="none"
            opacity="0.66"
          />
        </motion.g>

        {/* LAYER 3: Delicate mustard-yellow watercolor paint splashes */}
        <motion.g
          filter="url(#inkSplatterFilter)"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformBox: 'view-box', transformOrigin: '300px 360px' }}
        >
          <path
            d="M416,58 C462,38 518,68 504,114 C490,158 424,148 398,118 C382,98 392,68 416,58 Z"
            fill="#dca428"
            opacity="0.78"
          />
          <path
            d="M52,516 C28,554 46,618 106,628 C148,634 176,598 148,558 C122,520 72,486 52,516 Z"
            fill="#d89d22"
            opacity="0.74"
          />
          <circle cx="536" cy="410" r="22" fill="#e2b03b" opacity="0.58" />
          <circle cx="58" cy="122" r="16" fill="#e5b84b" opacity="0.55" />
        </motion.g>

        {/* LAYER 4: Couple photograph masked inside the animated irregular brush stroke */}
        <g mask="url(#coupleBrushMask)">
          <motion.image
            href={photo.src}
            x="35"
            y="45"
            width="530"
            height="630"
            preserveAspectRatio={
              photo.objectPosition && photo.objectPosition.includes('top')
                ? 'xMidYMin slice'
                : 'xMidYMid slice'
            }
            initial={{ scale: 1.08 }}
            animate={{ scale: [1.02, 1.09, 1.02] }}
            transition={{
              duration: 18,
              repeat: Infinity,
              repeatType: 'mirror',
              ease: 'easeInOut',
            }}
            style={{ transformBox: 'view-box', transformOrigin: '300px 360px' }}
          />
        </g>

        {/* LAYER 5: Subtle thin antique-gold bristle accent strokes overlapping edges */}
        <motion.g
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.72 }}
          transition={{ duration: 1.5, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d="M96,158 C158,82 296,60 418,92"
            stroke="#c89a34"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M494,580 C432,652 288,660 184,622"
            stroke="#c89a34"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
        </motion.g>

        {/* LAYER 6: Organic scattered ink & mustard paint droplets */}
        <motion.g
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.78 }}
          style={{ transformBox: 'view-box', transformOrigin: '300px 360px' }}
        >
          {/* Dark green droplets */}
          <circle cx="54" cy="90" r="8" fill="#173828" opacity="0.88" />
          <circle cx="34" cy="116" r="4" fill="#173828" opacity="0.72" />
          <circle cx="88" cy="48" r="5" fill="#1f4933" opacity="0.8" />
          <circle cx="542" cy="642" r="9" fill="#173828" opacity="0.86" />
          <circle cx="570" cy="616" r="4.5" fill="#235038" opacity="0.74" />
          <circle cx="516" cy="674" r="5" fill="#132e21" opacity="0.8" />
          <circle cx="566" cy="348" r="6" fill="#1b422f" opacity="0.7" />
          <circle cx="24" cy="340" r="5.5" fill="#1b422f" opacity="0.65" />

          {/* Charcoal black fine splatters */}
          <circle cx="22" cy="204" r="4" fill="#171916" opacity="0.8" />
          <circle cx="48" cy="218" r="2.6" fill="#171916" opacity="0.72" />
          <circle cx="562" cy="150" r="4.2" fill="#171916" opacity="0.78" />
          <circle cx="582" cy="176" r="2.8" fill="#171916" opacity="0.62" />
          <circle cx="132" cy="656" r="4" fill="#171916" opacity="0.72" />
          <circle cx="104" cy="676" r="2.5" fill="#171916" opacity="0.6" />
          <circle cx="486" cy="40" r="3.4" fill="#171916" opacity="0.66" />

          {/* Golden-mustard watercolor flecks */}
          <circle cx="534" cy="86" r="7.5" fill="#dca327" opacity="0.86" />
          <circle cx="556" cy="112" r="4" fill="#e5b84b" opacity="0.75" />
          <circle cx="46" cy="636" r="7" fill="#d89d22" opacity="0.82" />
          <circle cx="72" cy="662" r="3.8" fill="#e5b84b" opacity="0.7" />
          <circle cx="568" cy="444" r="5" fill="#dca327" opacity="0.72" />
          <circle cx="30" cy="456" r="4.2" fill="#e5b84b" opacity="0.68" />
          <circle cx="348" cy="48" r="4.5" fill="#dca327" opacity="0.65" />
        </motion.g>
      </svg>
    </div>
  );
}
