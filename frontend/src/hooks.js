import { useEffect, useRef, useState } from "react";

const REDUCE = "(prefers-reduced-motion: reduce)";

// True when the visitor asked the OS for less motion; follows changes live.
export const useReducedMotion = () => {
  const [reduce, setReduce] = useState(() => window.matchMedia(REDUCE).matches);
  useEffect(() => {
    const mq = window.matchMedia(REDUCE);
    const on = () => setReduce(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce;
};

// Runs `fn` once per animation frame after a scroll or resize. `fn` reads layout and writes styles directly,
// so scroll-linked effects never re-render React.
export const useScrollFrame = (fn) => {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    let frame = 0;
    const run = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ref.current());
    };
    run();
    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", run);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", run);
      window.removeEventListener("resize", run);
    };
  }, []);
};

const REPO_CACHE = "gh-repos-v1";

// Public repo metadata (last push, stars) for one GitHub user: one unauthenticated request per browser session.
// Any failure leaves the map empty, and the cards simply show less.
export const useGitHubRepos = (user) => {
  const [repos, setRepos] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(REPO_CACHE));
    } catch {
      return null;
    }
  });
  useEffect(() => {
    if (repos) return undefined;
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${user}/repos?per_page=100`, {
      signal: ctrl.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((list) => {
        const map = Object.fromEntries(list.map((x) => [x.name.toLowerCase(), { pushedAt: x.pushed_at, stars: x.stargazers_count }]));
        try {
          sessionStorage.setItem(REPO_CACHE, JSON.stringify(map));
        } catch {
          /* storage full or blocked: keep it in memory only */
        }
        setRepos(map);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [user, repos]);
  return repos || {};
};

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const UNITS = [
  ["year", 31536000],
  ["month", 2592000],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

export const timeAgo = (iso) => {
  const s = (new Date(iso).getTime() - Date.now()) / 1000;
  for (const [unit, sec] of UNITS) if (Math.abs(s) >= sec) return rtf.format(Math.round(s / sec), unit);
  return "just now";
};
