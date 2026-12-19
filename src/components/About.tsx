import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSmoothProgress } from "../lib/useSmoothProgress";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "start 25%"],
  });
  const smoothSectionProgress = useSmoothProgress(sectionProgress);
  const arcPathLength = useTransform(smoothSectionProgress, [0, 1], [0, 1]);

  const { scrollYProgress: portraitProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });
  const smoothPortraitProgress = useSmoothProgress(portraitProgress);
  const portraitY = useTransform(smoothPortraitProgress, [0, 1], [-22, 22]);
  const portraitScale = useTransform(smoothPortraitProgress, [0, 0.5, 1], [1.1, 1.04, 1.0]);

  const stats = [
    { label: "Based", value: "India", highlight: false },
    { label: "Focus", value: "Web / Motion", highlight: false },
    { label: "Building websites", value: "Every day", highlight: false },
    { label: "Mindset", value: "Always learning", highlight: true },
    { label: "Stack", value: "HTML · CSS · JS · React", highlight: false },
    { label: "Status", value: "Open to work", highlight: true },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 sm:py-32 px-6 sm:px-10 max-w-5xl mx-auto"
    >
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="text-center mb-6"
      >
        <h2 className="font-anton text-5xl sm:text-7xl md:text-8xl text-[#c9b17a] uppercase tracking-normal">
          About me
        </h2>
        {/* Scroll-drawn Curved Gold Arc */}
        <svg
          className="w-full max-w-xl mx-auto mt-2 h-7"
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
      </motion.div>

      {/* Editorial Content Container */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
        className="mt-12 bg-[#0a0a0a] border border-[#1f1f1f] p-8 sm:p-14 rounded-2xl relative"
      >
        {/* Corner framing marks */}
        <div className="absolute top-5 left-5 w-3 h-3 border-t border-l border-[#c9b17a]/50 pointer-events-none" />
        <div className="absolute top-5 right-5 w-3 h-3 border-t border-r border-[#c9b17a]/50 pointer-events-none" />
        <div className="absolute bottom-5 left-5 w-3 h-3 border-b border-l border-[#c9b17a]/50 pointer-events-none" />
        <div className="absolute bottom-5 right-5 w-3 h-3 border-b border-r border-[#c9b17a]/50 pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center sm:text-left">
          <span className="text-[0.72rem] text-[#8d887e] tracking-[0.2em] uppercase font-bold block mb-4 text-center">
            Who am I?
          </span>

          <div
            ref={portraitRef}
            className="w-full max-w-[320px] sm:max-w-[360px] mx-auto mb-8 border border-[#242424] bg-[#0f0f0f] p-2 rounded-2xl relative group"
          >
            <div className="overflow-hidden rounded-xl aspect-[4/5] bg-[#141414]">
              <motion.img
                src="/assets/aistudio/879e1197f2d9484d1630eb204633faae_8d42efae.jpg"
                alt="Krish Singh"
                style={{ y: portraitY, scale: portraitScale }}
                className="w-full h-full object-cover object-top will-change-transform"
              />
            </div>
          </div>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="font-manrope font-extrabold text-3xl sm:text-5xl lg:text-6xl uppercase leading-[1.08] mb-6 text-white text-balance text-center"
          >
            I build <span className="text-[#c9b17a]">things</span> that{" "}
            <span className="text-[#c9b17a]">ship.</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
            className="text-[#cfc9bd] text-base sm:text-xl leading-relaxed mb-5 font-normal"
          >
            I&apos;m Krish Singh, a developer and designer from India. I take an idea from a blank
            file to something people can open and use: the interface, the motion, and the code
            underneath. VS Code for Phone, SpendTracker, and so on. Not mockups, shipped apps.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EDITORIAL_EASE }}
            className="text-[#a8a39a] text-base sm:text-lg leading-relaxed mb-10 font-normal"
          >
            I care about the details most people skip. How a tap feels. Whether a screen loads
            before you lose interest. Whether the thing is still useful after the first five
            minutes.
          </motion.p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 pt-8 border-t border-[#222]">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="flex flex-col text-left"
              >
                <small className="text-[0.65rem] tracking-[0.15em] text-[#8d887e] uppercase font-medium mb-1">
                  {stat.label}
                </small>
                <div className="flex items-center gap-2">
                  <b
                    className={`text-sm sm:text-base font-bold uppercase tracking-tight ${
                      stat.highlight ? "text-[#c9b17a]" : "text-white"
                    }`}
                  >
                    {stat.value}
                  </b>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Action Navigation */}
          <div className="mt-10 pt-8 border-t border-[#1d1d1d] flex flex-wrap items-center justify-between gap-4 text-xs font-bold uppercase tracking-wider text-[#8d887e]">
            <div className="flex items-center gap-6">
              <a
                href="#expertise"
                className="text-[#c9b17a] hover:text-white transition-colors flex items-center gap-1.5"
              >
                Explore Expertise <span>↓</span>
              </a>
              <span className="text-[#333]">·</span>
              <a
                href="#work"
                className="hover:text-[#c9b17a] transition-colors flex items-center gap-1.5"
              >
                View Selected Works <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
