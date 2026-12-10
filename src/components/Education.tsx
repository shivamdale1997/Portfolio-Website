import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section
      id="education"
      className="border-y border-slate-200/80 bg-white/70 py-14 sm:py-20 lg:py-24 dark:border-slate-800/80 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-400">
              04 / Education
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Academic foundation
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2">
          {EDUCATION.map((item, idx) => (
            <Reveal key={item.degree} delayMs={idx * 70}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-slate-700 dark:text-slate-200">
                    {item.institution}
                  </p>
                </div>

                <p className="mt-5 inline-flex items-center gap-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.location}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
