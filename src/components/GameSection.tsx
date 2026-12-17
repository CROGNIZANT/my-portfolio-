import { Gamepad2, ArrowUpRight } from "lucide-react";

export default function GameSection() {
  return (
    <section
      id="game"
      className="py-24 sm:py-32 px-6 sm:px-10 text-center border-t border-[#1a1a1a] bg-[#070707] relative overflow-hidden"
    >
      {/* Background Glow & Ambient Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#c9b17a]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <h2 className="font-anton text-[clamp(4rem,18vw,16rem)] leading-[0.85] text-[#c9b17a] uppercase tracking-normal select-none">
          Gaming Portfolio
        </h2>

        <p className="text-[#cfc9bd] text-base sm:text-lg max-w-2xl mx-auto mt-6 mb-10 leading-relaxed font-manrope">
          Step into an interactive 3D gaming and web portfolio experience showcasing immersive gameplay mechanics, shader graphics, and interactive design environments.
        </p>

        {/* Launch Card / Button */}
        <div className="max-w-3xl mx-auto bg-[#0a0a0a] border border-[#262626] hover:border-[#c9b17a] p-8 sm:p-12 transition-all duration-500 shadow-2xl relative group">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="w-16 h-16 rounded-full bg-[#121212] border border-[#2a2a2a] group-hover:border-[#c9b17a] flex items-center justify-center text-[#c9b17a] transition-all duration-300 group-hover:scale-110">
              <Gamepad2 className="w-8 h-8" />
            </div>

            <div className="text-center space-y-2">
              <h3 className="font-manrope font-bold text-2xl sm:text-3xl text-white uppercase tracking-tight">
                Gaming Web Portfolio v2
              </h3>
            </div>

            <a
              href="https://crognizant.github.io/gaming-web-portfolio-v2/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-3 px-8 py-4 bg-[#c9b17a] text-[#0a0a0a] hover:bg-white font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-lg cursor-pointer"
              aria-label="Launch me"
            >
              <span>Launch me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
