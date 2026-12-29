import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export function Navigation({ items, monogram, visible }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleJump = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.header
          initial={{ y: -72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -72, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6"
        >
          <nav
            aria-label="Primary wedding navigation"
            className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-[#c19332]/40 bg-[#faf5ea]/95 px-4 py-2 shadow-[0_10px_28px_-14px_rgba(23,56,40,0.3)] sm:px-6"
          >
            <button
              type="button"
              onClick={() => handleJump('hero')}
              className="font-display text-lg font-semibold tracking-wider text-[#173828] sm:text-xl"
            >
              {monogram}
            </button>

            {/* Desktop Links */}
            <ul className="hidden items-center gap-5 md:flex">
              {items.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleJump(item.id)}
                    className="font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-[#4d3423] transition-colors hover:text-[#173828]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#173828] hover:bg-[#173828]/8 md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mx-auto mt-2 max-w-sm rounded-2xl border border-[#c19332]/40 bg-[#faf5ea] p-3 shadow-xl md:hidden"
              >
                <ul className="grid grid-cols-2 gap-1.5">
                  {items.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleJump(item.id)}
                        className="w-full rounded-xl px-3 py-2.5 text-center font-ui text-[11px] font-medium uppercase tracking-[0.18em] text-[#173828] hover:bg-[#173828]/8"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.header>
      ) : null}
    </AnimatePresence>
  );
}
