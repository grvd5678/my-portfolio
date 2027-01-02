import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '../config/emailjs';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || 'Portfolio Inquiry',
          message: formData.message,
        },
        EMAILJS_CONFIG.PUBLIC_KEY
      );
      setStatus({ type: 'success', message: "Message sent! I'll get back to you shortly." });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Email send error:', error);
      setStatus({
        type: 'error',
        message: 'Could not send via form right now — please email gouravdas350@gmail.com directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const channels = [
    {
      label: 'EMAIL',
      value: 'gouravdas350@gmail.com',
      href: 'mailto:gouravdas350@gmail.com',
      icon: <Mail size={18} />,
    },
    {
      label: 'LINKEDIN',
      value: 'linkedin.com/in/gourav-das-7a94a02b1',
      href: 'https://www.linkedin.com/in/gourav-das-7a94a02b1',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      label: 'LOCATION',
      value: 'Bengaluru, Noida, Mumbai, Pune, Hyderabad',
      href: 'https://github.com/grvd5678',
      icon: <MapPin size={18} />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="mb-12">
        <p className="text-xs font-mono tracking-[0.22em] uppercase text-[#22d3ee] mb-3">
          05 — GET IN TOUCH
        </p>
        <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
          LET&apos;S WORK <span className="text-[#22d3ee]">TOGETHER.</span>
        </h2>
        <p className="text-sm text-gray-400 mt-3 max-w-xl font-light">
          Have an engineering role, full-stack project, or distributed systems challenge? Reach out directly.
        </p>
      </div>

      {/* 2-Column Split */}
      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: 3 Stacked Contact Cards + Availability Bar */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            {channels.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target={ch.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={ch.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="group p-5 rounded-xl bg-[#0a0a0a] border border-white/[0.08] hover:border-[#22d3ee]/50 transition-all duration-200 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#22d3ee]/10 border border-[#22d3ee]/25 text-[#22d3ee] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {ch.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#22d3ee] mb-0.5">
                      {ch.label}
                    </p>
                    <p className="text-sm font-semibold text-white truncate group-hover:text-[#22d3ee] transition-colors">
                      {ch.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-gray-500 group-hover:text-[#22d3ee] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                />
              </a>
            ))}
          </div>

          {/* Availability Bar */}
          <div className="p-4 rounded-xl bg-[#0a0a0a] border border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-gray-300">
              <span className="w-2 h-2 rounded-full bg-[#22d3ee] glow-dot" />
              <span>Open to immediate relocation (Bengaluru, Noida, Mumbai, Pune, Hyderabad)</span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/grvd5678"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:border-[#22d3ee]/50 flex items-center justify-center text-gray-400 hover:text-[#22d3ee] transition-colors text-xs font-mono"
              >
                GH
              </a>
              <a
                href="https://twitter.com/gourav_das17281"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:border-[#22d3ee]/50 flex items-center justify-center text-gray-400 hover:text-[#22d3ee] transition-colors text-xs font-mono"
              >
                X
              </a>
            </div>
          </div>
        </div>

        {/* Right: Send a Message Form Card with Cyan L-Shaped Corner Brackets */}
        <div className="lg:col-span-7 relative p-6 sm:p-8 rounded-2xl bg-[#0a0a0a] border border-white/[0.08]">
          {/* Signature Cyan L-Shaped Corner Brackets */}
          <span className="pointer-events-none absolute -top-[1px] -left-[1px] w-6 h-6 border-t-2 border-l-2 border-[#22d3ee] rounded-tl-2xl" />
          <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-6 h-6 border-b-2 border-r-2 border-[#22d3ee] rounded-br-2xl" />

          <h3 className="text-lg font-bold text-white mb-5">Send a message</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="sr-only">Your name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#050505] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#22d3ee] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">Your email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Your email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#050505] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#22d3ee] transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="sr-only">Subject</label>
              <input
                id="subject"
                type="text"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-[#050505] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#22d3ee] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="sr-only">Your message</label>
              <textarea
                id="message"
                placeholder="Your message"
                rows="4"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-[#050505] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#22d3ee] transition-colors resize-none"
              />
            </div>

            {status.message && (
              <div
                role="alert"
                className={`p-3 rounded-xl text-xs font-medium ${
                  status.type === 'success'
                    ? 'bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30'
                    : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                }`}
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 rounded-xl bg-[#22d3ee] hover:bg-cyan-300 disabled:opacity-60 text-black font-mono font-bold text-xs tracking-[0.18em] uppercase transition-all flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(34,211,238,0.25)]"
            >
              <span>{isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}</span>
              <ArrowUpRight size={15} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
