import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Hardware & Fixtures Quote');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <main className="pt-24 md:pt-28 pb-20 bg-[#FAF9F7] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10 border-b border-[#E4DFD8]">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#901C20]">
            Karachi Studio &amp; Contracting Desk
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B0A0A] mt-2">
            Speak With Our Engineering Team
          </h1>
          <p className="mt-3 text-base text-[#5F5E5E]">
            Request a project hardware BOQ, schedule a DHA site visit, or arrange material samples.
          </p>
        </div>

        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-xl bg-[#0B0A0A] text-[#FAF9F7] space-y-5">
              <h2 className="font-display text-2xl font-semibold">DHA Phase 8 Studio</h2>
              <div className="space-y-4 text-sm text-[#FAF9F7]/80">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C93B3F] shrink-0 mt-1" />
                  <span>Abdali 51 Commercial, Defence Housing Authority Phase 8, Karachi</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C93B3F] shrink-0" />
                  <span className="font-mono-num">+92 300 824 5100</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C93B3F] shrink-0" />
                  <span>studio@redfox.com.pk</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#C93B3F] shrink-0" />
                  <span>Monday – Saturday · 10:00 AM – 7:30 PM PKT</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-xl bg-white border border-[#E4DFD8]">
              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#901C20] mx-auto" />
                  <h2 className="font-display text-3xl font-semibold text-[#0B0A0A]">
                    Inquiry Logged With RedFox Studio
                  </h2>
                  <p className="text-sm text-[#5F5E5E] max-w-md mx-auto">
                    Our Karachi engineering desk will reach out within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex items-center justify-center min-h-[42px] px-5 rounded-md border border-[#E4DFD8] text-xs font-semibold cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name or Studio"
                        className="w-full min-h-[44px] px-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm focus:outline-none focus:border-[#901C20]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+92 300 0000000"
                        className="w-full min-h-[44px] px-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm font-mono-num focus:outline-none focus:border-[#901C20]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="c-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm focus:outline-none focus:border-[#901C20]"
                    >
                      <option>Hardware &amp; Fixtures Quote</option>
                      <option>Turnkey Construction Consultation</option>
                      <option>Custom Burma Teak Joinery</option>
                      <option>Order Support</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="c-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5F5E5E] mb-1.5"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Plot location, timeline, or fixture quantities..."
                      className="w-full p-3.5 rounded-md border border-[#E4DFD8] bg-[#FAF9F7] text-sm focus:outline-none focus:border-[#901C20]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="min-h-[46px] px-7 rounded-md rf-gradient-accent text-white text-sm font-semibold cursor-pointer rf-focus-ring"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
