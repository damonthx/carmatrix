import React, { useId, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  Activity,
  ArrowLeft,
  Bot,
  Compass,
  ShieldCheck,
  ShoppingBag,
  Terminal,
  type LucideIcon,
} from "lucide-react";

interface PageMeta {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  accent: "blue" | "amber" | "emerald";
}

const ACCENT_MAP = {
  blue: {
    hex: "#00a2ff",
    glow: "rgba(0, 162, 255, 0.36)",
    pillBg: "rgba(0, 162, 255, 0.14)",
    pillBorder: "rgba(0, 162, 255, 0.35)",
    pillText: "#7dd3fc",
  },
  amber: {
    hex: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.30)",
    pillBg: "rgba(245, 158, 11, 0.14)",
    pillBorder: "rgba(245, 158, 11, 0.36)",
    pillText: "#fcd34d",
  },
  emerald: {
    hex: "#10b981",
    glow: "rgba(16, 185, 129, 0.30)",
    pillBg: "rgba(16, 185, 129, 0.14)",
    pillBorder: "rgba(16, 185, 129, 0.36)",
    pillText: "#6ee7b7",
  },
} as const;

const PAGE_META: Record<string, PageMeta> = {
  rankings: {
    eyebrow: "CarMatrix IQ · Pre-Lot Recon",
    title: "Vehicle Reliability Scores",
    subtitle: "Independent dependability ratings, NHTSA defect audits, and top-ranked models by class.",
    badge: "NHTSA + Reliability",
    accent: "blue",
  },
  dealer_directory: {
    eyebrow: "CarMatrix IQ · Closing Table",
    title: "Dealer Intel™ Directory",
    subtitle: "Transparent A–F dealership grades, verified doc fees, and junk-fee audit history.",
    badge: "DFW Live Grades",
    accent: "emerald",
  },
  dealers: {
    eyebrow: "CarMatrix IQ · Closing Table",
    title: "Dealer Intel™ Directory",
    subtitle: "Transparent A–F dealership grades, verified doc fees, and junk-fee audit history.",
    badge: "DFW Live Grades",
    accent: "emerald",
  },
  dealer_profile: {
    eyebrow: "CarMatrix IQ · Dealer Dossier",
    title: "Dealership Transparency Profile",
    subtitle: "Audited OTD quotes, statutory fee compliance, and nearby high-grade alternatives.",
    badge: "Verified Audit",
    accent: "emerald",
  },
  pricing: {
    eyebrow: "CarMatrix IQ · Closing Table",
    title: "AI Concierge & Negotiation Plans",
    subtitle: "Deploy anonymous proxy bidding or human-led concierge negotiation on your behalf.",
    badge: "Hybrid AI + Human",
    accent: "emerald",
  },
  negotiate_new: {
    eyebrow: "CarMatrix IQ · Deal Intake",
    title: "Launch a Managed Deal",
    subtitle: "Submit your target vehicle and quote so CarMatrix IQ can negotiate your out-the-door price.",
    badge: "Deal Setup",
    accent: "emerald",
  },
  concierge: {
    eyebrow: "CarMatrix IQ · Operations",
    title: "Concierge Negotiation Desk",
    subtitle: "Track live dealer outreach threads, competing OTD offers, and active savings.",
    badge: "Live Queue",
    accent: "emerald",
  },
  market_pulse: {
    eyebrow: "CarMatrix IQ · Finance & Market",
    title: "Automotive Market Pulse",
    subtitle: "Real-time vehicle price indexes, CPI shifts, and retail inventory leverage signals.",
    badge: "Live Macro Index",
    accent: "amber",
  },
  finance: {
    eyebrow: "CarMatrix IQ · Finance Guard",
    title: "Auto Financing & Rate Defense",
    subtitle: "Protect against APR markups, extended term traps, and predatory lender add-ons.",
    badge: "Finance Guard",
    accent: "amber",
  },
  gear: {
    eyebrow: "CarMatrix IQ · Buyer Readiness",
    title: "Buyer's Lot-Walk Gear Guide",
    subtitle: "OBD-II scanners, paint-depth gauges, and inspection essentials before you buy.",
    badge: "Field Kit",
    accent: "blue",
  },
  affiliate_disclosure: {
    eyebrow: "CarMatrix IQ · Trust & Compliance",
    title: "Affiliate & Compensation Disclosure",
    subtitle: "How CarMatrix stays 100% free and editorially independent for car buyers.",
    badge: "FTC Disclosure",
    accent: "blue",
  },
  legal: {
    eyebrow: "CarMatrix IQ · Trust & Compliance",
    title: "Trust & Compliance Center",
    subtitle: "Transparency disclosures, privacy commitments, and platform terms.",
    badge: "Compliance",
    accent: "blue",
  },
  privacy: {
    eyebrow: "CarMatrix IQ · Trust & Compliance",
    title: "Privacy Policy",
    subtitle: "How we protect your data and keep your car-buying research private.",
    badge: "Privacy",
    accent: "blue",
  },
  terms: {
    eyebrow: "CarMatrix IQ · Trust & Compliance",
    title: "Terms of Service",
    subtitle: "Platform guidelines and terms governing CarMatrix IQ tools and services.",
    badge: "Terms",
    accent: "blue",
  },
  vision: {
    eyebrow: "CarMatrix IQ · Company",
    title: "Our Vision",
    subtitle: "Leveling the dealership playing field with institutional-grade buyer intelligence.",
    badge: "About",
    accent: "blue",
  },
  team: {
    eyebrow: "CarMatrix IQ · Company",
    title: "Leadership & Editorial",
    subtitle: "The automotive insiders, analysts, and engineers behind CarMatrix IQ.",
    badge: "Editorial",
    accent: "blue",
  },
  faq: {
    eyebrow: "CarMatrix IQ · Knowledge Base",
    title: "Frequently Asked Questions",
    subtitle: "Answers on our tools, data sources, state doc-fee caps, and negotiation services.",
    badge: "Help Desk",
    accent: "blue",
  },
  contact: {
    eyebrow: "CarMatrix IQ · Support",
    title: "Contact & Support Desk",
    subtitle: "Reach our team for tool support, dealership corrections, or partnership inquiries.",
    badge: "Support",
    accent: "blue",
  },
};

