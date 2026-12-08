import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-white to-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Cohort &amp; self-paced learning tracks</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Make room for <span className="text-indigo-600">what&apos;s next</span>
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Build practical, job-ready skills in web engineering, product design, and applied data
            analytics. Learn through structured projects guided by builders who do the work every
            day.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#courses"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              Explore courses
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Start free account
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            <li className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Real portfolio projects
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Beginner to intermediate paths
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Self-paced weekly modules
            </li>
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
              alt="Students collaborating on a project with laptops"
              className="h-80 w-full object-cover sm:h-96"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="border-t border-slate-800 bg-slate-950/95 p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Featured Studio Track
              </p>
              <p className="mt-1 text-base font-semibold">
                Full-Stack Web &amp; Product Design Foundations
              </p>
              <p className="mt-1 text-xs text-slate-400">
                4 capstone projects &middot; 24,000+ enrolled learners
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
