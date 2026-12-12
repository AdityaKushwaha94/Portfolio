import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { profile, projects, systems } from "../data";
import { useReducedMotion } from "../hooks";
import { toggleTheme } from "../theme";

const SECTIONS = [
  ["experience", "Experience"],
  ["systems", "Systems"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export const openPalette = () => window.dispatchEvent(new Event("palette:open"));

// ⌘K / Ctrl+K menu: jump to a section, open a project or profile, copy the email.
const CommandPalette = () => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef(null);
  const lastFocus = useRef(null);

  const go = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const items = useMemo(() => {
    const sites = systems.filter((s) => s.url && !s.url.includes("github.com"));
    return [
      ...SECTIONS.map(([id, label]) => ({ group: "Go to", label, run: () => go(id) })),
      {
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        run: () =>
          navigator.clipboard
            .writeText(profile.email)
            .then(() => setToast("Email copied"))
            .catch(() => setToast(profile.email)),
      },
      { group: "Actions", label: "Download resume", url: profile.resume },
      { group: "Actions", label: "Toggle light / dark theme", run: toggleTheme },
      ...projects.map((p) => ({ group: "Projects", label: p.name, hint: p.kind, url: p.url })),
      ...sites.map((s) => ({ group: "Links", label: s.name, hint: s.linkLabel, url: s.url })),
      { group: "Links", label: "GitHub", hint: "AdityaKushwaha94", url: profile.links.github },
      { group: "Links", label: "LinkedIn", url: profile.links.linkedin },
      { group: "Links", label: "LeetCode", url: profile.links.leetcode },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const q = query.trim().toLowerCase();
  const shown = q ? items.filter((it) => `${it.label} ${it.hint || ""} ${it.group}`.toLowerCase().includes(q)) : items;

  const show = () => {
    lastFocus.current = document.activeElement;
    window.__lenis?.stop();
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setQuery("");
    setIndex(0);
    window.__lenis?.start();
    lastFocus.current?.focus?.();
  };
  const run = (it) => {
    close();
    if (it.url) window.open(it.url, "_blank", "noopener,noreferrer");
    else it.run();
  };

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else show();
      }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  });

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    document.getElementById(`cmd-${index}`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (shown.length ? (i + 1) % shown.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (shown.length ? (i - 1 + shown.length) % shown.length : 0));
    } else if (e.key === "Enter" && shown[index]) {
      e.preventDefault();
      run(shown[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  return (
    <>
      {open && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[70] flex items-start justify-center bg-zinc-950/50 px-4 pt-[12vh] backdrop-blur-sm motion-safe:animate-[fade-up_0.18s_ease-out_both]"
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
          >
            <input
              ref={input}
              role="combobox"
              aria-expanded="true"
              aria-controls="cmd-list"
              aria-activedescendant={shown.length ? `cmd-${index}` : undefined}
              aria-autocomplete="list"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIndex(0);
              }}
              onKeyDown={onInputKey}
              placeholder="Search sections, projects, links…"
              className="w-full border-b border-zinc-200 bg-transparent px-4 py-3.5 text-base outline-none placeholder:text-zinc-400 dark:border-zinc-800"
            />
            <ul id="cmd-list" role="listbox" aria-label="Results" className="max-h-[52vh] overflow-y-auto p-2">
              {shown.length === 0 && <li className="px-3 py-8 text-center text-sm text-zinc-500">No results for “{query}”</li>}
              {shown.map((it, k) => (
                <Fragment key={`${it.group}-${it.label}`}>
                  {(k === 0 || shown[k - 1].group !== it.group) && (
                    <li role="presentation" className="px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                      {it.group}
                    </li>
                  )}
                  <li
                    id={`cmd-${k}`}
                    role="option"
                    aria-selected={k === index}
                    onMouseMove={() => setIndex(k)}
                    onClick={() => run(it)}
                    className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-sm ${
                      k === index ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100" : "text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {it.label}
                      {it.url && (
                        <span className="text-zinc-400" aria-hidden="true">
                          ↗
                        </span>
                      )}
                    </span>
                    {it.hint && <span className="truncate font-mono text-xs text-zinc-500">{it.hint}</span>}
                  </li>
                </Fragment>
              ))}
            </ul>
            <div className="flex gap-4 border-t border-zinc-200 px-4 py-2.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800">
              <span>↑↓ move</span>
              <span>↵ open</span>
              <span>esc close</span>
            </div>
          </div>
        </div>
      )}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center">
        {toast && (
          <span className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900">{toast}</span>
        )}
      </div>
    </>
  );
};

export default CommandPalette;
