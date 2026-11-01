import { profile } from "../data";
import { DownloadIcon } from "./Icons";

const nav = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const Header = () => (
  <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/80 backdrop-blur dark:border-zinc-800/80 dark:bg-zinc-950/80">
    <div className="container-page flex h-14 items-center justify-between gap-4">
      <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 font-mono text-xs text-white dark:bg-zinc-100 dark:text-zinc-900">
          AK
        </span>
        <span className="hidden sm:inline">{profile.name}</span>
      </a>
      <nav aria-label="Sections" className="flex items-center gap-1 text-sm">
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="hidden rounded-md px-3 py-1.5 text-zinc-600 transition-colors hover:text-zinc-900 md:inline-block dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            {item.label}
          </a>
        ))}
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-secondary ml-2 px-3 py-1.5">
          <DownloadIcon width={15} height={15} />
          Resume
        </a>
      </nav>
    </div>
  </header>
);

export default Header;
