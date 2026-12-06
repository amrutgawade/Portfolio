'use client';

import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useState, type FormEvent } from 'react';
import { PERSON } from '../data/site';
import { EASE } from '../lib/hooks';
import { Magnetic, RiseLines } from './Motion';

type Status = 'idle' | 'sending' | 'sent' | 'fallback';

function Field({ label, name, type = 'text', textarea }: { label: string; name: string; type?: string; textarea?: boolean }) {
  const cls =
    'peer w-full border-0 border-b border-night-rule bg-transparent px-0 pb-3 pt-7 text-[18px] text-night-ink outline-none transition-colors duration-300 placeholder:text-transparent focus:border-marigold focus-visible:outline-none';
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={name} name={name} required rows={3} placeholder={label} className={`${cls} resize-none`} />
      ) : (
        <input id={name} name={name} type={type} required placeholder={label} autoComplete={type === 'email' ? 'email' : 'name'} spellCheck={type === 'email' ? false : undefined} className={cls} />
      )}
      <label
        htmlFor={name}
        className="pointer-events-none absolute left-0 top-7 origin-left text-[18px] text-night-slate transition-transform duration-300 ease-out peer-focus:-translate-y-7 peer-focus:scale-[0.72] peer-[:not(:placeholder-shown)]:-translate-y-7 peer-[:not(:placeholder-shown)]:scale-[0.72]"
      >
        {label}
      </label>
    </div>
  );
}

export function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PERSON.email}`;
    }
  };

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.current || status === 'sending') return;
    setStatus('sending');
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_rgj3akl';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_byizc8o';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'GdDC0KGYp1caqauep';
    try {
      await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
      form.current.reset();
      setStatus('sent');
    } catch {
      const d = new FormData(form.current);
      const name = String(d.get('user_name') || '');
      const email = String(d.get('user_email') || '');
      const message = String(d.get('message') || '');
      setStatus('fallback');
      const href = `mailto:${PERSON.email}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(
        `${message}\n\n${name}\n${email}`,
      )}`;
      setTimeout(() => (window.location.href = href), 900);
    }
  };

  return (
    <section id="contact" aria-label="Contact" className="relative bg-night pb-16 pt-[clamp(110px,14vw,220px)] text-night-ink">
      <div className="shell">
        <RiseLines
          as="h2"
          lines={['Have a system to untangle,', 'or a product to ship?']}
          className="display max-w-[16ch] text-[clamp(2.8rem,7.2vw,7rem)] md:max-w-none"
        />

        <div className="mt-[clamp(56px,7vw,100px)] grid grid-cols-12 gap-x-[var(--gutter)] gap-y-16">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-[15px] text-night-slate">Write to me</p>
            <Magnetic strength={0.14} className="mt-3">
              <a
                href={`mailto:${PERSON.email}`}
                className="link-under display block text-[clamp(1.35rem,6.2vw,3.2rem)] leading-tight lg:text-[clamp(1.6rem,3.5vw,3.2rem)]"
                data-cursor="link"
              >
                {PERSON.email}
              </a>
            </Magnetic>
            <div className="mt-6 flex items-center gap-6 text-[15px]">
              <button type="button" onClick={copy} className="relative inline-flex h-11 items-center rounded-full border border-night-rule px-5 transition-colors duration-300 hover:border-night-ink active:scale-[0.97]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'y' : 'n'}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    {copied ? 'Copied' : 'Copy address'}
                  </motion.span>
                </AnimatePresence>
              </button>
              <a href={PERSON.cvUrl} target="_blank" rel="noreferrer" className="link-under">
                Download résumé
              </a>
            </div>

            <ul className="mt-16 grid max-w-md grid-cols-2 gap-y-3 text-[17px]">
              {PERSON.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2">
                    <span className="link-line">{s.label}</span>
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className="opacity-60 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <path d="M2 8 8 2M3.5 2H8v4.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="text-[15px] text-night-slate">Or leave a note here</p>
            <form ref={form} onSubmit={send} className="mt-2 space-y-6" noValidate={false}>
              <Field label="Your name" name="user_name" />
              <Field label="Email" name="user_email" type="email" />
              <Field label="What are you working on?" name="message" textarea />
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex h-12 items-center rounded-full bg-night-ink px-7 text-[15px] font-medium text-[#1B1D21] transition-[transform,background-color,opacity] duration-300 hover:bg-white active:scale-[0.97] disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
                <p role="status" className="text-[15px] text-night-slate">
                  {status === 'sent' && 'Message sent. I’ll reply soon.'}
                  {status === 'fallback' && 'The form couldn’t send. Opening your email app instead.'}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
