import { Clock, Mail, MapPin, Phone } from 'lucide-react';

const CONTACT_ITEMS = [
  {
    title: 'Email',
    value: 'raytayyab317@gmail.com',
    subtitle: 'We reply within 1–2 business days',
    icon: Mail,
  },
  {
    title: 'Phone',
    value: '+1 (555) 234-8910',
    subtitle: 'Mon–Fri, 9:00 AM – 5:00 PM',
    icon: Phone,
  },
  {
    title: 'Campus Hub',
    value: '420 Innovation Way, Suite 300',
    subtitle: 'Remote-first & university partner network',
    icon: MapPin,
  },
  {
    title: 'Support Hours',
    value: 'Monday – Friday',
    subtitle: '9:00 AM – 6:00 PM EST',
    icon: Clock,
  },
];

export default function ContactDetails() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Direct contact details</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Prefer reaching out directly? Use any of the channels below for admissions, team
          workshops, or technical support.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        {CONTACT_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {item.title}
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">{item.value}</p>
                <p className="mt-0.5 text-xs text-slate-600">{item.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 text-xs leading-relaxed text-teal-900">
        <p className="font-semibold">Admin email delivery active</p>
        <p className="mt-1">
          Subscriptions, sign-ups, and contact messages deliver directly to{' '}
          <span className="font-semibold">raytayyab317@gmail.com</span> via FormSubmit (or switch to
          Formspree anytime by setting{' '}
          <code className="rounded bg-teal-100 px-1 py-0.5 font-mono">FORMSPREE_ENDPOINT</code> in{' '}
          <code className="rounded bg-teal-100 px-1 py-0.5 font-mono">
            src/views/contact/ContactForm.jsx
          </code>
          ).
        </p>
      </div>
    </div>
  );
}
