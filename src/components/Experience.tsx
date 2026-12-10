import { Building2, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <section id="experience" className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-400">
                03 / Experience
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Professional journey &amp; impact
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Reverse Chronological • 2022 – Present
            </span>
          </div>
        </Reveal>

        <div className="relative mt-8 space-y-6 sm:mt-12 sm:space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:hidden before:w-px before:bg-slate-200 md:before:block dark:before:bg-slate-800">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delayMs={idx * 70}>
              <article className="relative md:pl-12">
                <div
                  aria-hidden="true"
                  className={`absolute top-6 left-[7px] hidden h-4 w-4 rounded-full border-2 md:block ${
                    exp.isCurrent
                      ? 'border-rose-600 bg-rose-600 ring-4 ring-rose-100 dark:border-rose-400 dark:bg-rose-500 dark:ring-rose-950'
                      : 'border-slate-400 bg-white dark:border-slate-600 dark:bg-slate-950'
                  }`}
                />

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-slate-300 hover:shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/85 dark:hover:border-slate-700">
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start dark:border-slate-800">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                          {exp.role}
                        </h3>
                        {exp.isCurrent && (
                          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800">
                            Current
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                          <span>{exp.company}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span>{exp.location}</span>
                        </span>
                      </div>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-6">
                    {exp.projects.map((project, pIdx) => (
                      <div key={pIdx}>
                        {project.name && (
                          <h4 className="mb-3 flex items-start gap-2 font-display text-sm font-bold leading-snug text-slate-900 dark:text-slate-100">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600 dark:bg-rose-400" />
                            <span>{project.name}</span>
                          </h4>
                        )}

                        <ul className="space-y-2.5">
                          {project.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-100/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800/90 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
