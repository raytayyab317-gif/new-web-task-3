import { CheckCircle2 } from 'lucide-react';

const GOALS = [
  {
    title: 'Clarity over complexity',
    description:
      'Break dense topics into focused, jargon-free modules that respect your time and attention.',
  },
  {
    title: 'Accessible by default',
    description:
      'Design every learning page with keyboard navigation, readable contrast, and responsive layouts.',
  },
  {
    title: 'Portfolio-ready outcomes',
    description:
      'Ensure each track culminates in working code, documented decisions, and deployable demos.',
  },
];

export default function GoalsSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Our Goals
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Principles that guide every curriculum
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {GOALS.map((goal) => (
            <div
              key={goal.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <CheckCircle2 className="h-6 w-6 text-indigo-600" />
              <h3 className="mt-4 text-lg font-bold text-slate-900">{goal.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{goal.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
