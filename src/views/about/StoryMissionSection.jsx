import { Compass, Target } from 'lucide-react';

export default function StoryMissionSection() {
  return (
    <section className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Our story</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Too many learners spend months watching passive video lectures without shipping a
              single working project. Learnly began as a weekend study collective among university
              instructors and product engineers who wanted a better blueprint.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Today, our tracks combine concise conceptual lessons with realistic codebases, design
              critiques, and accessible checklists so students can see tangible progress every week.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Make high-craft technical and design education approachable, structured, and rooted
                in projects learners are proud to share.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                A world where every motivated student can turn curiosity into verifiable skill and
                step confidently into what comes next.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
