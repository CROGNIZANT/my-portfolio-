import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Smartphone, Wallet, Download, ArrowUpRight } from "lucide-react";
import { useSmoothProgress } from "../lib/useSmoothProgress";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface SoftwareApp {
  id: string;
  title: string;
  subtitle: string;
  fileName?: string;
  apkUrl: string;
  icon: "smartphone" | "wallet";
}

const SOFTWARE_APPS: SoftwareApp[] = [
  {
    id: "vscode-phone",
    title: "VS Code for Phone",
    subtitle: "Android APK · v1.12.0",
    apkUrl: "https://crognizant.github.io/Vscode-website/",
    icon: "smartphone",
  },
  {
    id: "spendtracker-apk",
    title: "Spendtracker",
    subtitle: "Android APK · Debug Build",
    apkUrl: "https://crognizant.github.io/insistor-website/",
    icon: "wallet",
  },
];

export default function SoftwareSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSmoothProgress(scrollYProgress);
  const titleY = useTransform(smoothProgress, [0, 1], [36, -26]);
  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.94, 1, 1.03]);

  return (
    <section
      ref={sectionRef}
      id="software"
      className="py-24 sm:py-32 px-6 sm:px-10 text-center border-t border-[#1a1a1a] bg-[#070707] relative overflow-hidden"
    >
      {/* Background Glow & Ambient Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#c9b17a]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.h2
          style={{ y: titleY, scale: titleScale }}
          className="font-anton text-[clamp(4rem,18vw,16rem)] leading-[0.85] text-[#c9b17a] uppercase tracking-normal select-none will-change-transform"
        >
          Software Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="text-[#cfc9bd] text-base sm:text-lg max-w-2xl mx-auto mt-6 mb-10 leading-relaxed font-manrope"
        >
          Standalone software builds, mobile utilities, and developer tools engineered for portability, speed, and everyday coding on the go.
        </motion.p>

        {/* Software Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {SOFTWARE_APPS.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: EDITORIAL_EASE,
              }}
              className="bg-[#0a0a0a] border border-[#262626] hover:border-[#c9b17a] rounded-2xl p-8 sm:p-12 transition-colors duration-500 shadow-2xl relative group flex flex-col items-center justify-between gap-6"
            >
              <div className="flex flex-col items-center gap-6">
                <div className="w-16 h-16 rounded-full bg-[#121212] border border-[#2a2a2a] group-hover:border-[#c9b17a] flex items-center justify-center text-[#c9b17a] transition-all duration-300 group-hover:scale-110">
                  {app.icon === "smartphone" ? (
                    <Smartphone className="w-8 h-8" />
                  ) : (
                    <Wallet className="w-8 h-8" />
                  )}
                </div>

                <div className="text-center space-y-2">
                  <h3 className="font-manrope font-bold text-2xl sm:text-3xl text-white uppercase tracking-tight">
                    {app.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8d887e] uppercase tracking-widest tabular-nums">
                    {app.subtitle}
                  </p>
                </div>
              </div>

              <a
                href={app.apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={app.fileName}
                className="mt-2 inline-flex items-center gap-3 px-8 py-4 bg-[#c9b17a] text-[#0a0a0a] hover:bg-white rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-lg cursor-pointer whitespace-nowrap shrink-0"
                aria-label={`Install me - ${app.title}`}
              >
                <span>Install me</span>
                {app.fileName ? (
                  <Download className="w-4 h-4" />
                ) : (
                  <ArrowUpRight className="w-4 h-4" />
                )}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
