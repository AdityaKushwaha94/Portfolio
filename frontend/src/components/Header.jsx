import { useEffect, useState } from "react";
import { profile } from "../data";
import { DownloadIcon } from "./Icons";

const nav = [
  { id: "experience", label: "Experience" },
  { id: "systems", label: "Systems" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Header = () => {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? doc.scrollTop / max : 0);
        setScrolled(doc.scrollTop > 8);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // A section counts as current while it crosses the middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["top", ...nav.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur transition-colors duration-300 ${
        scrolled
          ? "border-zinc-200/80 bg-white/80 dark:border-zinc-800/80 dark:bg-zinc-950/80"
          : "border-transparent bg-white/0 dark:bg-zinc-950/0"
      }`}
    >
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <a href="#top" className="group flex items-center gap-2.5 rounded font-semibold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 font-mono text-xs text-white transition-transform duration-300 group-hover:rotate-[-8deg] dark:bg-zinc-100 dark:text-zinc-900">
            AK
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <nav aria-label="Sections" className="flex items-center gap-1 text-sm">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`relative hidden rounded-md px-3 py-1.5 transition-colors md:inline-block ${
                active === item.id
                  ? "text-zinc-900 dark:text-zinc-100"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-3 -bottom-[3px] h-0.5 origin-left rounded-full bg-emerald-500 transition-transform duration-300 ${
                  active === item.id ? "scale-x-100" : "scale-x-0"
                }`}
                aria-hidden="true"
              />
            </a>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-secondary group ml-2 px-3 py-1.5">
            <DownloadIcon width={15} height={15} className="transition-transform duration-200 group-hover:translate-y-0.5" />
            Resume
          </a>
        </nav>
      </div>
      <div className="absolute inset-x-0 bottom-[-1px] h-0.5" aria-hidden="true">
        <div className="h-full origin-left bg-gradient-to-r from-emerald-500 to-sky-500" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </header>
  );
};

export default Header;
