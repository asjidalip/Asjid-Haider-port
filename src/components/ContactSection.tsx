import { useState, FormEvent } from 'react';
import { Copy, Check, ArrowUpRight, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'message' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('Opportunity for Asjid Haider');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone' | 'message') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setFormNotice(`Copy manually: ${value}`);
    }
  };

  const handleComposeMailto = (event: FormEvent) => {
    event.preventDefault();
    const formattedBody = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n\n');

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim() || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(formattedBody)}`;

    window.location.href = mailtoHref;
    setFormNotice('Opening your default email application with this draft.');
  };

  return (
    <section id="contact" className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Details & Resume Link */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
                05. Contact &amp; Resume
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
                Open to Junior Cybersecurity, SOC Analyst, Software Testing, and Frontend Development opportunities.
              </p>
            </div>

            <div className="border-t border-b border-zinc-200 divide-y divide-zinc-200">
              {/* Email */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm sm:text-base font-medium text-[#111315] hover:text-[#2563EB] truncate block transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:border-zinc-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="font-mono text-sm sm:text-base font-medium text-[#111315] hover:text-[#2563EB] tabular-nums block transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:border-zinc-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Profiles */}
              <div className="py-4 flex flex-wrap items-center gap-6">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111315] hover:text-[#2563EB] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111315] hover:text-[#2563EB] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.resumePdfPath}
                  download="Asjid_Haider_Resume.pdf"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                >
                  <span>Download Resume PDF</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeMailto}
              className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#111315]">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
                    Prepares an email directly to {PROFILE.email}
                  </p>
                </div>
                <Mail className="w-5 h-5 text-zinc-400 shrink-0" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter or hiring manager"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAFAFA] border border-zinc-200 rounded-lg text-[#111315] placeholder:text-zinc-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm bg-[#FAFAFA] border border-zinc-200 rounded-lg text-[#111315] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview availability, or project questions..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border border-zinc-200 rounded-lg text-[#111315] placeholder:text-zinc-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] resize-y"
                />
              </div>

              {formNotice && (
                <p className="text-xs text-[#2563EB]" role="status">
                  {formNotice}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `Subject: ${subject}\n\n${senderName ? `From: ${senderName}\n\n` : ''}${message}`,
                      'message'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium text-zinc-700 bg-[#FAFAFA] border border-zinc-200 hover:border-zinc-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  {copiedField === 'message' ? (
                    <>
                      <Check className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                      <span>Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Draft</span>
                    </>
                  )}
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
