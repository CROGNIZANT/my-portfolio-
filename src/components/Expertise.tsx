import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Plus } from "lucide-react";
import { EXPERTISE_LIST, type ExpertiseItem } from "../data/portfolioData";
import { useSmoothProgress } from "../lib/useSmoothProgress";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function Expertise() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: headerProgress } = useScroll({
    target: headerRef,
    offset: ["start end", "end start"],
  });
  const smoothHeader = useSmoothProgress(headerProgress);
  const titleY = useTransform(smoothHeader, [0, 1], [34, -24]);
  const titleScale = useTransform(smoothHeader, [0, 0.5, 1], [0.94, 1, 1.035]);

  const { scrollYProgress: arcProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "start 28%"],
  });
  const smoothArc = useSmoothProgress(arcProgress);
  const arcPathLength = useTransform(smoothArc, [0, 1], [0, 1]);

  const toggleRow = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="py-24 sm:py-32 px-6 sm:px-10 border-t border-[#1a1a1a] relative overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        {/* Monumental Editorial Section Heading */}
        <div ref={headerRef} className="text-center mb-12 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="text-[0.72rem] text-[#8d887e] tracking-[0.2em] uppercase font-bold block mb-3"
          >
            Capabilities &amp; Craft
          </motion.span>

          <motion.h2
            style={{ y: titleY, scale: titleScale }}
            className="font-anton text-[clamp(4.4rem,18vw,14rem)] leading-[0.86] text-[#c9b17a] uppercase tracking-normal select-none will-change-transform"
          >
            Expertise
          </motion.h2>

          {/* Curved Gold Arc matching About section */}
          <svg
            className="w-full max-w-xl mx-auto mt-3 h-7"
            viewBox="0 0 560 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <motion.path
              d="M0 4 Q280 34 560 4"
              fill="none"
              stroke="#c9b17a"
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ pathLength: arcPathLength }}
            />
          </svg>
        </div>

        {/* Main Desktop-Balanced Editorial Container */}
        <div className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-2xl p-6 sm:p-10 lg:p-12 relative">
          {/* Subtle Corner Framing Marks */}
          <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-[#c9b17a]/45 pointer-events-none" />
          <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-[#c9b17a]/45 pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-[#c9b17a]/45 pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-[#c9b17a]/45 pointer-events-none" />

          {/* Centered Kicker matching About Me */}
          <span className="text-[0.72rem] text-[#8d887e] tracking-[0.2em] uppercase font-bold block mb-5 text-center">
            What I know?
          </span>

          {/* Balanced Editorial Intro Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="text-center max-w-2xl mx-auto"
          >
            <h3 className="font-manrope font-extrabold text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.08] tracking-[-0.03em] text-white text-balance">
              Design, code, motion{" "}
              <span className="text-[#c9b17a]">&amp; live markets.</span>
            </h3>

            <p className="text-[#b9b4aa] text-sm sm:text-base leading-[1.7] mt-4 max-w-xl mx-auto">
              From crafting expressive digital products to executing intraday trades with
              strict risk discipline, every detail is built around clarity, timing, and
              repeatable process.
            </p>

            {/* Unboxed dual-discipline metadata */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.72rem] uppercase tracking-[0.16em]">
              <span className="text-[#8d887e]">
                Builder <span className="text-[#3a3a3a] mx-1.5">·</span>{" "}
                <strong className="text-white font-bold">Web &amp; Motion</strong>
              </span>
              <span className="hidden sm:inline text-[#2c2c2c]" aria-hidden="true">
                /
              </span>
              <span className="text-[#8d887e]">
                Trader <span className="text-[#3a3a3a] mx-1.5">·</span>{" "}
                <strong className="text-[#c9b17a] font-bold">Intraday Markets</strong>
              </span>
            </div>
          </motion.div>

          {/* Hairline Divider */}
          <div className="border-t border-[#1c1c1c] my-9 sm:my-10" />

          {/* Symmetrical 2x2 Desktop Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {EXPERTISE_LIST.map((item: ExpertiseItem, index: number) => {
              const isExpanded = expandedIndex === index;
              const rowIndex = Math.floor(index / 2);
              const isRowExpanded =
                expandedIndex !== null && Math.floor(expandedIndex / 2) === rowIndex;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`group flex flex-col rounded-2xl border transition-colors duration-300 overflow-hidden ${
                    isRowExpanded && !isExpanded ? "md:self-start" : "h-full"
                  } ${
                    isExpanded
                      ? "bg-[#111111] border-[#c9b17a]/55"
                      : "bg-[#0d0d0d] border-[#1f1f1f] hover:border-[#c9b17a]/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleRow(index)}
                    aria-expanded={isExpanded}
                    className="w-full flex-1 text-left p-6 sm:p-7 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9b17a]"
                  >
                    {/* Top Row: Icon + Toggle */}
                    <div className="w-full flex items-center justify-between gap-4 mb-6">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center font-mono text-base shrink-0 transition-colors duration-300 ${
                          isExpanded
                            ? "border-[#c9b17a]/60 bg-[#181510] text-[#c9b17a]"
                            : "border-[#252525] bg-[#0a0a0a] text-[#c9b17a] group-hover:border-[#c9b17a]/45"
                        }`}
                      >
                        {item.icon}
                      </div>

                      <motion.span
                        animate={{ rotate: isExpanded ? 45 : 0 }}
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          isExpanded
                            ? "border-[#c9b17a]/50 text-[#c9b17a]"
                            : "border-[#242424] text-[#8d887e] group-hover:text-[#c9b17a] group-hover:border-[#c9b17a]/40"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </div>

                    {/* Title, Description & Baseline-Aligned Metadata */}
                    <div className="w-full min-w-0 flex-1 flex flex-col">
                      <h4
                        className={`font-manrope font-bold text-xl sm:text-2xl leading-tight tracking-tight transition-colors duration-200 ${
                          isExpanded
                            ? "text-[#f3ebe0]"
                            : "text-white group-hover:text-[#c9b17a]"
                        }`}
                      >
                        {item.title}
                      </h4>

                      <p className="text-[#a8a39a] text-sm sm:text-[0.95rem] leading-[1.65] mt-2.5 mb-6">
                        {item.description}
                      </p>

                      <p className="mt-auto pt-4 border-t border-[#1b1b1b] text-[0.68rem] sm:text-[0.7rem] uppercase tracking-[0.12em] text-[#8d887e] leading-snug">
                        {item.tags.join(" · ")}
                      </p>
                    </div>
                  </button>

                  {/* Smooth Expandable Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                          <div className="pt-5 border-t border-[#222]">
                            <span className="text-[0.66rem] uppercase tracking-[0.18em] text-[#c9b17a] block mb-3.5 font-bold">
                              Focus &amp; Discipline
                            </span>
                            <ul className="space-y-2.5 text-xs sm:text-sm text-[#cfc9bd]">
                              {item.details.map((detail, dIdx) => (
                                <motion.li
                                  key={dIdx}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.3,
                                    delay: dIdx * 0.05,
                                    ease: EDITORIAL_EASE,
                                  }}
                                  className="flex items-baseline gap-2.5 leading-relaxed"
                                >
                                  <span className="text-[#c9b17a] font-bold shrink-0">
                                    ↳
                                  </span>
                                  <span>{detail}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
