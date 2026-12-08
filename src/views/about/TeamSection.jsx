import { TEAM_MEMBERS } from '../../data/learnlyData';

export default function TeamSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Meet the Team
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Educators and engineers behind Learnly
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Our curriculum authors bring years of product, classroom, and open-source experience.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="h-56 w-full bg-gradient-to-br from-indigo-100 to-slate-200">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-indigo-600">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
