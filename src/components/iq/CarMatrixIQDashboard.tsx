import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, animate, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowLeftRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  DollarSign,
  FileSearch,
  HelpCircle,
  Moon,
  Scale,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  TrendingDown,
  TrendingUp,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

type SectorId = "all" | "recon" | "finance" | "closing";
type ThemeMode = "dark" | "light";

interface IQToolItem {
  id: string;
  target: string;
  name: string;
  tag: string;
  desc: string;
  icon: LucideIcon;
  sector: "recon" | "finance" | "closing";
}

interface SectorMeta {
  id: "recon" | "finance" | "closing";
  code: string;
  name: string;
  badge: string;
  color: string;
  softBgDark: string;
  softBgLight: string;
  textDark: string;
  textLight: string;
}

export interface CarMatrixIQDashboardProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  openTools: Record<string, boolean>;
  onScrollToTool: (toolId: string) => void;
  onExpandAll?: () => void;
  onCollapseAll?: () => void;
  onNavigate?: (path: string) => void;
  onStartTour?: () => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IO: [number, number, number, number] = [0.65, 0, 0.35, 1];

const SECTORS: SectorMeta[] = [
  {
    id: "recon",
    code: "SECTOR 01",
    name: "Pre-Lot Recon",
    badge: "INTEL & VERIFICATION",
    color: "#00a2ff",
    softBgDark: "rgba(0, 162, 255, 0.14)",
    softBgLight: "rgba(0, 162, 255, 0.10)",
    textDark: "#38bdf8",
    textLight: "#0284c7",
  },
  {
    id: "finance",
    code: "SECTOR 02",
    name: "Finance Trap Detectors",
    badge: "FINANCE GUARD",
    color: "#f59e0b",
    softBgDark: "rgba(245, 158, 11, 0.15)",
    softBgLight: "rgba(245, 158, 11, 0.12)",
    textDark: "#fbbf24",
    textLight: "#b45309",
  },
  {
    id: "closing",
    code: "SECTOR 03",
    name: "The Closing Table",
    badge: "ADD-ON DEFENSE",
    color: "#10b981",
    softBgDark: "rgba(16, 185, 129, 0.15)",
    softBgLight: "rgba(16, 185, 129, 0.12)",
    textDark: "#34d399",
    textLight: "#047857",
  },
];

