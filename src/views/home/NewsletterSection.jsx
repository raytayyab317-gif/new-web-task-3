import { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Mail } from 'lucide-react';

const FORMSUBMIT_AJAX_URL = 'https://formsubmit.co/ajax/raytayyab317@gmail.com';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed || !emailPattern.test(trimmed)) {
      setError('Please enter a valid email address.');
      setStatus({ type: '', message: '' });
      return;
    }

    setError('');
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
          email: trimmed,
          _subject: `New Learnly Newsletter Subscriber: ${trimmed}`,
          _replyto: trimmed,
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
          message: `One-time FormSubmit activation sent to raytayyab317@gmail.com. Click "Activate Form" in that email to complete delivery for ${trimmed}.`,
        });
        setEmail('');
        return;
      }

      if (response.ok && isSuccess) {
        setStatus({
          type: 'success',
          message: `Subscribed! ${trimmed} has been submitted via FormSubmit.`,
        });
        setEmail('');
        return;
      }

      setStatus({
        type: 'info',
        message: `Email ${trimmed} validated, but FormSubmit returned status ${response.status}. Please try again shortly.`,
      });
    } catch {
      setStatus({
        type: 'info',
        message: `Email ${trimmed} validated. FormSubmit.co is currently unreachable from this network (origin temporarily down), so please try again once formsubmit.co is online.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 px-6 py-12 text-center text-white shadow-lg sm:px-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600/20 text-indigo-400">
            <Mail className="h-6 w-6" />
          </div>
          <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
            Get weekly study guides and new course drops
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
            Join our campus digest for project prompts, syllabus previews, and frontend engineering
            tips.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              disabled={submitting}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
              className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:opacity-60"
            >
              {submitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>

          {error && (
            <p className="mt-3 text-sm text-rose-400" role="alert">
              {error}
            </p>
          )}

          {status.message && (
            <div
              role="status"
              className={`mx-auto mt-4 inline-flex max-w-lg items-start gap-2 rounded-xl px-4 py-3 text-left text-sm ${
                status.type === 'success'
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : status.type === 'info'
                    ? 'bg-amber-500/15 text-amber-200'
                    : 'bg-rose-500/15 text-rose-300'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : status.type === 'info' ? (
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{status.message}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
