import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  MapPin,
  Send,
  Loader2,
  FileText,
  Sparkles,
  MessageSquare
} from 'lucide-react';
import api from '../../services/api';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long'),
  email: z.string().email('Please enter a valid email address').max(150),
  subject: z.string().min(2, 'Subject must be at least 2 characters').max(200),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
  honeypot: z.string().optional()
});

export const Contact = ({ profile }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      honeypot: ''
    }
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const res = await api.post('/contact', data);
      if (res.success) {
        toast.success(res.message || 'Message sent! Thank you for reaching out.', {
          duration: 5000,
          position: 'bottom-center'
        });
        reset();
      } else {
        toast.error(res.message || 'Could not send message. Please try again.');
      }
    } catch (err) {
      toast.error(err.message || 'Submission failed. Please check your network.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmailToClipboard = () => {
    const email = profile?.email || 'davghatpooja@gmail.com';
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    toast.success('Email copied to clipboard!', { position: 'bottom-center' });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative bg-slate-50/50 dark:bg-surface-darker/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Let's build something together.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Looking for a Full-Stack / Frontend Developer internship or junior role in Pune or remote.
          </p>
          <div className="w-12 h-1 bg-brand-500 mx-auto rounded-full" />
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Click to copy email card */}
            <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/30 transition-all flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">
                    Direct Email
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {profile?.email || 'davghatpooja@gmail.com'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={copyEmailToClipboard}
                className="p-2 rounded-xl text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* GitHub Card */}
            <a
              href={profile?.github || 'https://github.com/Puja-davghat'}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/30 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">
                    GitHub Profile
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
                    github.com/Puja-davghat
                  </span>
                </div>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={profile?.linkedin || 'https://linkedin.com/in/puja-davghat'}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/30 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">
                    LinkedIn Network
                  </span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
                    linkedin.com/in/puja-davghat
                  </span>
                </div>
              </div>
            </a>

            {/* Location Card */}
            <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-semibold uppercase tracking-wider">
                  Location
                </span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile?.location || 'Pune, Maharashtra, India'}
                </span>
              </div>
            </div>

            {/* Resume Button */}
            <div className="pt-2">
              <a
                href={profile?.resumeUrl || "/resume.pdf"}
                download="Puja_Davghat_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 shadow-md transition-opacity"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-brand-500" />
              <span>Send a Direct Message</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Messages are saved directly to database and dispatched to davghatpooja@gmail.com.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              {/* Honeypot field for bot detection (hidden from real users) */}
              <input
                type="text"
                {...register('honeypot')}
                tabIndex="-1"
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    {...register('name')}
                    className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border text-sm text-slate-900 dark:text-white placeholder-slate-400 transition-colors focus:ring-2 focus:ring-brand-500/50 ${
                      errors.name ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="e.g. rahul@company.com"
                    {...register('email')}
                    className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border text-sm text-slate-900 dark:text-white placeholder-slate-400 transition-colors focus:ring-2 focus:ring-brand-500/50 ${
                      errors.email ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="e.g. Frontend Internship Opportunity"
                  {...register('subject')}
                  className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border text-sm text-slate-900 dark:text-white placeholder-slate-400 transition-colors focus:ring-2 focus:ring-brand-500/50 ${
                    errors.subject ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell me about your team, project requirements, or role details..."
                  {...register('message')}
                  className={`w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border text-sm text-slate-900 dark:text-white placeholder-slate-400 transition-colors focus:ring-2 focus:ring-brand-500/50 ${
                    errors.message ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                )}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white shadow-lg shadow-brand-500/25 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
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