const ALL_TOOLS: IQToolItem[] = [
  // Sector 01 — Pre-Lot Recon (CarMatrix Blue #00a2ff)
  {
    id: "pros-cons-auditor",
    target: "pros-cons-auditor",
    name: "Used Car Pros & Cons Auditor",
    tag: "TRUTH MATRIX",
    desc: "Raw consumer breakdown: mechanical flaws, pros & verdict",
    icon: Scale,
    sector: "recon",
  },
  {
    id: "vin-checker",
    target: "vin-checker",
    name: "VIN & Recall Decoder",
    tag: "NHTSA AUDIT",
    desc: "Scan factory specs & open safety recall campaigns",
    icon: Search,
    sector: "recon",
  },
  {
    id: "reliability-problems",
    target: "reliability-problems",
    name: "Used Car Reliability & Flaws",
    tag: "DEFECT LOG",
    desc: "Known powertrain issues, complaints & model-year red flags",
    icon: Wrench,
    sector: "recon",
  },
  {
    id: "tco-calculator",
    target: "tco-calculator",
    name: "5-Year Ownership TCO",
    tag: "DEPRECIATION",
    desc: "True cost of fuel, insurance, maintenance & resale",
    icon: Calculator,
    sector: "recon",
  },
  {
    id: "valuation-estimator",
    target: "valuation-estimator",
    name: "Live Market Valuation",
    tag: "TRUE VALUE",
    desc: "Fair retail benchmark & wholesale trade-in equity",
    icon: DollarSign,
    sector: "recon",
  },
  {
    id: "inspection-checklist",
    target: "inspection-checklist",
    name: "Pre-Purchase Inspection",
    tag: "40-PT CHECK",
    desc: "Physical mechanical & cosmetic lot-walk checklist",
    icon: ShieldCheck,
    sector: "recon",
  },
  {
    id: "test-drive-dossier",
    target: "test-drive-dossier",
    name: "Test-Drive Dossier",
    tag: "LOT REPORT",
    desc: "Structured scoring sheet for comparing finalist vehicles",
    icon: BookOpen,
    sector: "recon",
  },

  // Sector 02 — Finance Trap Detectors (Yellow / Amber #f59e0b)
  {
    id: "loan-calculator",
    target: "loan-calculator",
    name: "Auto Loan Calculator",
    tag: "RATE SHIELD",
    desc: "Purchasing power, amortized interest & APR markup check",
    icon: SlidersHorizontal,
    sector: "finance",
  },
  {
    id: "lease-vs-finance",
    target: "lease-vs-finance",
    name: "Lease vs. Buy Simulator",
    tag: "TERMS AUDIT",
    desc: "Compare equity accumulation vs. lease cashflow traps",
    icon: ArrowLeftRight,
    sector: "finance",
  },
  {
    id: "depreciation-curve",
    target: "depreciation-curve",
    name: "Negative Equity Check",
    tag: "EQUITY TRAP",
    desc: "Identify underwater loan risk & 7-year value curve",
    icon: TrendingDown,
    sector: "finance",
  },

  // Sector 03 — The Closing Table (Green / Emerald #10b981)
  {
    id: "quote-auditor",
    target: "quote-auditor",
    name: "Out-The-Door (OTD) Calculator",
    tag: "JUNK FEE AUDIT",
    desc: "Separate legitimate taxes/fees from bogus dealer add-ons",
    icon: FileSearch,
    sector: "closing",
  },
  {
    id: "ai-advisor",
    target: "ai-advisor",
    name: "Automotive Knowledge Engine",
    tag: "AI LEVERAGE",
    desc: "Tactical dealer counter-scripts & negotiation intelligence",
    icon: Cpu,
    sector: "closing",
  },
  {
    id: "state-fees",
    target: "state-fees",
    name: "50-State Statutory Doc Fees",
    tag: "LEGAL CAPS",
    desc: "Statutory legal doc-fee ceilings & state averages",
    icon: Scale,
    sector: "closing",
  },
  {
    id: "ev-comparison",
    target: "ev-comparison",
    name: "EV vs. Gas Cost Analyzer",
    tag: "POWERTRAIN",
    desc: "Charging vs. fuel savings, incentives & payback period",
    icon: Zap,
    sector: "closing",
  },
  {
    id: "market-trends",
    target: "market-trends",
    name: "Market Trends & Price Index",
    tag: "LIVE PULSE",
    desc: "Days-supply shifts, wholesale trajectories & regional pricing",
    icon: TrendingUp,
    sector: "closing",
  },
];

const HALDEN_IQ_CSS = `
.cm-iq-shell {
  --iq-accent: #00a2ff;
  --iq-accent-deep: #042033;
  --iq-accent-mid: #0077c2;
  --iq-yellow: #f59e0b;
  --iq-green: #10b981;
  --iq-bg: #222222;
  --iq-card: #111824;
  --iq-muted: #172030;
  --iq-border: rgba(255, 255, 255, 0.09);
  --iq-border-strong: rgba(255, 255, 255, 0.16);
  --iq-fg: #f1f5f9;
  --iq-fg-muted: #94a3b8;
  --iq-fg-faint: #64748b;
  --iq-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
}
.cm-iq-shell.cm-iq-light {
  --iq-bg: #eef2f7;
  --iq-card: #ffffff;
  --iq-muted: #f1f5f9;
  --iq-border: rgba(15, 23, 42, 0.09);
  --iq-border-strong: rgba(15, 23, 42, 0.16);
  --iq-fg: #0f172a;
  --iq-fg-muted: #475569;
  --iq-fg-faint: #64748b;
  --iq-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);
}
.cm-iq-card {
  position: relative;
  min-width: 0;
  border-radius: 18px;
  background: var(--iq-card);
  box-shadow: inset 0 0 0 1px var(--iq-border), var(--iq-shadow);
  transition: background-color 0.35s cubic-bezier(.22,1,.36,1), box-shadow 0.25s ease;
}
.cm-iq-hero {
  color: #f0f9ff;
  background: linear-gradient(135deg, #061826 0%, #072236 55%, #041522 100%);
  box-shadow: inset 0 0 0 1px rgba(0, 162, 255, 0.22), 0 18px 48px -20px rgba(0, 162, 255, 0.35);
  overflow: hidden;
  isolation: isolate;
}
.cm-iq-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px) 0 0 / 28px 28px,
    linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px) 0 0 / 28px 28px,
    radial-gradient(85% 130% at 100% 0%, rgba(0, 162, 255, 0.48), transparent 68%);
  -webkit-mask-image: linear-gradient(110deg, transparent 15%, #000 72%);
  mask-image: linear-gradient(110deg, transparent 15%, #000 72%);
}
.cm-iq-arrow {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  box-shadow: inset 0 0 0 1px currentColor;
  transition: transform 0.3s cubic-bezier(.22,1,.36,1), background-color 0.2s, color 0.2s;
}
.cm-iq-arrow:hover {
  transform: rotate(45deg);
}
`;

