/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Copy, Check, Send, Github, Linkedin, MessageSquare, Trash, AlertCircle } from 'lucide-react';
import { PROFILE } from '../data';
import { ContactQuery } from '../types';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [savedQueries, setSavedQueries] = useState<ContactQuery[]>([]);

  // Load existing queries from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('developer_portfolio_queries');
      if (stored) {
        setSavedQueries(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse stored contact inquiries', e);
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = 'Please enter your name.';
    if (!email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Please provide a valid email format (e.g. name@domain.com).';
    }
    if (!subject.trim()) errors.subject = 'Please supply a subject line.';
    if (!message.trim()) {
      errors.message = 'Please input a short message.';
    } else if (message.trim().length < 10) {
      errors.message = 'Message should be at least 10 characters long.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate standard server post delay
    setTimeout(() => {
      const newQuery: ContactQuery = {
        id: Math.random().toString(36).substr(2, 9),
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        timestamp: new Date().toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      try {
        const updated = [newQuery, ...savedQueries];
        localStorage.setItem('developer_portfolio_queries', JSON.stringify(updated));
        setSavedQueries(updated);
      } catch (err) {
        console.error('Could not save contact query to local storage', err);
      }

      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Reset inputs
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');

      // Fade success banner after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1200);
  };

  const deleteQuery = (id: string) => {
    const updated = savedQueries.filter(q => q.id !== id);
    localStorage.setItem('developer_portfolio_queries', JSON.stringify(updated));
    setSavedQueries(updated);
  };

  return (
    <section
      id="contact"
      className="py-24 relative bg-[#050505]"
    >
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 z-0 pointer-events-none flex justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-px h-full bg-white/[0.03]" />
        <div className="w-px h-full bg-white/[0.03] hidden sm:block" />
        <div className="w-px h-full bg-white/[0.03]" />
      </div>

      <div id="contact-content-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div id="contact-heading-container" className="text-left mb-16 select-none border-b border-white/10 pb-8">
          <p id="contact-pre-title" className="font-mono text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            05 / LET'S CONNECT
          </p>
          <h2 id="contact-main-title" className="mt-2 font-display text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase flex flex-wrap items-center gap-x-4">
            <span>CONTACT</span>
            <span className="serif-italic text-3xl sm:text-5xl text-zinc-400 font-normal lowercase">
              & enquiries
            </span>
          </h2>
        </div>

        <div id="contact-split-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Cards, copy and query history */}
          <div id="contact-info-column" className="lg:col-span-5 space-y-8">
            <h3 id="contact-column-header" className="font-display text-xl font-bold uppercase tracking-wider text-white">
              DIRECT CHANNELS
            </h3>
            <p id="contact-column-intro" className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Have a contract, open role, or interesting feature proposal? Fill out the inquiry engine, or contact me directly via email or social hubs.
            </p>

            {/* Direct Channel Cards */}
            <div id="contact-cards-stack" className="space-y-4">
              
              {/* Email Copier Card */}
              <div id="direct-card-email" className="bg-[#090909] border border-white/10 p-5 rounded-none flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="p-2.5 bg-white/5 border border-white/10 text-white shrink-0">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="text-left">
                    <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">Direct Email</p>
                    <a href={`mailto:${PROFILE.email}`} className="font-sans text-xs sm:text-sm font-semibold text-white hover:text-zinc-300 transition-colors">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  id="email-copy-button"
                  onClick={handleCopyEmail}
                  type="button"
                  className={`p-2 rounded-none border transition-all cursor-pointer flex items-center justify-center ${
                    copied
                      ? 'bg-white text-black border-white'
                      : 'bg-zinc-950 text-zinc-400 border-white/10 hover:text-white hover:border-white/30'
                  }`}
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="h-4.5 w-4.5" /> : <Copy className="h-4.5 w-4.5" />}
                </button>
              </div>

              {/* Social Channels Link Row */}
              <div id="socials-nav-row" className="grid grid-cols-2 gap-4">
                <a
                  id="direct-card-github"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#090909] border border-white/10 hover:border-white/20 p-4 rounded-none flex items-center gap-3 text-zinc-400 hover:text-white transition-all duration-250"
                >
                  <span className="p-2 bg-white/5 border border-white/10">
                    <Github className="h-5 w-5 text-white" />
                  </span>
                  <div className="text-left">
                    <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">GitHub</p>
                    <p className="font-sans text-xs font-semibold">@tanmaysatve</p>
                  </div>
                </a>

                <a
                  id="direct-card-linkedin"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#090909] border border-white/10 hover:border-white/20 p-4 rounded-none flex items-center gap-3 text-zinc-400 hover:text-white transition-all duration-250"
                >
                  <span className="p-2 bg-white/5 border border-white/10">
                    <Linkedin className="h-5 w-5 text-white" />
                  </span>
                  <div className="text-left">
                    <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">LinkedIn</p>
                    <p className="font-sans text-xs font-semibold">Connect</p>
                  </div>
                </a>
              </div>

            </div>

            {/* Persisted logs from previous submissions */}
            {savedQueries.length > 0 && (
              <div id="query-history-block" className="pt-6 border-t border-white/10 space-y-4 text-left">
                <div id="history-header" className="flex items-center justify-between">
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-zinc-400" />
                    SUBMITTED INQUIRIES ({savedQueries.length})
                  </h4>
                  <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">LOCAL CACHE</span>
                </div>

                <div id="history-scroll-box" className="space-y-3 max-h-56 overflow-y-auto pr-1 no-scrollbar">
                  {savedQueries.map((q) => (
                    <div
                      id={`history-item-${q.id}`}
                      key={q.id}
                      className="p-3.5 bg-zinc-950 border border-white/5 rounded-none relative group flex flex-col justify-between"
                    >
                      <button
                        id={`delete-query-btn-${q.id}`}
                        onClick={() => deleteQuery(q.id)}
                        type="button"
                        className="absolute top-2 right-2 p-1 text-zinc-500 hover:text-white rounded-none opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        title="Remove log"
                      >
                        <Trash className="h-3.5 w-3.5" />
                      </button>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-6">
                          <span className="font-sans text-xs font-bold text-white truncate max-w-[150px]">{q.name}</span>
                          <span className="font-mono text-[9px] text-zinc-500">{q.timestamp}</span>
                        </div>
                        <p className="font-mono text-[10px] text-zinc-400 truncate pr-6">Subject: {q.subject}</p>
                        <p className="font-sans text-xs text-zinc-400 line-clamp-2 mt-1 italic">
                          "{q.message}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Contact Inquiry Interactive Form */}
          <div id="contact-form-column" className="lg:col-span-7">
            <div id="form-container" className="bg-[#090909] border border-white/10 p-6 sm:p-8 rounded-none">
              <h4 id="form-heading" className="font-display text-sm font-bold uppercase tracking-widest text-zinc-300 mb-6 text-left">
                TRANSMIT SECURE INQUIRY
              </h4>

              {/* Submit Success Notification Banner */}
              {submitSuccess && (
                <div id="submit-success-banner" className="mb-6 p-4 bg-white text-black rounded-none text-left flex items-start gap-3">
                  <span className="p-1 bg-black text-white rounded-none mt-0.5">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-sans text-sm font-bold uppercase tracking-wider">Inquiry Saved Successfully!</p>
                    <p className="font-sans text-xs mt-1">
                      Your transmission details have been saved to local persistence. I will review client proposals on priorities.
                    </p>
                  </div>
                </div>
              )}

              {/* Form Element */}
              <form id="contact-form-element" onSubmit={handleSubmit} className="space-y-5">
                
                {/* Row: Name and Email */}
                <div id="form-row-sender" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div id="form-group-name" className="space-y-1.5 text-left">
                    <label htmlFor="form-input-name" className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                      Full Name
                    </label>
                    <input
                      id="form-input-name"
                      type="text"
                      placeholder="e.g. John Doe"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (formErrors.name) setFormErrors(prev => ({ ...prev, name: '' }));
                      }}
                      className={`w-full px-4 py-3 rounded-none bg-black border text-white font-sans text-xs sm:text-sm focus:outline-none focus:border-white focus:ring-0 ${
                        formErrors.name
                          ? 'border-red-500'
                          : 'border-white/10'
                      }`}
                    />
                    {formErrors.name && (
                      <p id="error-name" className="text-red-400 font-sans text-xs flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div id="form-group-email" className="space-y-1.5 text-left">
                    <label htmlFor="form-input-email" className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                      Email Address
                    </label>
                    <input
                      id="form-input-email"
                      type="text"
                      placeholder="e.g. john@domain.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formErrors.email) setFormErrors(prev => ({ ...prev, email: '' }));
                      }}
                      className={`w-full px-4 py-3 rounded-none bg-black border text-white font-sans text-xs sm:text-sm focus:outline-none focus:border-white focus:ring-0 ${
                        formErrors.email
                          ? 'border-red-500'
                          : 'border-white/10'
                      }`}
                    />
                    {formErrors.email && (
                      <p id="error-email" className="text-red-400 font-sans text-xs flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Group: Subject */}
                <div id="form-group-subject" className="space-y-1.5 text-left">
                  <label htmlFor="form-input-subject" className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                    Subject Line
                  </label>
                  <input
                    id="form-input-subject"
                    type="text"
                    placeholder="e.g. Proposal for custom Generative AI feature integration"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (formErrors.subject) setFormErrors(prev => ({ ...prev, subject: '' }));
                    }}
                    className={`w-full px-4 py-3 rounded-none bg-black border text-white font-sans text-xs sm:text-sm focus:outline-none focus:border-white focus:ring-0 ${
                      formErrors.subject
                        ? 'border-red-500'
                        : 'border-white/10'
                    }`}
                  />
                  {formErrors.subject && (
                    <p id="error-subject" className="text-red-400 font-sans text-xs flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {formErrors.subject}
                    </p>
                  )}
                </div>

                {/* Group: Message */}
                <div id="form-group-message" className="space-y-1.5 text-left">
                  <label htmlFor="form-input-message" className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                    Detailed Message
                  </label>
                  <textarea
                    id="form-input-message"
                    rows={5}
                    placeholder="Describe your design plans, timelines, and framework details..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (formErrors.message) setFormErrors(prev => ({ ...prev, message: '' }));
                    }}
                    className={`w-full px-4 py-3 rounded-none bg-black border text-white font-sans text-xs sm:text-sm focus:outline-none focus:border-white focus:ring-0 resize-none ${
                      formErrors.message
                        ? 'border-red-500'
                        : 'border-white/10'
                    }`}
                  />
                  {formErrors.message && (
                    <p id="error-message" className="text-red-400 font-sans text-xs flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {formErrors.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  id="form-submit-button"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-sans font-bold uppercase text-xs tracking-widest rounded-none transition-all flex items-center justify-center gap-2 active:scale-[0.99] disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      TRANSMITTING...
                    </span>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      SEND ENQUIRY
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
