import { Briefcase, CheckCircle2, MapPin, TrendingUp, Users } from 'lucide-react';
import {
  ENGINEERING_IMPACT,
  PERSONAL_INFO,
  SUMMARY_PARAGRAPHS,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

const FOCUS_PILLARS = [
  {
    icon: Briefcase,
    title: 'Scalable Rails Backends',
    text: 'Reusable service objects, clean RESTful APIs, ActiveAdmin tooling, and multi-client platform architecture.',
  },
  {
    icon: CheckCircle2,
    title: 'Async Workflows & Optimization',
    text: 'Streamlining business operations with asynchronous Sidekiq & Redis job processing alongside SQL query tuning.',
  },
  {
    icon: Users,
    title: 'Delivery & Mentorship',
    text: 'Cross-functional collaboration with Product/QA/Business, stakeholder demos, code reviews, and mentoring interns.',
  },
];

export function About() {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-400">
                01 / About &amp; Summary
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Engineering reliable backends built to scale
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{PERSONAL_INFO.location}</span>
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delayMs={60}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-300">
                {SUMMARY_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 border-t border-slate-100 pt-6 dark:border-slate-800">
                <h3 className="inline-flex items-center gap-2 font-display text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                  <TrendingUp className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  <span>Engineering Impact</span>
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {ENGINEERING_IMPACT.map((item) => (
                    <div
                      key={item.metric + item.description}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                    >
                      <p className="font-display text-lg font-extrabold text-rose-700 dark:text-rose-400">
                        {item.metric}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3 dark:border-slate-800">
                <div>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Current Role
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    Software Engineer
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Prismberry Technologies
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Core Focus
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    Ruby on Rails &amp; APIs
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sidekiq, PostgreSQL, Redis
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Availability
                  </p>
                  <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    Open to Opportunities
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Noida / Indore, India
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            {FOCUS_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delayMs={90 + idx * 50}>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {pillar.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
