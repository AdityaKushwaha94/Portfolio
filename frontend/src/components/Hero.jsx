import { profile } from "../data";
import { DownloadIcon, GitHubIcon, LeetCodeIcon, LinkedInIcon, MailIcon, PinIcon } from "./Icons";
import Parallax from "./Parallax";
import RotatingText from "./RotatingText";

// Staggered entrance: each step starts a little after the previous one.
const step = (i) => ({ animationDelay: `${120 + i * 110}ms` });

const Hero = () => (
  <section id="top" className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="hero-grid absolute inset-0 motion-safe:animate-[fade-up_1.2s_ease_both]" />
      <Parallax distance={90} className="absolute inset-0">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl motion-safe:animate-drift dark:bg-emerald-500/15" />
      </Parallax>
      <Parallax distance={190} className="absolute inset-0">
        <div className="absolute -right-16 top-24 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl motion-safe:animate-drift-reverse dark:bg-sky-500/10" />
      </Parallax>
    </div>

    <div className="container-page relative">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
        <div>
          <p
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur motion-safe:animate-fade-up dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300"
            style={step(0)}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.role} at Pazago
            <span className="text-zinc-300 dark:text-zinc-600">|</span>
            <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
              <PinIcon width={12} height={12} />
              {profile.location}
            </span>
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight motion-safe:animate-fade-up sm:text-6xl" style={step(1)}>
            {profile.name}
          </h1>

          <p className="mt-5 max-w-2xl text-xl leading-snug text-zinc-800 motion-safe:animate-fade-up sm:text-2xl dark:text-zinc-200" style={step(2)}>
            <span className="sr-only">{profile.headline}</span>
            <span aria-hidden="true">
              {profile.headlineLead}
              <br />
              <RotatingText items={profile.headlineEndings} className="font-semibold text-emerald-700 dark:text-emerald-400" />
            </span>
          </p>

          <p className="mt-5 max-w-2xl leading-relaxed text-zinc-600 motion-safe:animate-fade-up dark:text-zinc-400" style={step(3)}>
            {profile.summary}
          </p>

          <p className="mt-3 text-sm text-zinc-500 motion-safe:animate-fade-up dark:text-zinc-400" style={step(3)}>
            {profile.relocation}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 motion-safe:animate-fade-up" style={step(4)}>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-primary group">
              <DownloadIcon width={16} height={16} className="transition-transform duration-200 group-hover:translate-y-0.5" />
              Download resume
            </a>
            <a href={`mailto:${profile.email}`} className="btn-secondary group">
              <MailIcon width={16} height={16} className="transition-transform duration-200 group-hover:-rotate-6" />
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

        <div className="order-first motion-safe:animate-scale-in md:order-none" style={step(1)}>
          <div className="relative w-fit overflow-hidden rounded-2xl p-[2px] shadow-lg shadow-emerald-900/5">
            <div
              className="absolute inset-[-60%] bg-[conic-gradient(from_0deg,transparent_0deg,#34d399_70deg,transparent_140deg,transparent_360deg)] motion-safe:animate-spin-slow"
              aria-hidden="true"
            />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-zinc-200 dark:ring-zinc-800" aria-hidden="true" />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="357"
              height="476"
              className="relative block h-40 w-[120px] rounded-[14px] object-cover sm:h-52 sm:w-[156px] md:h-72 md:w-[216px]"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
