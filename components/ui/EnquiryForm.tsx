'use client';

import { useState } from 'react';
import { ArrowRight, Check, Phone, TriangleAlert } from 'lucide-react';
import { enquiryTopics } from '@/lib/site-data';
import { enquirySchema } from '@/lib/validation';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { SITE, whatsappLink } from '@/lib/constants';

type FormState = {
  name: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
};

type Result = { persisted: boolean; message: string };

export function EnquiryForm({
  defaultTopic = 'membership',
  heading = 'SEND AN ENQUIRY',
  compact = false,
  idPrefix = 'enquiry',
}: {
  defaultTopic?: string;
  heading?: string;
  compact?: boolean;
  idPrefix?: string;
}) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    topic: defaultTopic,
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
    setResult(null);
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setResult(null);

    const parsed = enquirySchema.safeParse({ ...form, website: '' });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] ?? 'form');
        if (!next[key]) next[key] = issue.message;
      });
      setErrors(next);
      return;
    }

    setSending(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as Result & { error?: string };
      if (!response.ok) throw new Error(data.error || 'Something went wrong.');
      setResult({ persisted: data.persisted, message: data.message });
      if (data.persisted) {
        setForm({ name: '', phone: '', email: '', topic: defaultTopic, message: '' });
      }
    } catch (error) {
      setResult({
        persisted: false,
        message:
          error instanceof Error && error.message !== 'Something went wrong.'
            ? error.message
            : "We couldn't send your enquiry right now. Please WhatsApp or call the team.",
      });
    } finally {
      setSending(false);
    }
  };

  const whatsappMessage = `Hello PITBULL Gym, I'd like to enquire about ${form.topic}. My name is ${form.name || '(name)'} and my number is ${form.phone || '(phone)'}.`;

  return (
    <div className={`enquiry-form ${compact ? 'enquiry-form--compact' : ''}`}>
      <div className="enquiry-form__head">
        <span className="eyebrow">DIRECT LINE</span>
        <h3>{heading}</h3>
        <p>Tell us what you need and the team will come back to you.</p>
      </div>

      {result && (
        <div
          className={`form-notice ${result.persisted ? 'form-notice--ok' : 'form-notice--warn'}`}
          role={result.persisted ? 'status' : 'alert'}
        >
          {result.persisted ? <Check size={18} aria-hidden="true" /> : <TriangleAlert size={18} aria-hidden="true" />}
          <p>{result.message}</p>
        </div>
      )}

      <form onSubmit={onSubmit} noValidate>
        <div className="field-row">
          <div className="field">
            <label htmlFor={`${idPrefix}-name`}>Your name</label>
            <input
              id={`${idPrefix}-name`}
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(event) => update('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${idPrefix}-error-name` : undefined}
              required
            />
            {errors.name && <small id={`${idPrefix}-error-name`} className="field-error">{errors.name}</small>}
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-phone`}>Phone number</label>
            <input
              id={`${idPrefix}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+254 700 000000"
              value={form.phone}
              onChange={(event) => update('phone', event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${idPrefix}-error-phone` : undefined}
              required
            />
            {errors.phone && <small id={`${idPrefix}-error-phone`} className="field-error">{errors.phone}</small>}
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor={`${idPrefix}-email`}>Email <span>(optional)</span></label>
            <input
              id={`${idPrefix}-email`}
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => update('email', event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${idPrefix}-error-email` : undefined}
            />
            {errors.email && <small id={`${idPrefix}-error-email`} className="field-error">{errors.email}</small>}
          </div>
          <div className="field">
            <label htmlFor={`${idPrefix}-topic`}>Enquiry type</label>
            <select
              id={`${idPrefix}-topic`}
              name="topic"
              value={form.topic}
              onChange={(event) => update('topic', event.target.value)}
            >
              {enquiryTopics.map((topic) => (
                <option key={topic.value} value={topic.value}>{topic.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor={`${idPrefix}-message`}>Message <span>(optional)</span></label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={compact ? 3 : 5}
            value={form.message}
            onChange={(event) => update('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${idPrefix}-error-message` : undefined}
            placeholder="Tell us a little about what you're looking for."
          />
          {errors.message && <small id={`${idPrefix}-error-message`} className="field-error">{errors.message}</small>}
        </div>

        <div className="honeypot" aria-hidden="true">
          <label htmlFor={`${idPrefix}-website`}>Leave this field empty</label>
          <input id={`${idPrefix}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <button className="btn btn--primary btn--block" type="submit" disabled={sending}>
          <span>{sending ? 'SENDING…' : 'SEND ENQUIRY'}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>

      <div className="enquiry-form__alt">
        <span>OR REACH US DIRECTLY</span>
        <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={14} /> WhatsApp {SITE.whatsapp.display}
        </a>
        <a href={SITE.phones[0].href}><Phone size={14} aria-hidden="true" /> Call {SITE.phones[0].display}</a>
      </div>
    </div>
  );
}
