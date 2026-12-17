/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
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

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const targets = document.querySelectorAll(".reveal-item");
    targets.forEach((t) => observer.observe(t));

    return () => observer.disconnect();
  }, [showPreloader]);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-[#c9b17a] selection:text-[#0a0a0a]">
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
        <div className="reveal-item opacity-0 translate-y-10 transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)]">
          <About />
        </div>

        {/* Expertise Grid & Interactive Capabilities */}
        <div className="reveal-item opacity-0 translate-y-10 transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)]">
          <Expertise />
        </div>

        {/* Selected Works Showcase */}
        <div className="reveal-item opacity-0 translate-y-10 transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)]">
          <Works />
        </div>

        {/* Gaming Portfolio Experience */}
        <div className="reveal-item opacity-0 translate-y-10 transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)]">
          <GameSection />
        </div>

        {/* Software Projects */}
        <div className="reveal-item opacity-0 translate-y-10 transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)]">
          <SoftwareSection />
        </div>

        {/* Interactive Creative Lab Canvas */}
        <div className="reveal-item opacity-0 translate-y-10 transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)]">
          <CreativeLab />
        </div>

        {/* Direct Contact & Collaboration Form */}
        <div className="reveal-item opacity-0 translate-y-10 transition-all duration-1000 ease-[cubic-bezier(0.2,0.7,0.2,1)]">
          <Contact />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
