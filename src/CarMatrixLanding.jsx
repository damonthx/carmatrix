import React from 'react';
import { motion } from 'motion/react';
import {
  Terminal,
  Compass,
  ArrowUpRight,
  ArrowLeft,
} from 'lucide-react';

const HERO_CSS = `
.cm-landing-hero {
  position: relative;
  border-radius: 22px;
  color: #f0f9ff;
  background: linear-gradient(135deg, #061826 0%, #072236 55%, #041522 100%);
  box-shadow: inset 0 0 0 1px rgba(0, 162, 255, 0.24), 0 22px 54px -22px rgba(0, 0, 0, 0.7);
  overflow: hidden;
  isolation: isolate;
}
.cm-landing-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px) 0 0 / 28px 28px,
    linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px) 0 0 / 28px 28px,
    radial-gradient(85% 130% at 100% 0%, rgba(0, 162, 255, 0.44), transparent 68%);
  -webkit-mask-image: linear-gradient(110deg, transparent 12%, #000 72%);
  mask-image: linear-gradient(110deg, transparent 12%, #000 72%);
}
.cm-landing-card {
  position: relative;
  border-radius: 18px;
  background: #111824;
  transition: transform 0.28s cubic-bezier(.22,1,.36,1), box-shadow 0.28s ease;
}
`;

