import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Star, GitFork } from "lucide-react";
import { GITHUB_REPOS } from "../data/portfolioData";
import { useSmoothProgress } from "../lib/useSmoothProgress";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export default function Works() {
  const headingWrapRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: headingWrapRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSmoothProgress(scrollYProgress);
  const titleY = useTransform(smoothProgress, [0, 1], [36, -26]);
  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.94, 1, 1.035]);

  return (
    <section
      id="work"
      className="py-24 sm:py-32 px-6 sm:px-10 text-center border-t border-[#1a1a1a] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        <div ref={headingWrapRef}>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="text-[0.72rem] text-[#8d887e] tracking-[0.2em] uppercase font-bold block mb-2"
          >
            Scroll to explore my
          </motion.span>

          <motion.h2
            style={{ y: titleY, scale: titleScale }}
            className="font-anton text-[clamp(5rem,24vw,22rem)] leading-[0.85] text-[#c9b17a] uppercase tracking-normal select-none mb-16 sm:mb-20 will-change-transform"
          >
            Work
          </motion.h2>
        </div>

        {/* Open Source / GitHub Repositories */}
        <div className="text-left" aria-labelledby="work-repos-heading">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-10 border-b border-[#1e1e1e]"
          >
            <div>
              <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.2em] text-[#c9b17a] block mb-1.5">
                Open Source
              </span>
              <h3
                id="work-repos-heading"
                className="font-manrope font-semibold text-2xl sm:text-4xl text-white uppercase tracking-tight"
              >
                GitHub Repositories
              </h3>
            </div>
            <a
              href="https://github.com/CROGNIZANT"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#0f0f0f] border border-[#262626] hover:border-[#c9b17a] rounded-xl text-xs font-bold uppercase tracking-wider text-[#c9b17a] hover:text-white transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GITHUB_REPOS.map((repo, index) => {
              const indexLabel = String(index + 1).padStart(2, "0");
              const updatedLabel = repo.updated.replace(/^Updated\s+/i, "");

              return (
                <motion.a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.09,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group bg-[#0a0a0a] border border-[#1f1f1f] hover:border-[#c9b17a]/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 cursor-pointer relative"
                  aria-label={`Open GitHub repository ${repo.fullName}`}
                >
                  {/* Top Editorial Index & Language */}
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-anton text-2xl text-[#c9b17a] leading-none tabular-nums shrink-0">
                          {indexLabel}
                        </span>
                        <span className="font-mono text-xs text-[#8d887e] truncate">
                          {repo.fullName}
                        </span>
                      </div>
                      <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#cfc9bd] whitespace-nowrap shrink-0">
                        {repo.language}
                      </span>
                    </div>

                    {/* Title, Description & Stack */}
                    <div className="my-7 py-7 border-y border-[#181818]">
                      <h4 className="font-manrope font-bold text-2xl sm:text-3xl text-white tracking-tight group-hover:text-[#f3ebe0] transition-colors">
                        {repo.name}
                      </h4>

                      <p className="text-sm sm:text-base text-[#b9b4aa] leading-relaxed mt-3">
                        {repo.description}
                      </p>

                      <p className="text-xs uppercase tracking-[0.12em] text-[#8d887e] mt-5 leading-relaxed">
                        {repo.topics.join(" · ")}
                      </p>
                    </div>
                  </div>

                  {/* Structured Metrics & Action Footer */}
                  <div>
                    <div className="grid grid-cols-3 gap-4 mb-7">
                      <div>
                        <span className="text-[0.65rem] uppercase tracking-[0.15em] text-[#8d887e] block mb-1">
                          Stars
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-manrope font-bold text-lg text-white tabular-nums">
                          <Star className="w-3.5 h-3.5 text-[#c9b17a]" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      </div>

                      <div>
                        <span className="text-[0.65rem] uppercase tracking-[0.15em] text-[#8d887e] block mb-1">
                          Forks
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-manrope font-bold text-lg text-white tabular-nums">
                          <GitFork className="w-3.5 h-3.5 text-[#8d887e]" aria-hidden="true" />
                          {repo.forks}
                        </span>
                      </div>

                      <div>
                        <span className="text-[0.65rem] uppercase tracking-[0.15em] text-[#8d887e] block mb-1">
                          Updated
                        </span>
                        <span className="font-manrope font-semibold text-sm sm:text-base text-[#cfc9bd] tabular-nums block pt-0.5">
                          {updatedLabel}
                        </span>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#181818] flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-[#8d887e] truncate">
                        github.com/{repo.fullName}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#c9b17a] group-hover:text-white transition-colors whitespace-nowrap shrink-0">
                        <span>View Repository</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
