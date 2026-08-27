import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import { 
  Send, 
  Mail, 
  Terminal
} from 'lucide-react';
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundFx } from '../utils/audio';

interface ContactProps {
  isDark?: boolean;
}

export const Contact: React.FC<ContactProps> = () => {
  const form = useRef<HTMLFormElement | null>(null);
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    setLoading(true);
    soundFx.playClick(800);

    const serviceId = import.meta.env.VITE_SERVICE_ID || "service_rgj3akl";
    const templateId = import.meta.env.VITE_TEMPLATE_ID || "template_byizc8o";
    const publicKey = import.meta.env.VITE_PUBLIC_KEY || "GdDC0KGYp1caqauep";

    try {
      await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
      soundFx.playSuccess();
      toast.success("Message dispatched successfully! I will get back to you shortly.");
      form.current.reset();

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (error: unknown) {
      console.error("Email dispatch error:", error);
      
      // Fallback: prompt visitor and open mailto with prefilled details
      toast.error(
        "Automated gateway unavailable. Opening your email app to send...",
        { duration: 5000 }
      );

      if (form.current) {
        const formData = new FormData(form.current);
        const name = (formData.get('user_name') as string) || '';
        const email = (formData.get('user_email') as string) || '';
        const message = (formData.get('message') as string) || '';

        const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
          `Inquiry from ${name} (via Portfolio)`
        )}&body=${encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;

        setTimeout(() => {
          window.location.href = mailtoUrl;
        }, 800);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-mono">
            <Mail className="w-3.5 h-3.5" />
            <span>06 // Let's Build Together</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Have an idea or high-impact engineering role?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Whether you're looking for a Senior Full-Stack Engineer, need architectural guidance, or want to build a scalable product from scratch — let's connect.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Direct Channels & Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-950/80 border border-slate-200/90 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                  Direct Engineering Inquiries
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Fastest response via email or WhatsApp direct line.
                </p>
              </div>

              {/* Channels */}
              <div className="space-y-3 font-mono text-xs">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onClick={() => soundFx.playClick(900)}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5 hover:border-indigo-500/40 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">Email Address</span>
                    <span className="text-slate-800 dark:text-slate-200 font-semibold">{PERSONAL_INFO.email}</span>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.playClick(900)}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5 hover:border-emerald-500/40 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                    <FaWhatsapp className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">WhatsApp Direct</span>
                    <span className="text-slate-800 dark:text-slate-200 font-semibold">{PERSONAL_INFO.phone}</span>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.playClick(900)}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-dark-900/60 border border-slate-200/80 dark:border-white/5 hover:border-cyan-500/40 hover:bg-cyan-50 dark:hover:bg-cyan-500/10 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                    <FaLinkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">LinkedIn Profile</span>
                    <span className="text-slate-800 dark:text-slate-200 font-semibold">/in/amrut-gawade</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Availability pill */}
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Available for Senior Software Developer roles &amp; consulting.</span>
            </div>
          </div>

          {/* Right Functional Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-950/90 border border-slate-200/90 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-2xl font-mono">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-semibold">
                <Terminal className="w-4 h-4" />
                // Transmission Terminal
              </span>
              <span>GATEWAY: EmailJS Active</span>
            </div>

            <form ref={form} onSubmit={sendEmail} className="space-y-4">
              <div>
                <label className="block text-[11px] text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-semibold">
                  Your Full Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder="e.g. Alex Morgan"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-900/90 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-semibold">
                  Your Email Address
                </label>
                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="e.g. alex@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-900/90 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1.5 font-semibold">
                  Project or Engineering Requirement Details
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Describe your project, architectural goals, timeline, or position details..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-900/90 border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none focus:border-indigo-500 transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white rounded-xl font-semibold text-xs uppercase tracking-wider shadow-lg shadow-indigo-600/30 transition-all duration-200 disabled:opacity-50"
              >
                {loading ? (
                  <span>Transmitting Payload...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message to Amrut</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
