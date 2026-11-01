import { useEffect, useState } from "react";

// Cycles through `items`, replaying the word-in animation on each change. Static under reduced motion.
const RotatingText = ({ items, interval = 2600, className = "" }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % items.length), interval);
    return () => clearInterval(timer);
  }, [items.length, interval]);

  return (
    <span key={index} className={`inline-block motion-safe:animate-word-in ${className}`}>
      {items[index]}
    </span>
  );
};

export default RotatingText;
