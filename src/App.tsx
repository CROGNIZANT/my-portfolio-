/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import ScrollProgressRail from "./components/ScrollProgressRail";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Works from "./components/Works";
import CreativeLab from "./components/CreativeLab";
import GameSection from "./components/GameSection";
import SoftwareSection from "./components/SoftwareSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const destination = href === "#top" ? 0 : document.querySelector<HTMLElement>(href);
      if (destination === null) return;
      e.preventDefault();
      lenis.scrollTo(destination, { duration: 1.1 });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-white selection:bg-[#c9b17a] selection:text-[#0a0a0a]">
        {/* Champagne Gold Scroll Progress Rail */}
        <ScrollProgressRail />

        {/* Custom Difference Blend Ring Cursor */}
        <CustomCursor />

        {/* Preloader Sequence */}
        {showPreloader && (
          <Preloader onComplete={() => setShowPreloader(false)} />
        )}

        {/* Main Top Navigation */}
        <Navbar
          onReplayIntro={() => setShowPreloader(true)}
        />

        {/* Content Flow */}
        <main>
          {/* Kinetic Hero */}
          <Hero />

          {/* Endless Marquee Ribbon */}
          <Marquee />

          {/* Current Focus Ribbon */}
          <section className="bg-[#0c0c0c] border-b border-[#1f1f1f] py-4 px-6 sm:px-10">
            <div className="max-w-7xl mx-auto flex items-center justify-center text-center">
              <p className="font-manrope text-xs sm:text-sm uppercase tracking-[0.18em] text-[#cfc9bd]">
                Currently working on{" "}
                <span className="text-[#c9b17a] font-extrabold">
                  Artificial Intelligence
                </span>
              </p>
            </div>
          </section>

          {/* Editorial About Me */}
          <About />

          {/* Expertise Grid & Interactive Capabilities */}
          <Expertise />

          {/* Selected Works Showcase */}
          <Works />

          {/* Gaming Portfolio Experience */}
          <GameSection />

          {/* Software Projects */}
          <SoftwareSection />

          {/* Interactive Creative Lab Canvas */}
          <CreativeLab />

          {/* Direct Contact & Collaboration Form */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