function Num({
  value,
  fmt,
  duration = 0.9,
  delay = 0,
}: {
  value: number;
  fmt: (v: number) => string;
  duration?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : 0);
  const last = useRef(reduce ? value : 0);

  useEffect(() => {
    if (reduce) {
      last.current = value;
      setShown(value);
      return;
    }
    const controls = animate(last.current, value, {
      duration,
      delay,
      ease: EASE,
      onUpdate: (x) => {
        last.current = x;
        setShown(x);
      },
    });
    return () => controls.stop();
  }, [value, reduce, duration, delay]);

  return <>{fmt(shown)}</>;
}

function RiseTitle({ text }: { text: string }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <h1 className="text-[clamp(26px,2.8vw,36px)] font-bold leading-[1.12] tracking-[-0.03em]">
        {text}
      </h1>
    );
  }
  const words = text.split(" ");
  let n = 0;
  return (
    <h1
      aria-label={text}
      className="text-[clamp(26px,2.8vw,36px)] font-bold leading-[1.12] tracking-[-0.03em]"
    >
      {words.map((w, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-top">
            {[...w].map((ch, ci) => {
              const i = n++;
              return (
                <motion.span
                  key={ci}
                  className="inline-block"
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1], delay: 0.03 + i * 0.018 }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
          {wi < words.length - 1 ? " " : null}
        </span>
      ))}
    </h1>
  );
}

const land = (i: number) => ({
  initial: { opacity: 0, y: 14, scale: 0.988 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.48, ease: EASE, delay: 0.06 + i * 0.045 },
});

export default function CarMatrixIQDashboard({
  activeFilter,
  setActiveFilter,
  openTools,
  onScrollToTool,
  onExpandAll,
  onCollapseAll,
  onNavigate,
  onStartTour,
}: CarMatrixIQDashboardProps) {
  const uid = useId();
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [query, setQuery] = useState("");

  const isDark = theme === "dark";

  const normalizedSector: SectorId =
    activeFilter === "recon" || activeFilter === "finance" || activeFilter === "closing"
      ? activeFilter
      : "all";

  const openCount = useMemo(
    () => ALL_TOOLS.filter((t) => Boolean(openTools[t.id])).length,
    [openTools]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_TOOLS.filter((t) => {
      if (normalizedSector !== "all" && t.sector !== normalizedSector) return false;
      if (!q) return true;
      return `${t.name} ${t.tag} ${t.desc}`.toLowerCase().includes(q);
    });
  }, [normalizedSector, query]);

  const sectorCounts = useMemo(
    () => ({
      recon: ALL_TOOLS.filter((t) => t.sector === "recon").length,
      finance: ALL_TOOLS.filter((t) => t.sector === "finance").length,
      closing: ALL_TOOLS.filter((t) => t.sector === "closing").length,
    }),
    []
  );

  const visibleSectors = useMemo(
    () =>
      SECTORS.filter(
        (s) => normalizedSector === "all" || s.id === normalizedSector
      ),
    [normalizedSector]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`cm-iq-shell ${isDark ? "" : "cm-iq-light"} w-full border-b transition-colors duration-300 font-poppins`}
        style={{
          background: "var(--iq-bg)",
          color: "var(--iq-fg)",
          borderColor: "var(--iq-border)",
        }}
      >
        <style>{HALDEN_IQ_CSS}</style>

        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-7 pb-10">
          {/* Page Head (Halden style: eyebrow + animated RiseTitle + Search & Theme Toggle) */}
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <div className="min-w-0">
              <motion.p
                className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#00a2ff]"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                CarMatrix IQ · Automotive Command Terminal
              </motion.p>
              <RiseTitle text="Buyer Intelligence Dashboard" />
              <motion.p
                className="mt-1 text-sm"
                style={{ color: "var(--iq-fg-muted)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.18 }}
              >
                Audit vehicle pricing, detect financing traps, and strip dealer junk fees from one workspace.
              </motion.p>
            </div>

            <motion.div
              className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE, delay: 0.12 }}
            >
              {/* Instant Tool Search */}
              <div className="relative flex-1 sm:w-[240px] sm:flex-none">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                  style={{ color: "var(--iq-fg-muted)" }}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter tools (VIN, OTD, APR)..."
                  aria-label="Filter CarMatrix IQ tools"
                  className="h-10 w-full rounded-[11px] pl-9 pr-3 text-xs font-medium outline-none transition-shadow"
                  style={{
                    background: "var(--iq-card)",
                    color: "var(--iq-fg)",
                    boxShadow: "inset 0 0 0 1px var(--iq-border-strong)",
                  }}
                />
              </div>

              {/* Theme Switcher */}
              <button
                type="button"
                onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
                aria-label={isDark ? "Switch dashboard to light theme" : "Switch dashboard to dark theme"}
                title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] cursor-pointer transition-colors"
                style={{
                  background: "var(--iq-card)",
                  color: "var(--iq-fg-muted)",
                  boxShadow: "inset 0 0 0 1px var(--iq-border-strong)",
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    {isDark ? <Moon className="h-4 w-4 text-[#00a2ff]" /> : <Sun className="h-4 w-4 text-amber-500" />}
                  </motion.span>
                </AnimatePresence>
              </button>

              {/* Guided Deal Evaluator CTA */}
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate("guided_evaluator")}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-[11px] bg-[#00a2ff] hover:bg-[#008ce0] px-4 text-xs font-bold text-white shadow-[0_6px_20px_-6px_rgba(0,162,255,0.65)] transition-all cursor-pointer"
                >
                  <Compass className="h-4 w-4" />
                  <span>Deal Evaluator</span>
                </button>
              )}
            </motion.div>
          </div>

          {/* ================= TOP HALDEN BENTO ROW (12-COL GRID) ================= */}
          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
            {/* 1. HERO SLAB (7 cols on lg) */}
            <motion.article
              {...land(0)}
              className="cm-iq-card cm-iq-hero lg:col-span-7 p-5 sm:p-6 grid grid-cols-1 gap-x-7 gap-y-5 sm:grid-cols-[minmax(0,1fr)_auto]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#00a2ff]/15 border border-[#00a2ff]/35 px-2.5 py-0.5 text-[11px] font-bold text-[#7dd3fc]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00a2ff] animate-pulse" />
                    <span>Live Buyer Defense Suite</span>
                  </div>
                  <p className="mt-3 text-[clamp(34px,3.6vw,48px)] font-extrabold leading-none tracking-[-0.04em] text-white">
                    <Num value={ALL_TOOLS.length} fmt={(v) => `${Math.round(v)} Tools`} duration={1.0} delay={0.15} />
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-sky-100/80">
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-400/20 px-1.5 py-0.5 text-[11px] font-bold text-emerald-300">
                      100% Free
                    </span>
                    <span>Unbiased NHTSA, MarketCheck &amp; 50-State Fee Intelligence</span>
                  </p>
                </div>

                {onStartTour && (
                  <button
                    type="button"
                    onClick={onStartTour}
                    aria-label="Start interactive terminal tour"
                    title="Interactive Terminal Tour"
                    className="cm-iq-arrow text-sky-100 hover:bg-white hover:text-[#042033] cursor-pointer"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                )}
              </div>

              {/* Readiness Meter */}
              <div className="self-end sm:col-start-1">
                <div
                  className="relative h-2.5 overflow-hidden rounded-full bg-white/12"
                  role="meter"
                  aria-label="Workbench active tools"
                  aria-valuemin={0}
                  aria-valuemax={ALL_TOOLS.length}
                  aria-valuenow={openCount}
                >
                  <motion.span
                    className="absolute inset-0 origin-left rounded-full"
                    style={{ background: "linear-gradient(90deg, #00a2ff, #38bdf8, #34d399)" }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: Math.max(0.14, openCount / ALL_TOOLS.length) }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-sky-100/80">
                  <span>
                    <strong className="text-white">{openCount}</strong> of {ALL_TOOLS.length} tools expanded in workbench
                  </span>
                  <div className="flex items-center gap-3">
                    {onExpandAll && (
                      <button
                        type="button"
                        onClick={onExpandAll}
                        className="font-bold text-[#7dd3fc] hover:text-white transition-colors cursor-pointer"
                      >
                        Expand all
                      </button>
                    )}
                    {onCollapseAll && openCount > 0 && (
                      <button
                        type="button"
                        onClick={onCollapseAll}
                        className="font-semibold text-sky-200/70 hover:text-white transition-colors cursor-pointer"
                      >
                        Collapse all
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right KPI Stack */}
              <dl className="grid grid-cols-3 border-t border-white/15 pt-3.5 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:grid-cols-1 sm:content-center sm:gap-1 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                {[
                  { label: "Recon Tools", value: sectorCounts.recon, accent: "#38bdf8" },
                  { label: "Finance Guards", value: sectorCounts.finance, accent: "#fbbf24" },
                  { label: "Closing Tools", value: sectorCounts.closing, accent: "#34d399" },
                ].map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`py-1 sm:py-2 ${idx > 0 ? "border-l border-white/12 pl-3 sm:border-l-0 sm:border-t sm:pl-0" : ""}`}
                  >
                    <dt className="text-[11px] font-semibold text-sky-100/75">{stat.label}</dt>
                    <dd
                      className="mt-0.5 text-xl sm:text-2xl font-extrabold leading-tight tracking-[-0.03em]"
                      style={{ color: stat.accent }}
                    >
                      <Num value={stat.value} fmt={(v) => `${Math.round(v)}`} delay={0.25 + idx * 0.06} />
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.article>

            {/* 2. SECTOR MIX & QUICK INTEL CARD (5 cols on lg — Halden "Open Pipeline" style) */}
            <motion.article {...land(1)} className="cm-iq-card lg:col-span-5 p-5 sm:p-6 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-[15px] font-extrabold tracking-[-0.02em]">Toolkit Architecture</h2>
                  <p className="text-xs mt-0.5" style={{ color: "var(--iq-fg-muted)" }}>
                    Click a sector below to focus your workbench
                  </p>
                </div>
                {onStartTour && (
                  <button
                    type="button"
                    onClick={onStartTour}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#00a2ff] hover:underline cursor-pointer"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    <span>Tour</span>
                  </button>
                )}
              </div>

              {/* 3-Color Segmented Bar: Blue (#00a2ff), Yellow (#f59e0b), Green (#10b981) */}
              <motion.div
                className="mt-4 flex h-7 origin-left gap-1 overflow-hidden rounded-[10px]"
                role="img"
                aria-label="Tools by sector: 7 Pre-Lot Recon, 3 Finance Traps, 5 Closing Table"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
              >
                <button
                  type="button"
                  onClick={() => setActiveFilter(normalizedSector === "recon" ? "all" : "recon")}
                  style={{ flexGrow: sectorCounts.recon, background: "#00a2ff" }}
                  className="h-full basis-0 rounded-l-[10px] hover:brightness-110 transition-all cursor-pointer"
                  title="Filter: Pre-Lot Recon (7 tools)"
                />
                <button
                  type="button"
                  onClick={() => setActiveFilter(normalizedSector === "finance" ? "all" : "finance")}
                  style={{ flexGrow: sectorCounts.finance, background: "#f59e0b" }}
                  className="h-full basis-0 hover:brightness-110 transition-all cursor-pointer"
                  title="Filter: Finance Trap Detectors (3 tools)"
                />
                <button
                  type="button"
                  onClick={() => setActiveFilter(normalizedSector === "closing" ? "all" : "closing")}
                  style={{ flexGrow: sectorCounts.closing, background: "#10b981" }}
                  className="h-full basis-0 rounded-r-[10px] hover:brightness-110 transition-all cursor-pointer"
                  title="Filter: The Closing Table (5 tools)"
                />
              </motion.div>

              {/* Sector Legend */}
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SECTORS.map((s) => {
                  const count = sectorCounts[s.id];
                  const isActive = normalizedSector === s.id;
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => setActiveFilter(isActive ? "all" : s.id)}
                        className="w-full rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer"
                        style={{
                          background: isActive
                            ? isDark
                              ? s.softBgDark
                              : s.softBgLight
                            : "var(--iq-muted)",
                          boxShadow: isActive
                            ? `inset 0 0 0 1.5px ${s.color}`
                            : "inset 0 0 0 1px var(--iq-border)",
                        }}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-[3px] shrink-0" style={{ background: s.color }} />
                          <span className="text-xs font-extrabold">{count}</span>
                        </div>
                        <p className="mt-1.5 text-xs font-bold truncate">
                          {s.id === "finance" ? "Finance Traps" : s.id === "closing" ? "Closing Table" : s.name}
                        </p>
                        <p className="text-[10.5px] font-medium truncate" style={{ color: "var(--iq-fg-faint)" }}>
                          {s.badge}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Quick Cross-Platform Intelligence Pills */}
              {onNavigate && (
                <div className="mt-auto pt-4 flex flex-wrap items-center gap-2 border-t" style={{ borderColor: "var(--iq-border)" }}>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider mr-1" style={{ color: "var(--iq-fg-faint)" }}>
                    Jump to:
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate("dealer_directory")}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/12 border border-emerald-500/25 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="h-3 w-3" />
                    Dealer Intel™
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("rankings")}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold text-[#00a2ff] bg-[#00a2ff]/12 border border-[#00a2ff]/25 hover:bg-[#00a2ff]/20 transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    Reliability
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("market_pulse")}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold text-amber-400 bg-amber-500/12 border border-amber-500/25 hover:bg-amber-500/20 transition-colors cursor-pointer"
                  >
                    <Activity className="h-3 w-3" />
                    Market Pulse
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("pricing")}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold text-sky-300 bg-sky-500/12 border border-sky-400/25 hover:bg-sky-500/20 transition-colors cursor-pointer"
                  >
                    <Bot className="h-3 w-3" />
                    AI Concierge
                  </button>
                </div>
              )}
            </motion.article>
          </div>

          {/* ================= SEGMENTED FILTER BAR (HALDEN SEG CONTROL) ================= */}
          <div className="mt-6 mb-4 flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Filter toolkit by sector"
              className="relative isolate inline-flex max-w-full flex-wrap gap-1 rounded-[12px] p-1"
              style={{
                background: "var(--iq-muted)",
                boxShadow: "inset 0 0 0 1px var(--iq-border)",
              }}
            >
              {[
                { id: "all" as SectorId, label: `All Tools (${ALL_TOOLS.length})`, dot: null },
                { id: "recon" as SectorId, label: "01 Pre-Lot Recon", dot: "#00a2ff" },
                { id: "finance" as SectorId, label: "02 Finance Traps", dot: "#f59e0b" },
                { id: "closing" as SectorId, label: "03 Closing Table", dot: "#10b981" },
              ].map((opt) => {
                const isSelected = normalizedSector === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(opt.id)}
                    className="relative inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-[9px] px-3 text-xs font-bold transition-colors cursor-pointer"
                    style={{ color: isSelected ? "var(--iq-fg)" : "var(--iq-fg-muted)" }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={`${uid}-sector-seg`}
                        className="absolute inset-0 -z-10 rounded-[9px]"
                        style={{
                          background: "var(--iq-card)",
                          boxShadow: "0 0 0 1px var(--iq-border-strong), 0 1px 3px rgba(0,0,0,0.12)",
                        }}
                        transition={{ duration: 0.4, ease: EASE_IO }}
                      />
                    )}
                    {opt.dot && (
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ background: opt.dot }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium" style={{ color: "var(--iq-fg-muted)" }}>
              Showing <strong style={{ color: "var(--iq-fg)" }}>{filteredTools.length}</strong>{" "}
              {filteredTools.length === 1 ? "tool" : "tools"} · click any tool to launch below
            </p>
          </div>

          {/* ================= 3-COLUMN HALDEN PIPELINE LAUNCHER ================= */}
          <div
            className={`grid grid-cols-1 gap-4 ${
              visibleSectors.length === 1 ? "lg:grid-cols-1" : "lg:grid-cols-3"
            }`}
          >
            {visibleSectors.map((sector, sIdx) => {
              const sectorTools = filteredTools.filter((t) => t.sector === sector.id);
              return (
                <motion.section
                  key={sector.id}
                  {...land(sIdx + 2)}
                  className="cm-iq-card flex flex-col p-4 sm:p-5 overflow-hidden"
                  style={{
                    boxShadow: `inset 0 3px 0 ${sector.color}, inset 0 0 0 1px var(--iq-border), var(--iq-shadow)`,
                  }}
                >
                  {/* Column Header */}
                  <div className="flex items-start justify-between gap-2 pb-3.5 border-b" style={{ borderColor: "var(--iq-border)" }}>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ background: sector.color, boxShadow: `0 0 10px ${sector.color}` }}
                        />
                        <span
                          className="text-[10.5px] font-extrabold uppercase tracking-[0.12em]"
                          style={{ color: isDark ? sector.textDark : sector.textLight }}
                        >
                          {sector.code} · {sector.badge}
                        </span>
                      </div>
                      <h3 className="mt-1 text-lg font-extrabold tracking-[-0.02em]">{sector.name}</h3>
                    </div>
                    <span
                      className="min-w-7 rounded-full px-2 py-0.5 text-center text-xs font-extrabold"
                      style={{
                        background: isDark ? sector.softBgDark : sector.softBgLight,
                        color: isDark ? sector.textDark : sector.textLight,
                      }}
                    >
                      {sectorTools.length}
                    </span>
                  </div>

                  {/* Tool Rows */}
                  <div
                    className={`mt-3 grid gap-2 flex-1 content-start ${
                      visibleSectors.length === 1 ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
                    }`}
                  >
                    {sectorTools.map((tool) => {
                      const Icon = tool.icon;
                      const isOpen = Boolean(openTools[tool.id]);
                      return (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => onScrollToTool(tool.target)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 text-left transition-all cursor-pointer"
                          style={{
                            background: isOpen
                              ? isDark
                                ? sector.softBgDark
                                : sector.softBgLight
                              : "var(--iq-muted)",
                            boxShadow: isOpen
                              ? `inset 0 0 0 1.5px ${sector.color}`
                              : "inset 0 0 0 1px var(--iq-border)",
                          }}
                        >
                          <span
                            className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[9px] transition-transform duration-200 group-hover:scale-105"
                            style={{
                              background: isDark ? sector.softBgDark : sector.softBgLight,
                              color: isDark ? sector.textDark : sector.textLight,
                            }}
                          >
                            <Icon className="h-4 w-4" strokeWidth={2.1} />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="truncate text-[13px] font-bold leading-snug">
                                {tool.name}
                              </span>
                              {isOpen ? (
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0"
                                  style={{ color: sector.color }}
                                />
                              ) : (
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0 opacity-40 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  style={{ color: isDark ? sector.textDark : sector.textLight }}
                                />
                              )}
                            </span>
                            <span
                              className="mt-0.5 block line-clamp-1 text-[11.5px] leading-snug"
                              style={{ color: "var(--iq-fg-muted)" }}
                            >
                              {tool.desc}
                            </span>
                          </span>
                        </button>
                      );
                    })}

                    {sectorTools.length === 0 && (
                      <p className="py-6 text-center text-xs" style={{ color: "var(--iq-fg-faint)" }}>
                        No tools in {sector.name} match “{query}”.
                      </p>
                    )}
                  </div>
                </motion.section>
              );
            })}
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
