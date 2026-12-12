import { marquee } from "../data";

const Row = ({ hidden }) => (
  <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
    {marquee.map((t) => (
      <li key={t} className="chip whitespace-nowrap px-3 py-1 text-sm">
        {t}
      </li>
    ))}
  </ul>
);

// Infinite, hover-to-pause tech ticker; static and scrollable when motion is reduced.
const Marquee = () => (
  <div
    className="group overflow-hidden border-y border-zinc-200 py-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] dark:border-zinc-800"
    aria-label="Technologies I use"
  >
    <div className="flex w-max motion-safe:animate-marquee motion-safe:group-hover:[animation-play-state:paused]">
      <Row />
      <Row hidden />
    </div>
  </div>
);

export default Marquee;
