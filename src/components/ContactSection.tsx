import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioContent';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (status !== 'idle') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const formattedBody = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PORTFOLIO_IDENTITY.email}\nSubject: ${form.subject || 'Portfolio Inquiry'}\n\n${formattedBody}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setFeedback('Could not copy automatically. Please email me directly at ' + PORTFOLIO_IDENTITY.email);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please fill in your name, email, subject, and message before sending.');
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailOk) {
      setStatus('error');
      setFeedback('Please enter a valid email address so I can reply to you.');
      return;
    }

    // If a Formspree endpoint is configured, submit directly over HTTPS
    if (PORTFOLIO_IDENTITY.formspreeEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(PORTFOLIO_IDENTITY.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('success');
        setFeedback('Thank you! Your message has been sent directly to my inbox.');
        setForm(INITIAL_FORM);
      } catch {
        setStatus('error');
        setFeedback(
          `Direct submission could not complete. Please email me directly at ${PORTFOLIO_IDENTITY.email}.`
        );
      }
      return;
    }

    // Reliable client-side delivery: launch pre-filled mailto draft + offer copy
    const mailtoUrl = `mailto:${PORTFOLIO_IDENTITY.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(formattedBody)}`;

    setStatus('success');
    setFeedback(
      'Your email app is opening with this message pre-filled. If no mail app launches, copy the message below and send it straight to my Gmail.'
    );
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="section section--alt" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="section-index">06 / Contact</span>
            <h2 id="contact-heading" className="contact-headline">
              Have an idea?
              <br />
              <em>Let&apos;s make it happen.</em>
            </h2>
            <p
              style={{
                margin: '0 0 18px',
                fontFamily: 'var(--font-editorial)',
                fontSize: '1.22rem',
                lineHeight: 1.6,
                color: 'var(--ink-muted)',
                maxWidth: 440,
              }}
            >
              Open to conversations about internships, software development collaborations, UI/UX
              ideas, and creative technology. {PORTFOLIO_IDENTITY.closingQuote}
            </p>

            <div className="contact-list">
              <a href={`mailto:${PORTFOLIO_IDENTITY.email}`} className="contact-link-row">
                <span className="contact-link-row__left">
                  <Mail size={15} aria-hidden="true" />
                  <span>{PORTFOLIO_IDENTITY.email}</span>
                </span>
                <span className="mono-tag">Email ↗</span>
              </a>

              <a href={`tel:${PORTFOLIO_IDENTITY.phone}`} className="contact-link-row">
                <span className="contact-link-row__left">
                  <Phone size={15} aria-hidden="true" />
                  <span>{PORTFOLIO_IDENTITY.phone}</span>
                </span>
                <span className="mono-tag">Call ↗</span>
              </a>

              <a
                href={PORTFOLIO_IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <span className="contact-link-row__left">
                  <Linkedin size={15} aria-hidden="true" />
                  <span>{PORTFOLIO_IDENTITY.linkedinHandle}</span>
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
              >
                <span className="contact-link-row__left">
                  <Github size={15} aria-hidden="true" />
                  <span>{PORTFOLIO_IDENTITY.githubHandle}</span>
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_IDENTITY.resumePdfUrl}
                download={PORTFOLIO_IDENTITY.resumeFileName}
                className="contact-link-row"
              >
                <span className="contact-link-row__left">
                  <Download size={15} aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </span>
                <span className="mono-tag">Save ↓</span>
              </a>

              <div className="contact-link-row" style={{ pointerEvents: 'none' }}>
                <span className="contact-link-row__left">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{PORTFOLIO_IDENTITY.location}</span>
                </span>
                <span className="mono-tag">IST</span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono-tag" style={{ color: 'var(--burgundy)' }}>
                Send a message
              </span>
              <span className="mono-tag" style={{ color: 'var(--ink-dim)' }}>
                All fields required
              </span>
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => updateField('subject', e.target.value)}
                placeholder="Project idea, opportunity, or hello"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder="Tell me a little about what you have in mind..."
                required
              />
            </div>

            {status !== 'idle' && feedback && (
              <div
                className={`form-feedback ${status === 'error' ? 'form-feedback--error' : ''}`}
                role={status === 'error' ? 'alert' : 'status'}
              >
                <span>{feedback}</span>
                {status === 'success' && !PORTFOLIO_IDENTITY.formspreeEndpoint && (
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={handleCopy}
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? 'Copied to clipboard' : 'Copy Formatted Message'}</span>
                  </button>
                )}
              </div>
            )}

            <button
              type="submit"
              className="btn btn--primary"
              style={{ alignSelf: 'flex-start' }}
              disabled={status === 'submitting'}
            >
              <Send size={14} aria-hidden="true" />
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
