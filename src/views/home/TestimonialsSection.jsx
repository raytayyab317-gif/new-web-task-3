import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/learnlyData';

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Student Stories
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Trusted by learners building their next chapter
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <div>
                <Quote className="h-6 w-6 text-indigo-500" />
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-sm font-bold text-slate-900">{item.name}</p>
                <p className="text-xs text-slate-600">{item.role}</p>
                <p className="mt-1 text-xs font-medium text-indigo-600">{item.course}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
