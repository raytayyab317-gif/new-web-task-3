import { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Send } from 'lucide-react';

const FORMSUBMIT_AJAX_URL = 'https://formsubmit.co/ajax/raytayyab317@gmail.com';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: '', message: '' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(FORMSUBMIT_AJAX_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          _subject: `Learnly Contact: ${formData.subject.trim()}`,
          _replyto: formData.email.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);
      const message = typeof data?.message === 'string' ? data.message : '';
      const isSuccess = data?.success === true || data?.success === 'true';
      const needsActivation = message.toLowerCase().includes('activat');

      if (needsActivation) {
        setStatus({
          type: 'info',
          message:
            'One-time FormSubmit activation sent to raytayyab317@gmail.com. Click "Activate Form" in that email to deliver messages.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      }

      if (response.ok && isSuccess) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent via FormSubmit.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      }

      setStatus({
        type: 'info',
        message: `Message validated, but FormSubmit returned status ${response.status}. Please try again shortly.`,
      });
    } catch {
      setStatus({
        type: 'info',
        message:
          'Message validated. FormSubmit.co is currently unreachable (origin temporarily down), so please try again once formsubmit.co is back online.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-bold text-slate-900">Send us a message</h2>
      <p className="mt-1 text-sm text-slate-600">
        Fill out the form below. Messages are delivered to raytayyab317@gmail.com via FormSubmit.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              minLength={2}
              disabled={submitting}
              value={formData.name}
              onChange={handleChange}
              placeholder="Alex Rivera"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 disabled:opacity-60"
            />
            {errors.name && <p className="mt-1.5 text-xs text-rose-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              disabled={submitting}
              value={formData.email}
              onChange={handleChange}
              placeholder="alex@university.edu"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 disabled:opacity-60"
            />
            {errors.email && <p className="mt-1.5 text-xs text-rose-600">{errors.email}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700">
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            minLength={3}
            disabled={submitting}
            value={formData.subject}
            onChange={handleChange}
            placeholder="Course syllabus question"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 disabled:opacity-60"
          />
          {errors.subject && <p className="mt-1.5 text-xs text-rose-600">{errors.subject}</p>}
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            minLength={10}
            disabled={submitting}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us what you are learning or how we can help..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 disabled:opacity-60"
          />
          {errors.message && <p className="mt-1.5 text-xs text-rose-600">{errors.message}</p>}
        </div>

        {status.message && (
          <div
            role="status"
            className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
              status.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : status.type === 'info'
                  ? 'border-amber-200 bg-amber-50 text-amber-900'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            ) : status.type === 'info' ? (
              <Info className="mt-0.5 h-5 w-5 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            )}
            <span>{status.message}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700 disabled:opacity-60 sm:w-auto"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Sending...' : 'Send message'}
        </button>
      </form>
    </div>
  );
}
