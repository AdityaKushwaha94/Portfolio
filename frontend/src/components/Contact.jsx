import { profile } from "../data";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon, MailIcon } from "./Icons";

const links = [
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.links.workGithub, label: "Work GitHub", Icon: GitHubIcon },
  { href: profile.links.leetcode, label: "LeetCode", Icon: LeetCodeIcon },
];

const Contact = () => (
  <section id="contact" className="scroll-mt-16 border-t border-zinc-200 py-16 sm:py-20 dark:border-zinc-800">
    <div className="container-page">
      <div className="rounded-3xl bg-zinc-900 px-6 py-12 text-center text-white sm:px-12 dark:bg-zinc-900 dark:ring-1 dark:ring-zinc-800">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-400">Contact</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Let's talk</h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-zinc-300">
          Email is the fastest way to reach me, and I usually reply within a day.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-medium text-zinc-900 transition-colors hover:bg-zinc-200 focus-visible:ring-offset-zinc-900"
        >
          <MailIcon width={18} height={18} />
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-zinc-300">
          {links.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded transition-colors hover:text-white focus-visible:ring-offset-zinc-900"
            >
              <Icon width={16} height={16} />
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
