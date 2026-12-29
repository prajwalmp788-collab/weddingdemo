import { motion } from 'framer-motion';

/**
 * Full-page organic cream watercolor paper background with gentle parallax
 * washes in soft ivory, warm beige, antique gold, and deep forest green.
 */
export function WatercolorBackground({ backgroundImage = '' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden watercolor-paper"
    >
      {backgroundImage ? (
        <img
          src={backgroundImage}
          alt=""
          className="h-full w-full object-cover opacity-55 mix-blend-multiply"
        />
      ) : null}

      {/* Soft drifting watercolor washes */}
      <motion.div
        className="animate-wash-a absolute -left-[12%] -top-[8%] h-[58vw] w-[58vw] min-h-[340px] min-w-[340px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 42% 45%, rgba(23, 56, 40, 0.14) 0%, rgba(23, 56, 40, 0.04) 48%, transparent 72%)',
          filter: 'blur(34px)',
        }}
      />
      <motion.div
        className="animate-wash-b absolute -right-[10%] top-[18%] h-[52vw] w-[52vw] min-h-[320px] min-w-[320px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(212, 157, 39, 0.15) 0%, rgba(226, 200, 142, 0.08) 45%, transparent 72%)',
          filter: 'blur(38px)',
        }}
      />
      <motion.div
        className="animate-wash-a absolute -bottom-[14%] left-[12%] h-[50vw] w-[62vw] min-h-[300px] min-w-[340px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(222, 198, 152, 0.32) 0%, rgba(23, 56, 40, 0.07) 52%, transparent 75%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Cold-press cotton paper texture overlay */}
      <div className="paper-grain-overlay absolute inset-0" />
    </div>
  );
}