export default function CarMatrixLanding({
  onAccessTerminal,
  onOpenGuidedEvaluator,
  onNavigate,
}) {
  const handleTerminalClick = () => {
    if (onAccessTerminal) {
      onAccessTerminal();
    } else if (onNavigate) {
      onNavigate('terminal');
    }
  };

  const handleEvaluatorClick = () => {
    if (onOpenGuidedEvaluator) {
      onOpenGuidedEvaluator();
    } else if (onNavigate) {
      onNavigate('guided_evaluator');
    }
  };

  const EASE = [0.22, 1, 0.36, 1];

  return (
    <div className="relative bg-[#222222] text-slate-100 font-poppins overflow-x-hidden max-w-full flex flex-col flex-1 selection:bg-[#00a2ff]/30 selection:text-white">
      <style>{HERO_CSS}</style>

      {/* Top Sticky Utility Bar (matching interior Halden NavBar) */}
      <header className="sticky top-0 z-20 w-full border-b border-white/10 bg-[#141a22]/90 backdrop-blur-xl">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('portal')}
              className="flex items-center cursor-pointer group"
              aria-label="Return to CarMatrix Portal"
            >
              <img
                src="https://res.cloudinary.com/yrhldsmj/image/upload/v1798731515/Logo-CarMatrix-IQ-white_j3ldik.png"
                alt="CarMatrix IQ Logo"
                className="w-[155px] sm:w-[185px] h-auto object-contain transition-opacity group-hover:opacity-90"
                referrerPolicy="no-referrer"
              />
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold">
            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('portal')}
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft size={13} className="text-[#00a2ff]" />
                  <span>Portal</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('rankings')}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00a2ff]" />
                  <span>Used Cars</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('market_pulse')}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <span>Market Pulse</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('dealer_directory')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/12 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Dealer Intel™</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1 flex flex-col justify-center gap-6">
        {/* 1. Halden Hero Slab */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="cm-landing-hero p-7 sm:p-10 md:p-12 text-left"
        >
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl md:text-[54px] font-bold tracking-[-0.03em] text-white leading-[1.1] mb-5">
              Never Step onto a Dealership Lot{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-200 to-[#00a2ff]">
                Unarmed.
              </span>
            </h1>

            <p className="text-base sm:text-lg font-semibold text-white/95 tracking-tight mb-2.5">
              The dealership knows the numbers. Now you do, too.
            </p>
            <p className="text-xs sm:text-sm md:text-[15px] text-sky-100/75 leading-relaxed max-w-2xl">
              CarMatrix gives you the intelligence to uncover inflated prices, expose hidden fees, break down financing costs, and spot expensive dealer add-ons before you sign. Know what you&apos;re really paying, negotiate with confidence, and take control of the deal.
            </p>

            {/* 3-Sector Architecture Strip (Blue / Yellow / Green) */}
            <div className="mt-7 pt-6 border-t border-white/12 flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-2 rounded-lg bg-[#00a2ff]/15 border border-[#00a2ff]/30 px-3 py-1.5 text-[#7dd3fc]">
                <span className="h-2 w-2 rounded-full bg-[#00a2ff]" />
                01 Pre-Lot Recon
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg bg-amber-500/15 border border-amber-500/30 px-3 py-1.5 text-amber-300">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                02 Finance Traps
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-3 py-1.5 text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                03 The Closing Table
              </span>
            </div>
          </div>
        </motion.section>

        {/* 2. Two Halden-Styled Primary Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {/* Card 1: Access the Full Toolkit (#00a2ff CarMatrix Blue) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="h-full"
          >
            <button
              type="button"
              onClick={handleTerminalClick}
              className="cm-landing-card group w-full h-full p-6 sm:p-8 text-left cursor-pointer flex flex-col justify-between hover:-translate-y-1 active:scale-[0.995]"
              style={{
                boxShadow:
                  'inset 0 3px 0 #00a2ff, inset 0 0 0 1px rgba(255,255,255,0.09), 0 14px 36px -14px rgba(0,0,0,0.65)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#00a2ff]/15 border border-[#00a2ff]/35 flex items-center justify-center text-[#00a2ff] group-hover:bg-[#00a2ff] group-hover:text-white transition-all duration-200">
                    <Terminal size={22} strokeWidth={2.2} />
                  </div>
                  <span className="rounded-full bg-[#00a2ff]/12 border border-[#00a2ff]/30 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#7dd3fc]">
                    15 Live Tools
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-[#00a2ff] transition-colors">
                  Access the Full Toolkit
                </h2>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Enter the full dashboard featuring Pre-Lot Recon, Finance Guard, and Add-on Defense tools.
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between text-xs sm:text-sm font-bold text-white group-hover:text-[#00a2ff] transition-colors">
                <span>Launch Terminal Suite</span>
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-white/[0.06] border border-white/15 text-white group-hover:bg-[#00a2ff] group-hover:border-[#00a2ff] group-hover:rotate-45 transition-all duration-300">
                  <ArrowUpRight size={17} strokeWidth={2.2} />
                </span>
              </div>
            </button>
          </motion.div>

          {/* Card 2: Guide Me: Interactive Deal Evaluator (#10b981 Emerald) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="h-full"
          >
            <button
              type="button"
              onClick={handleEvaluatorClick}
              className="cm-landing-card group w-full h-full p-6 sm:p-8 text-left cursor-pointer flex flex-col justify-between hover:-translate-y-1 active:scale-[0.995]"
              style={{
                boxShadow:
                  'inset 0 3px 0 #10b981, inset 0 0 0 1px rgba(255,255,255,0.09), 0 14px 36px -14px rgba(0,0,0,0.65)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-200">
                    <Compass size={22} strokeWidth={2.2} />
                  </div>
                  <span className="rounded-full bg-emerald-500/12 border border-emerald-500/30 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-emerald-300">
                    Step-by-Step Audit
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                  Guide Me: Interactive Deal Evaluator
                </h2>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Step-by-step audit to inspect price, detect junk fee add-ons, and calculate true out-the-door costs.
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between text-xs sm:text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                <span>Start Deal Evaluation</span>
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-white/[0.06] border border-white/15 text-white group-hover:bg-emerald-500 group-hover:border-emerald-500 group-hover:rotate-45 transition-all duration-300">
                  <ArrowUpRight size={17} strokeWidth={2.2} />
                </span>
              </div>
            </button>
          </motion.div>
        </div>

        {/* 3. Subtle Editorial Disclaimer Sentences */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          className="pt-4 border-t border-white/10 text-center space-y-1.5 text-[11.5px] leading-relaxed text-slate-400/90 max-w-3xl mx-auto"
        >
          <p>
            <span className="text-slate-300 font-medium">100% Free &amp; Unbiased</span> — Zero dealership sponsorship or paid placements. Vehicle safety and defect checks draw from live <span className="text-slate-300 font-medium">NHTSA VPIC federal recall records</span>.
          </p>
          <p>
            Out-the-door quote audits cross-reference <span className="text-slate-300 font-medium">50-state statutory doc fee caps</span> and pair with <span className="text-slate-300 font-medium">AI counter-scripts</span> built for the closing table.
          </p>
        </motion.div>
      </main>
    </div>
  );
}
