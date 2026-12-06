'use client';

import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState, type FormEvent } from 'react';
import { PERSON } from '../data/site';
import { EASE } from '../lib/hooks';
import { FadeIn, RiseLines } from './Motion';

type Status = 'idle' | 'sending' | 'sent' | 'fallback';

function Field({ label, name, type = 'text', textarea }: { label: string; name: string; type?: string; textarea?: boolean }) {
  const cls =
    'w-full rounded-xl border border-line/[0.12] bg-bg/60 px-4 py-3 text-[15px] text-fg outline-none transition-colors duration-300 placeholder:text-faint focus:border-cyan/70 focus-visible:outline-none';
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[13px] text-muted">
        {label}
      </label>
      {textarea ? (
        <textarea id={name} name={name} required rows={4} className={`${cls} resize-none`} placeholder="A product idea, a system to fix, a role…" />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required
          autoComplete={type === 'email' ? 'email' : 'name'}
          spellCheck={type === 'email' ? false : undefined}
          className={cls}
        />
      )}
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
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden pb-[clamp(72px,9vw,128px)] pt-[clamp(40px,6vw,80px)]">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[70vh] w-[90vw] -translate-x-1/2 opacity-[calc(0.4+var(--glow)*0.4)]"
        style={{ background: 'radial-gradient(closest-side, rgb(var(--violet) / 0.14), rgb(var(--cyan) / 0.05) 60%, transparent)' }}
      />
      <div className="shell relative">
        <div className="panel grid gap-12 p-6 sm:p-10 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:p-14">
          <div className="flex flex-col">
            <RiseLines as="h2" id="contact-title" lines={['Have an idea?', 'Let’s build it.']} className="h2" />
            <FadeIn>
              <p className="lede mt-5 max-w-[36ch]">
                Products, platforms, or a full-time role. Tell me what you are working on.
              </p>
            </FadeIn>

            <div className="mt-10">
              <div className="flex items-center gap-3">
                <Image src={PERSON.avatar} alt="" width={40} height={40} className="h-10 w-10 rounded-full border border-line/[0.12] object-cover" />
                <p className="text-[13px] leading-tight text-faint">
                  <span className="block text-[14px] text-fg">Write to me directly</span>
                  Email
                </p>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a href={`mailto:${PERSON.email}`} className="link-u break-all text-[clamp(1.15rem,2.2vw,1.6rem)] font-medium tracking-[-0.02em]">
                  {PERSON.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line/[0.14] text-muted transition-colors hover:text-fg active:scale-95"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? 'y' : 'n'}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ duration: 0.18, ease: EASE }}
                    >
                      {copied ? <Check size={15} className="text-cyan" aria-hidden /> : <Copy size={15} aria-hidden />}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            </div>

            <ul className="mt-auto flex flex-wrap gap-2 pt-10">
              {PERSON.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-line/[0.12] px-3.5 py-1.5 text-[14px] text-muted transition-colors hover:border-line/[0.25] hover:text-fg"
                  >
                    {s.label}
                    <ArrowUpRight size={13} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form ref={form} onSubmit={send} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your name" name="user_name" />
              <Field label="Email" name="user_email" type="email" />
            </div>
            <Field label="Message" name="message" textarea />
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-6 text-[14px] font-medium text-bg transition-[transform,opacity] duration-200 active:scale-[0.97] disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
                <Send size={14} aria-hidden />
              </button>
              <p role="status" className="text-[14px] text-muted">
                {status === 'sent' && 'Message sent. I’ll reply soon.'}
                {status === 'fallback' && 'The form couldn’t send. Opening your email app instead.'}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
