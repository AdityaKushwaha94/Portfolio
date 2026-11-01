import { profile } from "../data";

const Footer = () => (
  <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800">
    <div className="container-page flex flex-col items-center justify-between gap-3 text-sm text-zinc-500 sm:flex-row dark:text-zinc-400">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <a href="#top" className="rounded transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
        Back to top ↑
      </a>
    </div>
  </footer>
);

export default Footer;
