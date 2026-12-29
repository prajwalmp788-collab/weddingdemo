import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Heart, Info, Loader2, Send } from 'lucide-react';
import { CornerBotanical, GoldDivider } from './BotanicalDecor';

export function RsvpSection({ rsvp, couple }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    guests: '2',
    attending: 'yes',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | preview-success | saved | error
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const isBackendConfigured = Boolean(rsvp.endpoint && rsvp.endpoint.trim());

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.phone.trim()) {
      next.phone = 'Please enter a phone number.';
    } else if (!/^[+\d][\d\s\-()]{6,19}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    const guestNum = Number(form.guests);
    if (!Number.isFinite(guestNum) || guestNum < 1 || guestNum > rsvp.maxGuests) {
      next.guests = `Choose between 1 and ${rsvp.maxGuests} guests.`;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      guests: form.attending === 'yes' ? Number(form.guests) : 0,
      attending: form.attending === 'yes' ? 'Yes' : 'No',
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    if (!isBackendConfigured) {
      // Honest preview mode: do not pretend submission was persisted remotely.
      setSubmittedData(payload);
      setStatus('preview-success');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');
    try {
      const response = await fetch(rsvp.endpoint, {
        method: rsvp.endpointMethod || 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`Submission returned status ${response.status}`);
      }
      setSubmittedData(payload);
      setStatus('saved');
    } catch (err) {
      setErrorMessage(
        err?.message || 'Unable to submit right now. Please try again shortly.'
      );
      setStatus('error');
    }
  };

  const handleReset = () => {
    setForm({ name: '', phone: '', guests: '2', attending: 'yes', message: '' });
    setErrors({});
    setStatus('idle');
    setSubmittedData(null);
    setErrorMessage('');
  };

  return (
    <section
      id="rsvp"
      className="relative scroll-mt-16 px-4 py-16 sm:px-8 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="paper-card relative mx-auto max-w-2xl overflow-hidden rounded-[26px] border border-[#c19332]/42 px-6 py-11 sm:px-12 sm:py-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#b58724]/25"
        />
        <CornerBotanical className="absolute -right-2 -top-2 h-24 w-24 -scale-x-100 opacity-55 sm:h-28 sm:w-28" />
        <CornerBotanical className="absolute -bottom-2 -left-2 h-24 w-24 -scale-y-100 opacity-45 sm:h-28 sm:w-28" />

        <div className="relative z-10 text-center">
          <p className="font-ui text-[11px] font-medium uppercase tracking-[0.32em] text-[#8f6716]">
            {rsvp.deadlineLabel}
          </p>
          <h2 className="font-display mt-2 text-4xl font-semibold text-[#173828] sm:text-5xl">
            {rsvp.heading}
          </h2>
          <GoldDivider className="mt-4" />
          <p className="font-editorial mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#523928] sm:text-base">
            {rsvp.subheading}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {status === 'preview-success' || status === 'saved' ? (
            <motion.div
              key="rsvp-success"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="relative z-10 mt-8 rounded-2xl border border-[#1d4832]/30 bg-[#faf5ea] p-6 text-center sm:p-8"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#173828]/10 text-[#173828]">
                {submittedData?.attending === 'Yes' ? (
                  <CheckCircle2 className="h-7 w-7" />
                ) : (
                  <Heart className="h-7 w-7 text-[#b58724]" />
                )}
              </span>

              <h3 className="font-display mt-4 text-3xl font-semibold text-[#173828]">
                {submittedData?.attending === 'Yes'
                  ? `Thank you, ${submittedData.name}!`
                  : `We will miss you, ${submittedData?.name}`}
              </h3>
              <p className="font-editorial mt-2 text-sm text-[#523928] sm:text-base">
                {submittedData?.attending === 'Yes'
                  ? `We look forward to celebrating with ${submittedData.guests} ${
                      submittedData.guests === 1 ? 'guest' : 'guests'
                    } as ${couple.brideFirst} & ${couple.groomFirst} begin their forever.`
                  : 'Thank you for sending your warm wishes and blessings.'}
              </p>

              {status === 'preview-success' ? (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#c19332]/40 bg-[#f6ecd6]/85 p-3.5 text-left font-ui text-xs leading-relaxed text-[#5c4028]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9c7118]" />
                  <span>
                    <strong>Preview mode:</strong> This RSVP was validated and formatted
                    locally — it has <strong>not</strong> been saved to a server or Google
                    Sheets yet. Configure <code>rsvp.endpoint</code> in{' '}
                    <code>src/config/weddingConfig.js</code> to connect your backend.
                  </span>
                </div>
              ) : (
                <p className="mt-4 font-ui text-xs uppercase tracking-[0.2em] text-[#173828]">
                  Response Recorded Successfully
                </p>
              )}

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-full border border-[#b58724]/60 px-6 py-2 font-ui text-xs font-medium uppercase tracking-[0.2em] text-[#173828] transition-colors hover:bg-[#173828]/8"
              >
                Submit Another Response
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="rsvp-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              noValidate
              className="relative z-10 mt-8 space-y-5"
            >
              {/* Guest Name */}
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#173828]"
                >
                  Guest Name *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, name: e.target.value }));
                    if (errors.name) setErrors((err) => ({ ...err, name: '' }));
                  }}
                  className="w-full rounded-xl border border-[#c19332]/40 bg-[#fffdf8] px-4 py-3 font-editorial text-sm text-[#2f1f14] placeholder:text-[#a28a74] focus:border-[#173828] focus:outline-none focus:ring-2 focus:ring-[#173828]/15"
                />
                {errors.name ? (
                  <p className="mt-1 font-ui text-xs text-[#9b2c2c]">{errors.name}</p>
                ) : null}
              </div>

              {/* Phone & Number of Guests */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rsvp-phone"
                    className="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#173828]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="rsvp-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, phone: e.target.value }));
                      if (errors.phone) setErrors((err) => ({ ...err, phone: '' }));
                    }}
                    className="w-full rounded-xl border border-[#c19332]/40 bg-[#fffdf8] px-4 py-3 font-editorial text-sm text-[#2f1f14] placeholder:text-[#a28a74] focus:border-[#173828] focus:outline-none focus:ring-2 focus:ring-[#173828]/15"
                  />
                  {errors.phone ? (
                    <p className="mt-1 font-ui text-xs text-[#9b2c2c]">{errors.phone}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#173828]"
                  >
                    Number of Guests
                  </label>
                  <select
                    id="rsvp-guests"
                    value={form.guests}
                    disabled={form.attending === 'no'}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, guests: e.target.value }));
                      if (errors.guests) setErrors((err) => ({ ...err, guests: '' }));
                    }}
                    className="w-full rounded-xl border border-[#c19332]/40 bg-[#fffdf8] px-4 py-3 font-editorial text-sm text-[#2f1f14] focus:border-[#173828] focus:outline-none focus:ring-2 focus:ring-[#173828]/15 disabled:opacity-55"
                  >
                    {Array.from({ length: rsvp.maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={String(n)}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                  {errors.guests ? (
                    <p className="mt-1 font-ui text-xs text-[#9b2c2c]">{errors.guests}</p>
                  ) : null}
                </div>
              </div>

              {/* Will you attend? */}
              <fieldset>
                <legend className="mb-2 block font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#173828]">
                  Will You Attend?
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'yes', label: 'Yes, Joyfully' },
                    { value: 'no', label: 'Regretfully No' },
                  ].map((option) => {
                    const active = form.attending === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`flex min-h-[46px] cursor-pointer items-center justify-center rounded-xl border px-4 py-2.5 text-center font-ui text-xs font-medium tracking-[0.08em] transition-all ${
                          active
                            ? 'border-[#173828] bg-[#173828] text-[#faf4e6] shadow-sm'
                            : 'border-[#c19332]/40 bg-[#fffdf8] text-[#4d3423] hover:border-[#b58724]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="attending"
                          value={option.value}
                          checked={active}
                          onChange={() =>
                            setForm((f) => ({ ...f, attending: option.value }))
                          }
                          className="sr-only"
                        />
                        {option.label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Personal Message */}
              <div>
                <label
                  htmlFor="rsvp-message"
                  className="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-[#173828]"
                >
                  Personal Message &amp; Blessings
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  placeholder="Share your blessings, wishes, or dietary note..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full resize-none rounded-xl border border-[#c19332]/40 bg-[#fffdf8] px-4 py-3 font-editorial text-sm text-[#2f1f14] placeholder:text-[#a28a74] focus:border-[#173828] focus:outline-none focus:ring-2 focus:ring-[#173828]/15"
                />
              </div>

              {status === 'error' ? (
                <p className="rounded-xl border border-[#9b2c2c]/30 bg-[#fde8e8] px-4 py-2.5 font-ui text-xs text-[#822020]">
                  {errorMessage}
                </p>
              ) : null}

              {!isBackendConfigured ? (
                <p className="flex items-center justify-center gap-1.5 text-center font-ui text-[11px] text-[#7c5d41]">
                  <Info className="h-3.5 w-3.5 shrink-0 text-[#b58724]" />
                  <span>
                    Demo mode active — connect a backend or Google Sheet URL in{' '}
                    <code>weddingConfig.js</code> to save replies.
                  </span>
                </p>
              ) : null}

              <div className="pt-2 text-center">
                <motion.button
                  type="submit"
                  disabled={status === 'submitting'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-[#b58724]/75 bg-[#173828] px-8 py-3.5 font-ui text-xs font-medium uppercase tracking-[0.22em] text-[#faf4e6] shadow-[0_14px_28px_-12px_rgba(23,56,40,0.48)] transition-colors hover:bg-[#1f4a35] focus:outline-none focus:ring-2 focus:ring-[#c19332] focus:ring-offset-2 focus:ring-offset-[#faf5ea] disabled:opacity-65 sm:w-auto sm:min-w-[260px]"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#dfbe6c]" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#dfbe6c]" />
                      <span>{rsvp.buttonLabel}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
