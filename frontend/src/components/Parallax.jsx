import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

// Moves its children slower than the page, for depth.
const Parallax = ({ distance = 120, className = "", children, ...rest }) => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : distance]);
  return (
    <motion.div style={{ y }} className={className} {...rest}>
      {children}
    </motion.div>
  );
};

export default Parallax;
