import { profile, stats } from "../data";
import { DownloadIcon, GitHubIcon, LeetCodeIcon, LinkedInIcon, MailIcon, PinIcon } from "./Icons";

const Hero = () => (
  <section id="top" className="pb-16 pt-14 sm:pb-20 sm:pt-20">
    <div className="container-page">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
        <div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
            <span>{profile.role}</span>
            <span className="inline-flex items-center gap-1 normal-case tracking-normal text-zinc-500 dark:text-zinc-400">
              <PinIcon width={13} height={13} />
              {profile.location}
            </span>
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-5 max-w-2xl text-xl leading-snug text-zinc-800 sm:text-2xl dark:text-zinc-200">{profile.headline}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <DownloadIcon width={16} height={16} />
              Download resume
            </a>
            <a href={`mailto:${profile.email}`} className="btn-secondary">
              <MailIcon width={16} height={16} />
              Email me
            </a>
            <div className="flex items-center gap-2 sm:ml-1">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="GitHub">
                <GitHubIcon />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="LinkedIn">
                <LinkedInIcon />
              </a>
              <a href={profile.links.leetcode} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="LeetCode">
                <LeetCodeIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="order-first md:order-none">
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width="357"
            height="476"
            className="h-40 w-[120px] rounded-2xl object-cover shadow-sm ring-1 ring-zinc-200 sm:h-52 sm:w-[156px] md:h-72 md:w-[216px] dark:ring-zinc-800"
          />
        </div>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 sm:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-800">
        {stats.map((s) => (
          <div key={s.label} className="bg-white px-5 py-5 dark:bg-zinc-950">
            <dt className="text-sm text-zinc-500 dark:text-zinc-400">{s.label}</dt>
            <dd className="mt-1 text-2xl font-semibold tracking-tight">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
