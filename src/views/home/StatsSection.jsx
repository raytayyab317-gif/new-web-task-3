import { STATS } from '../../data/learnlyData';

export default function StatsSection() {
  return (
    <section className="bg-indigo-600 py-14 text-white sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">{stat.value}</p>
              <p className="text-sm font-medium text-indigo-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
