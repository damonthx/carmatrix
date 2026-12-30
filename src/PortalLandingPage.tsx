import React from "react";
import { motion } from "motion/react";
import { DestinationCard } from "@/src/components/ui/card-21";

interface PortalLandingPageProps {
  onSelectIQ: () => void;
  onSelectDrive: () => void;
  onNavigate?: (path: string) => void;
}

const MASTER_LOGO_URL =
  "https://res.cloudinary.com/yrhldsmj/image/upload/v1798670730/Logo-CarMatrix-Black_j3zwzp.png";
const IQ_LOGO_URL =
  "https://res.cloudinary.com/yrhldsmj/image/upload/v1798670676/Logo-CarMatrix-IQ-black_yxbyfk.png";
const DRIVE_LOGO_URL =
  "https://res.cloudinary.com/yrhldsmj/image/upload/v1798647680/Logo-CarMatrix-Drive-black_u6w1to.png";

export default function PortalLandingPage({
  onSelectIQ,
  onSelectDrive,
  onNavigate,
}: PortalLandingPageProps) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#F8FAFC] via-[#EFF4F9] to-[#E5ECF4] text-slate-900 font-poppins flex flex-col justify-between selection:bg-[#29abe2]/25 selection:text-slate-900">
      {/* Subtle Architectural Grid Background */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none"
        aria-hidden="true"
      />

      {/* Soft Brand Radial Glow */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] max-w-[100vw] h-[320px] bg-[#29abe2]/12 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Top Centered Master Logo */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-4 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <img
            src={MASTER_LOGO_URL}
            alt="CarMatrix"
            className="h-11 sm:h-14 md:h-16 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
          <p className="mt-3 text-xs sm:text-sm font-medium tracking-wide text-slate-500 text-center">
            Choose your path to a smarter automotive experience
          </p>
        </motion.div>
      </header>

      {/* Center Stage: Two Destination Cards */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 py-6 sm:py-10 flex items-center justify-center">
        <div className="flex w-full flex-col md:flex-row items-center justify-center gap-8 md:gap-10">
          {/* Card 1: CarMatrix IQ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[380px] h-[490px] sm:h-[520px]"
          >
            <DestinationCard
              imageUrl="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85"
              location="CarMatrix IQ"
              logoUrl={IQ_LOGO_URL}
              logoAlt="CarMatrix IQ"
              tagline="Know before you go."
              description="Get automotive insights, expert guidance and intelligent tools to make more informed car-buying decisions."
              ctaLabel="Get Informed"
              href="/iq"
              themeColor="202 76% 22%"
              onCardClick={(e) => {
                e.preventDefault();
                onSelectIQ();
              }}
            />
          </motion.div>

          {/* Card 2: CarMatrix Drive */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[380px] h-[490px] sm:h-[520px]"
          >
            <DestinationCard
              imageUrl="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
              location="CarMatrix Drive"
              logoUrl={DRIVE_LOGO_URL}
              logoAlt="CarMatrix Drive"
              tagline="Find what moves you."
              description="Discover cars, trucks and SUVs from our dealership partners and find the right vehicle for your lifestyle."
              ctaLabel="Find Your Vehicle"
              href="/drive"
              themeColor="222 48% 18%"
              onCardClick={(e) => {
                e.preventDefault();
                onSelectDrive();
              }}
            />
          </motion.div>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-slate-500 border-t border-slate-200/70">
        <span>© 2026 CarMatrix — Defiant Digital Holdings LLC.</span>
        {onNavigate && (
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate("privacy")}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate("terms")}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onNavigate("affiliate_disclosure")}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Affiliate Disclosure
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}
