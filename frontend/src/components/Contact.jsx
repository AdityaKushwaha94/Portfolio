import { useState } from "react";
import { profile } from "../data";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon, MailIcon } from "./Icons";
import Reveal from "./Reveal";

const links = [
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.links.workGithub, label: "Work GitHub", Icon: GitHubIcon },
  { href: profile.links.leetcode, label: "LeetCode", Icon: LeetCodeIcon },
];

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10 focus-visible:ring-offset-zinc-900"
    >
      <span aria-live="polite">{copied ? "Copied ✓" : "Copy email"}</span>
    </button>
  );
};

const Contact = () => (
  <section id="contact" className="scroll-mt-16 border-t border-zinc-200 py-16 sm:py-24 dark:border-zinc-800">
    <div className="container-page">
      <Reveal className="relative overflow-hidden rounded-3xl bg-zinc-900 px-6 py-14 text-center text-white sm:px-12 dark:ring-1 dark:ring-zinc-800">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full bg-emerald-500/25 blur-3xl motion-safe:animate-drift" />
          <div className="absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl motion-safe:animate-drift-reverse" />
        </div>
        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Let's talk</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-zinc-300">
            Email is the fastest way to reach me, and I usually reply within a day.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-medium text-zinc-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-lg hover:shadow-emerald-500/20 focus-visible:ring-offset-zinc-900"
            >
              <MailIcon width={18} height={18} className="transition-transform duration-200 group-hover:-rotate-6" />
              {profile.email}
            </a>
            <CopyEmail />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-300">
            {links.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded transition-all duration-200 hover:-translate-y-0.5 hover:text-white focus-visible:ring-offset-zinc-900"
              >
                <Icon width={16} height={16} />
                {label}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Contact;
