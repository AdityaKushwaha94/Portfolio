import { useRef } from "react";
import { useReducedMotion, useScrollFrame } from "../hooks";

// Moves its children slower than the page, for depth: `distance` px over the first 700 px of scroll.
const Parallax = ({ distance = 120, className = "", children, ...rest }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useScrollFrame(() => {
    if (!ref.current) return;
    const y = reduce ? 0 : (Math.min(window.scrollY, 700) / 700) * distance;
    ref.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
  });
  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  );
};

export default Parallax;
