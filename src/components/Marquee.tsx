import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSmoothProgress } from "../lib/useSmoothProgress";

export default function Marquee() {
  const ribbonRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ribbonRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSmoothProgress(scrollYProgress);
  const scrollShiftX = useTransform(smoothProgress, [0, 1], [0, -180]);

  const items = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "GSAP",
    "Tailwind",
    "Motion",
    "UI/UX",
    "TypeScript",
    "WebGL",
    "Next.js",
    "Creative Direction",
  ];

  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={ribbonRef}
      className="bg-[#c9b17a] text-[#0a0a0a] overflow-hidden whitespace-nowrap py-3.5 sm:py-4 select-none border-y border-[#b29b68]"
      aria-hidden="true"
    >
      <motion.div style={{ x: scrollShiftX }} className="will-change-transform">
        <div className="inline-flex items-center animate-marquee">
          {repeatedItems.map((word, index) => (
            <span
              key={index}
              className="inline-flex items-center font-anton text-xl sm:text-2xl uppercase tracking-wider mx-4 sm:mx-6"
            >
              <span>{word}</span>
              <span className="text-sm ml-4 sm:ml-6 opacity-75">✦</span>
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
