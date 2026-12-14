import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Loader2 } from 'lucide-react';
import {
  contactConfig,
  getPhoneHref,
  getWhatsAppUrl,
  isEmailConfigured,
  isPhoneConfigured,
  isWhatsAppConfigured,
} from '../config/contactConfig';
import { ENQUIRY_SERVICE_OPTIONS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
};

export default function ContactSection({ selectedService = '', onSelectService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const activeService = selectedService || ENQUIRY_SERVICE_OPTIONS[0];
  const emailReady = isEmailConfigured();
  const phoneReady = isPhoneConfigured();
  const phoneHref = phoneReady ? getPhoneHref() : '';
  const whatsappReady = isWhatsAppConfigured();

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your business email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please describe your requirement (at least 10 characters).';
    }
    return nextErrors;
  };

  const formatSummary = () =>
    [
      `Name: ${form.name.trim()}`,
      `Company: ${form.company.trim() || 'Not specified'}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || 'Not specified'}`,
      `Service: ${activeService}`,
      '',
      'Requirement:',
      form.message.trim(),
    ].join('\n');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'service') {
      onSelectService?.(value);
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleCopySummary = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'warn',
        text: 'Please complete the required fields before copying the enquiry summary.',
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(formatSummary());
      setCopied(true);
      setStatus({
        type: 'info',
        text: 'Enquiry summary copied to clipboard.',
      });
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setStatus({
        type: 'warn',
        text: 'Clipboard access was blocked by your browser.',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'warn',
        text: 'Please complete the highlighted required fields.',
      });
      return;
    }

    setErrors({});

    const useWeb3Forms = Boolean(contactConfig.web3formsAccessKey);
    const submitUrl = useWeb3Forms
      ? 'https://api.web3forms.com/submit'
      : contactConfig.enquiryApiEndpoint;

    if (submitUrl) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);
      try {
        setSubmitting(true);
        setStatus({
          type: 'info',
          text: 'Sending your enquiry directly to MECHAUTOSYNC...',
        });

        const payload = useWeb3Forms
          ? {
              access_key: contactConfig.web3formsAccessKey,
              from_name: 'MECHAUTOSYNC Website',
              subject: `MECHAUTOSYNC Enquiry – ${activeService}`,
              name: form.name.trim(),
              company: form.company.trim() || 'Not specified',
              email: form.email.trim(),
              phone: form.phone.trim() || 'Not specified',
              service: activeService,
              message: form.message.trim(),
            }
          : {
              name: form.name.trim(),
              company: form.company.trim() || 'Not specified',
              email: form.email.trim(),
              phone: form.phone.trim() || 'Not specified',
              service: activeService,
              message: form.message.trim(),
              _subject: `MECHAUTOSYNC Enquiry – ${activeService}`,
              _replyto: form.email.trim(),
              _captcha: 'false',
            };

        const response = await fetch(submitUrl, {
          method: 'POST',
          keepalive: true,
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        const data = await response.json().catch(() => null);
        const apiRejected =
          data && (data.success === false || data.success === 'false');
        if (!response.ok || apiRejected) {
          throw new Error(data?.message || `HTTP ${response.status}`);
        }
        setStatus({
          type: 'info',
          text: 'Thank you! Your enquiry has been submitted directly to MECHAUTOSYNC. We will get back to you shortly.',
        });
        setForm(INITIAL_FORM);
      } catch (err) {
        const isTimeout = err instanceof DOMException && err.name === 'AbortError';
        const detail =
          isTimeout
            ? ' (request timed out)'
            : err instanceof Error && err.message && !err.message.startsWith('HTTP ')
              ? ` (${err.message})`
              : '';
        setStatus({
          type: 'warn',
          text: `Could not submit the enquiry right now${detail}. Please try again or email ${contactConfig.enquiryEmail}.`,
        });
      } finally {
        clearTimeout(timeoutId);
        setSubmitting(false);
      }
      return;
    }

    if (!emailReady) {
      setStatus({
        type: 'warn',
        text: 'Preview mode: your form input is validated, but placeholder email YOUR-EMAIL@example.com is still active in src/config/contactConfig.js. No email has been transmitted.',
      });
      return;
    }

    const subject = encodeURIComponent(`MECHAUTOSYNC enquiry – ${activeService}`);
    const body = encodeURIComponent(formatSummary());
    window.location.href = `mailto:${contactConfig.enquiryEmail}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'info',
      text: `Your email application has been opened addressed to ${contactConfig.enquiryEmail}. Please send the draft in your email app to complete delivery.`,
    });
  };

  const whatsappHref = whatsappReady
    ? getWhatsAppUrl(`Hello MECHAUTOSYNC, I would like to discuss: ${activeService}`)
    : '';

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div className="eyebrow mono">08 / Start a conversation</div>
          <h2>What is holding your engineering work back?</h2>
          <p className="contact-intro-copy">
            Tell us which repetitive CAD task (PDF/STEP/DXF exports, auto BOM, BOM
            comparison), ERP BOM code check, customized web application, or engineering
            tool you need. We will review your workflow and suggest a practical solution.
          </p>

          <div className="contact-meta-block">
            <p className="mono" style={{ margin: 0 }}>
              MECHAUTOSYNC · CAD AUTOMATION &amp; ERP SOLUTIONS
            </p>
            <span style={{ fontSize: 13 }}>
              Ahmedabad, Gujarat (On-Site) · Remote Support Across India &amp; Worldwide
            </span>
            {phoneReady && (
              <span style={{ fontSize: 13 }}>
                Phone:{' '}
                <a href={phoneHref} style={{ fontWeight: 700, textDecoration: 'underline' }}>
                  {contactConfig.phoneDisplay}
                </a>
              </span>
            )}
            <span style={{ fontSize: 13 }}>
              {emailReady
                ? `Direct email: ${contactConfig.enquiryEmail}`
                : 'Email placeholder active in src/config/contactConfig.js'}
            </span>
            {whatsappReady && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ width: 'fit-content', marginTop: 8 }}
              >
                CHAT ON WHATSAPP <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

          <div className="nda-trust-box">
            <div className="nda-trust-title mono">NDA &amp; DATA CONFIDENTIALITY</div>
            <p>
              Your 3D CAD models, 2D drawings, BOM sheets, and ERP records remain strictly
              confidential. We sign an NDA before file sharing and work with read-only
              ERP connections only.
            </p>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          id="enquiry"
          onSubmit={handleSubmit}
          noValidate
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
        >
          <div className="form-row">
            <div className="field">
              <label htmlFor="name">Your name *</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                className={errors.name ? 'field-input--error' : ''}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Company name"
                value={form.company}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="email">Business email *</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="name@company.com"
                value={form.email}
                onChange={handleChange}
                className={errors.email ? 'field-input--error' : ''}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="service">What do you need help with?</label>
            <select
              id="service"
              name="service"
              value={activeService}
              onChange={handleChange}
            >
              {ENQUIRY_SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="message">Tell us about the requirement *</label>
            <textarea
              id="message"
              name="message"
              required
              placeholder="Describe the machine, component or workflow challenge..."
              value={form.message}
              onChange={handleChange}
              className={errors.message ? 'field-input--error' : ''}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </div>

          {status && (
            <div
              role="alert"
              className={`form-feedback ${
                status.type === 'warn' ? 'form-feedback--warn' : ''
              }`}
            >
              {status.text}
            </div>
          )}

          <div className="submit-row">
            <button className="submit" type="submit" disabled={submitting}>
              {submitting ? (
                <span className="submit-loading">
                  <Loader2 size={14} className="submit-spinner" aria-hidden="true" />
                  <span>SUBMITTING...</span>
                </span>
              ) : (
                'SUBMIT ENQUIRY ↗'
              )}
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={handleCopySummary}
              style={{ padding: '14px 16px' }}
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copied ? 'COPIED' : 'COPY BRIEF'}</span>
            </button>
          </div>

          <div className="notice">
            Your enquiry is submitted directly from this page without opening an email
            application. Do not share confidential drawings or proprietary files until an
            appropriate NDA or sharing arrangement is agreed.
          </div>
        </motion.form>
      </div>
    </section>
  );
}
