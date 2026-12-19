import { motion, useScroll } from "motion/react";
import { useSmoothProgress } from "../lib/useSmoothProgress";

export default function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSmoothProgress(scrollYProgress);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#c9b17a] origin-left z-50 pointer-events-none will-change-transform"
      style={{ scaleX }}
    />
  );
}
