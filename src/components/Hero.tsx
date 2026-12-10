import { ArrowRight, Download, Mail, MapPin, Phone, Terminal } from 'lucide-react';
import { HERO_METRICS, PERSONAL_INFO } from '../data/portfolioData';
import { LinkedInIcon } from './Icons';

export function Hero() {
  return (
    <section
      id="top"
      className="bg-engineering-grid relative overflow-hidden border-b border-slate-200/80 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 dark:border-slate-800/80"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-rose-500/8 blur-3xl dark:bg-rose-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-sky-500/8 blur-3xl dark:bg-sky-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-medium leading-snug text-emerald-800 sm:rounded-full dark:border-emerald-900/70 dark:bg-emerald-950/60 dark:text-emerald-300">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              </span>
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="break-words">{PERSONAL_INFO.location}</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:mt-6 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1] dark:text-white">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-2.5 font-display text-base font-semibold text-rose-700 sm:mt-3 sm:text-xl dark:text-rose-400">
              {PERSONAL_INFO.role}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-lg dark:text-slate-300">
              Software Engineer with{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                4+ years of experience
              </span>{' '}
              architecting scalable Ruby on Rails &amp; JavaScript applications,
              automating high-throughput Sidekiq workflows, and shipping
              reliable multi-region APIs backed by PostgreSQL and Redis.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFilename}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-md sm:w-auto dark:bg-rose-600 dark:hover:bg-rose-500"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Download Resume</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2]/50 hover:text-[#0A66C2] hover:shadow-sm sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
              >
                <LinkedInIcon className="h-4 w-4 shrink-0 text-[#0A66C2] dark:text-sky-400" />
                <span>Connect on LinkedIn</span>
              </a>

              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/60 hover:text-slate-950 sm:w-auto sm:border-transparent dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
              >
                <span>Get in touch</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
            </div>

            <div className="mt-7 flex flex-col gap-2.5 border-t border-slate-200/80 pt-5 text-sm text-slate-600 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:pt-6 dark:border-slate-800/80 dark:text-slate-400">
              <a
                href={PERSONAL_INFO.emailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 items-center gap-2 transition-colors hover:text-rose-700 dark:hover:text-rose-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={PERSONAL_INFO.phoneHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-rose-700 dark:hover:text-rose-400"
              >
                <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                <span>{PERSONAL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm backdrop-blur-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900/90">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                  engineer_profile.rb
                </span>
              </div>

              <pre className="mt-4 max-w-full overflow-x-auto font-mono text-[11px] leading-5 text-slate-700 sm:text-[13px] sm:leading-6 dark:text-slate-300">
                <code>
                  <span className="text-rose-700 dark:text-rose-400">class</span>{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    ShivamDale
                  </span>
                  {'\n'}
                  {'  '}ROLE ={' '}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    &quot;Software Engineer | RoR&quot;
                  </span>
                  {'\n'}
                  {'  '}STACK = %w[
                  <span className="text-sky-700 dark:text-sky-400">
                    Rails PostgreSQL Redis Sidekiq JS
                  </span>
                  ]{'\n'}
                  {'  '}DOMAINS = [
                  <span className="text-emerald-700 dark:text-emerald-400">
                    &quot;Rewards&quot;
                  </span>
                  ,{' '}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    &quot;Booking&quot;
                  </span>
                  ,{' '}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    &quot;E-commerce&quot;
                  </span>
                  ]{'\n'}
                  {'  '}FOCUS ={' '}
                  <span className="text-emerald-700 dark:text-emerald-400">
                    &quot;APIs, Async Jobs &amp; Performance&quot;
                  </span>
                  {'\n'}
                  <span className="text-rose-700 dark:text-rose-400">end</span>
                </code>
              </pre>

              <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-5 min-[380px]:grid-cols-2 sm:gap-3 dark:border-slate-800">
                {HERO_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 transition-colors hover:border-slate-300 sm:p-3.5 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700"
                  >
                    {metric.value ? (
                      <>
                        <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                          {metric.value}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {metric.label}
                        </p>
                      </>
                    ) : (
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {metric.label}
                      </p>
                    )}
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
