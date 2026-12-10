import { Code2, Cpu, Database } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { Reveal } from './Reveal';

const GROUP_ICONS = [Code2, Database, Cpu];

export function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-slate-200/80 bg-white/70 py-14 sm:py-20 lg:py-24 dark:border-slate-800/80 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-400">
              02 / Technical Skills
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Core stack &amp; engineering capabilities
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Tools, frameworks, and backend practices applied across production
              rewards, booking, and multi-country e-commerce platforms.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <Reveal key={group.title} delayMs={idx * 70}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-slate-800 dark:text-rose-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {group.items.length} skills
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                    {group.subtitle}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-slate-200/90 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-rose-300 hover:bg-rose-50/70 hover:text-rose-800 dark:border-slate-700/80 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-rose-500/40 dark:hover:bg-rose-950/30 dark:hover:text-rose-300"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