const QUICK_TABS: Array<{
  id: string;
  label: string;
  icon: LucideIcon;
  dot?: string;
}> = [
  { id: "terminal", label: "Terminal", icon: Terminal, dot: "#00a2ff" },
  { id: "rankings", label: "Reliability", icon: ShieldCheck, dot: "#00a2ff" },
  { id: "market_pulse", label: "Market Pulse", icon: Activity, dot: "#f59e0b" },
  { id: "dealer_directory", label: "Dealer Intel™", icon: ShieldCheck, dot: "#10b981" },
  { id: "pricing", label: "AI Concierge", icon: Bot, dot: "#10b981" },
  { id: "gear", label: "Gear Guide", icon: ShoppingBag },
];

const SHELL_CSS = `
.cm-int-banner {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: #222222;
  color: #f1f5f9;
}
.cm-int-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px) 0 0 / 28px 28px,
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px) 0 0 / 28px 28px,
    radial-gradient(65% 120% at 92% 0%, var(--cm-int-glow), transparent 70%);
  -webkit-mask-image: linear-gradient(105deg, transparent 8%, #000 68%);
  mask-image: linear-gradient(105deg, transparent 8%, #000 68%);
}
`;

export interface InteriorPageShellProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
}

export default function InteriorPageShell({
  currentPath,
  onNavigate,
  children,
}: InteriorPageShellProps) {
  const uid = useId();
  const meta: PageMeta = PAGE_META[currentPath] ?? {
    eyebrow: "CarMatrix IQ",
    title: "Buyer Intelligence Workspace",
    subtitle: "Unbiased automotive intelligence and deal protection tools.",
    badge: "CarMatrix IQ",
    accent: "blue",
  };
  const palette = ACCENT_MAP[meta.accent];
  const normalizedTab = currentPath === "dealers" || currentPath === "dealer_profile"
    ? "dealer_directory"
    : currentPath === "negotiate_new" || currentPath === "concierge"
    ? "pricing"
    : currentPath;

  return (
    <div className="flex flex-col flex-1 font-poppins">
      <style>{SHELL_CSS}</style>

      {/* Halden-styled Interior Command Header */}
      <section
        className="cm-int-banner border-b border-white/10"
        style={{ "--cm-int-glow": palette.glow } as React.CSSProperties}
      >
        {/* Top Accent Hairline */}
        <div
          className="h-[2px] w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${palette.hex}, transparent)`,
          }}
        />

        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0"
            >
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <button
                  type="button"
                  onClick={() => onNavigate("terminal")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-3 w-3 text-[#00a2ff]" />
                  <span>Terminal</span>
                </button>
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: palette.hex }}
                >
                  {meta.eyebrow}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold"
                  style={{
                    background: palette.pillBg,
                    border: `1px solid ${palette.pillBorder}`,
                    color: palette.pillText,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: palette.hex }}
                  />
                  {meta.badge}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white leading-tight">
                {meta.title}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-2xl">
                {meta.subtitle}
              </p>
            </motion.div>

            {/* Halden-style Segmented Quick Switcher */}
            <div className="flex flex-wrap xl:flex-nowrap items-center gap-2 shrink-0">
              <div
                role="navigation"
                aria-label="Interior sections"
                className="relative isolate inline-flex max-w-full flex-wrap xl:flex-nowrap gap-0.5 rounded-[12px] bg-[#141d2a] p-1 border border-white/10"
              >
                {QUICK_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const active = normalizedTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onNavigate(tab.id)}
                      className={`relative inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[9px] px-2.5 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                        active ? "text-white" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={`${uid}-int-tab`}
                          className="absolute inset-0 -z-10 rounded-[9px] bg-[#1d293b] border border-white/15 shadow-sm"
                          transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
                        />
                      )}
                      {tab.dot ? (
                        <span
                          className="h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ background: tab.dot }}
                        />
                      ) : (
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onNavigate("guided_evaluator")}
                className="inline-flex h-10 items-center gap-1.5 rounded-[11px] bg-[#00a2ff] hover:bg-[#008ce0] px-3.5 text-xs font-bold text-white shadow-[0_6px_18px_-6px_rgba(0,162,255,0.65)] transition-all cursor-pointer"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Deal Evaluator</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interior Page Body */}
      <div className="flex-1">{children}</div>
    </div>
  );
}
