import { useState, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  ScanSearch,
  Mail,
  Activity,
  Zap,
  Eye,
  Lock,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

/* Inline brand SVG icons — lucide-react doesn't ship brand logos */

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 0 1 1-1h3v-4h-3a5 5 0 0 0-5 5v2.01h-2l-.396 3.98h2.396v8.01Z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.808 10.469 20.88 2h-1.676l-6.142 7.353L8.158 2H2.5l7.418 11.12L2.5 22h1.676l6.486-7.765L15.842 22H21.5l-7.693-11.531Zm-2.296 2.748-.752-1.107L4.78 3.3h2.575l4.826 7.11.751 1.107 6.273 9.242h-2.574l-5.12-7.541Z" />
    </svg>
  );
}

function BrowserIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <line x1="21.17" y1="8" x2="12" y2="8" />
      <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
      <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Types
   ────────────────────────────────────────────── */

interface CompanionCardProps {
  icon: React.ReactNode;
  platform: string;
  tagline: string;
  description: string;
  features: string[];
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  statusLabel: string;
  isLarge?: boolean;
}

interface StatProps {
  value: string;
  label: string;
}

/* ──────────────────────────────────────────────
   Sub-components
   ────────────────────────────────────────────── */

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame: number;
    const duration = 2000;
    const start = performance.now();

    function step(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

function StatCard({ value, label }: StatProps) {
  return (
    <div className="flex flex-col items-center text-center px-6 py-4">
      <span className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
        {value}
      </span>
      <span className="text-sm text-aura-text-tertiary font-medium mt-1">
        {label}
      </span>
    </div>
  );
}

function CompanionCard({
  icon,
  platform,
  tagline,
  description,
  features,
  accentColor,
  accentBg,
  accentBorder,
  statusLabel,
  isLarge = false,
}: CompanionCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative group bg-[#0a0a0a] border border-neutral-800/80
        rounded-aura-sm overflow-hidden
        transition-all duration-300 ease-out
        hover:border-neutral-700 hover:shadow-2xl hover:shadow-black/40
        ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}
      `}
    >
      {/* Subtle gradient glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${isHovered ? '50% 30%' : '50% 50%'}, ${accentBg}, transparent 70%)`,
        }}
      />

      <div className={`relative z-10 p-6 ${isLarge ? 'md:p-10' : 'md:p-7'} flex flex-col h-full`}>
        {/* Top row: icon + status */}
        <div className="flex items-start justify-between mb-5">
          <div
            className="w-12 h-12 rounded-aura-xs flex items-center justify-center border transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: accentBg, borderColor: accentBorder, color: accentColor }}
          >
            {icon}
          </div>

          {/* Status indicator pill */}
          <div className="flex items-center gap-2 bg-neutral-900/80 border border-neutral-800 rounded-full px-3 py-1.5">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: accentColor }}
            />
            <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-400">
              {statusLabel}
            </span>
          </div>
        </div>

        {/* Platform name & tagline */}
        <h3 className={`font-extrabold text-white tracking-tight mb-1 ${isLarge ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
          {platform}
        </h3>
        <p className={`font-medium mb-4 ${isLarge ? 'text-base' : 'text-sm'}`} style={{ color: accentColor }}>
          {tagline}
        </p>

        {/* Description */}
        <p className={`text-neutral-400 leading-relaxed mb-6 ${isLarge ? 'text-base' : 'text-sm'}`}>
          {description}
        </p>

        {/* Feature list */}
        <ul className="space-y-2.5 mt-auto">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2.5 text-sm text-neutral-300">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: accentColor }} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Bottom action link */}
        <div className="mt-6 pt-5 border-t border-neutral-800/60">
          <button
            type="button"
            className="inline-flex items-center gap-2 text-sm font-bold transition-all duration-fast group/btn
              hover:gap-3 focus-visible:outline-none"
            style={{ color: accentColor }}
            onClick={() => {}}
          >
            Configure {platform} Shield
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Main Landing Page Component
   ────────────────────────────────────────────── */

export default function LandingPage() {
  const [heroVisible, setHeroVisible] = useState(false);
  const [gridVisible, setGridVisible] = useState(false);

  // Staggered entrance animation
  useEffect(() => {
    const t1 = setTimeout(() => setHeroVisible(true), 100);
    const t2 = setTimeout(() => setGridVisible(true), 500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleAddToBrowser = useCallback(() => {
    alert('Opening the Chrome Web Store to install the Aura Verify browser extension…');
  }, []);

  const handleScanImage = useCallback(() => {
    const verifier = document.getElementById('verifier');
    if (verifier) verifier.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      {/* ──────────────────────────────────────
          HERO SECTION
          ────────────────────────────────────── */}
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className={`
          relative overflow-hidden py-20 md:py-32 px-6
          transition-all duration-700 ease-out
          ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        `}
      >
        {/* Background radial glow */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-emerald-500/[0.04] blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-amber-500/[0.03] blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2.5 bg-[#0d0d0d] border border-neutral-800 rounded-full px-5 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-aura-authentic" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-400">
              Trusted by 2M+ users worldwide
            </span>
          </div>

          {/* Headline */}
          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] mb-6"
          >
            Stop Fake News Posts
            <br />
            <span className="relative">
              & Deepfakes
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-aura-authentic/40"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8 C60 2, 120 2, 150 6 S240 12, 298 4"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            <span className="text-aura-authentic">instantly.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl leading-relaxed mb-10">
            Our AI companion scans every image, video, and post you see online&mdash;right inside your
            browser. Get real-time verdicts before misinformation spreads.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            {/* Primary CTA – Add to Browser */}
            <button
              type="button"
              onClick={handleAddToBrowser}
              className="
                w-full sm:w-auto inline-flex items-center justify-center gap-3
                bg-white text-[#0a0a0a] font-extrabold text-base md:text-lg
                px-8 py-4 rounded-aura-md
                shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_4px_24px_rgba(16,185,129,0.15)]
                hover:bg-neutral-100 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_8px_40px_rgba(16,185,129,0.25)]
                active:scale-[0.97] active:bg-neutral-200
                focus-visible:outline-none
                transition-all duration-200
                group
              "
            >
              <BrowserIcon className="w-5 h-5 text-neutral-600 group-hover:text-neutral-800 transition-colors" />
              Add to Browser
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            {/* Secondary CTA – Scan an Image */}
            <button
              type="button"
              onClick={handleScanImage}
              className="
                w-full sm:w-auto inline-flex items-center justify-center gap-3
                bg-transparent text-white font-bold text-base md:text-lg
                px-8 py-4 rounded-aura-md
                border border-neutral-700
                hover:bg-white/[0.04] hover:border-neutral-600
                active:scale-[0.97] active:bg-white/[0.06]
                focus-visible:outline-none
                transition-all duration-200
              "
            >
              <ScanSearch className="w-5 h-5 text-aura-authentic" />
              Scan an Image
            </button>
          </div>

          {/* Social proof stats */}
          <div className="mt-14 flex flex-wrap justify-center divide-x divide-neutral-800">
            <StatCard value="2.4M+" label="Scans completed" />
            <StatCard value="99.7%" label="Detection accuracy" />
            <StatCard value="< 2s" label="Average scan time" />
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────
          COMPANION SHOWCASE BENTO GRID
          ────────────────────────────────────── */}
      <section
        id="companions"
        aria-labelledby="companions-heading"
        className={`
          px-6 pb-20 md:pb-28
          transition-all duration-700 ease-out delay-200
          ${gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
        `}
      >
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="mb-12 md:mb-16 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#0d0d0d] border border-neutral-800 rounded-full px-4 py-1.5 mb-5">
              <Activity className="w-3.5 h-3.5 text-aura-authentic" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-neutral-500">
                Platform Companions
              </span>
            </div>
            <h2
              id="companions-heading"
              className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4"
            >
              Protection embedded where
              <br className="hidden md:block" />
              you already browse.
            </h2>
            <p className="text-neutral-400 text-base md:text-lg leading-relaxed">
              Our companion extensions monitor your feeds in real-time&mdash;flagging deepfake images,
              AI-generated text, and manipulated media before you engage with it.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {/* CARD 1 — Facebook (large, spans 2 cols + 2 rows) */}
            <CompanionCard
              isLarge
              icon={<FacebookIcon className="w-6 h-6" />}
              platform="Facebook Shield"
              tagline="Feed & Messenger Protection"
              description="Automatically scans every image and video in your News Feed, Groups, and Messenger conversations. AI-generated profile photos and deepfake videos are flagged with a clear warning overlay before you can interact."
              features={[
                'News Feed image & video scanning',
                'Messenger attachment verification',
                'Fake profile photo detection',
                'Group post authenticity labels',
              ]}
              accentColor="#10B981"
              accentBg="rgba(16, 185, 129, 0.08)"
              accentBorder="rgba(16, 185, 129, 0.2)"
              statusLabel="Active"
            />

            {/* CARD 2 — Twitter / X */}
            <CompanionCard
              icon={<TwitterIcon className="w-5 h-5" />}
              platform="X / Twitter Guard"
              tagline="Timeline & Trending Sentinel"
              description="Monitors your timeline, trending topics, and quote tweets for manipulated media and AI-generated misinformation in real-time."
              features={[
                'Timeline media verification',
                'Trending topic analysis',
                'Bot network detection',
              ]}
              accentColor="#F59E0B"
              accentBg="rgba(245, 158, 11, 0.08)"
              accentBorder="rgba(245, 158, 11, 0.2)"
              statusLabel="Monitoring"
            />

            {/* CARD 3 — Email */}
            <CompanionCard
              icon={<Mail className="w-5 h-5" />}
              platform="Email Sentinel"
              tagline="Inbox & Attachment Scanner"
              description="Scans email attachments, embedded images, and linked content for AI-generated phishing attempts and deepfake media."
              features={[
                'Attachment deepfake scanning',
                'Phishing link analysis',
                'Sender authenticity scoring',
              ]}
              accentColor="#8B5CF6"
              accentBg="rgba(139, 92, 246, 0.08)"
              accentBorder="rgba(139, 92, 246, 0.2)"
              statusLabel="Active"
            />

            {/* CARD 4 — Feature highlight: Speed */}
            <div className="bg-[#0a0a0a] border border-neutral-800/80 rounded-aura-sm p-6 md:p-7 flex flex-col justify-between hover:border-neutral-700 transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 rounded-aura-xs bg-cyan-500/[0.08] border border-cyan-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
                  Real-Time Engine
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Our on-device ML pipeline processes media in under 2 seconds without sending your data to external servers.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-neutral-800/60 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-white">
                  <AnimatedCounter target={1800} />ms
                </span>
                <span className="text-xs text-neutral-500 font-bold uppercase tracking-wider">avg. scan time</span>
              </div>
            </div>

            {/* CARD 5 — Feature highlight: Privacy */}
            <div className="bg-[#0a0a0a] border border-neutral-800/80 rounded-aura-sm p-6 md:p-7 flex flex-col justify-between hover:border-neutral-700 transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 rounded-aura-xs bg-rose-500/[0.08] border border-rose-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Lock className="w-5 h-5 text-rose-400" />
                </div>
                <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
                  Zero-Knowledge Privacy
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  All analysis runs locally on your device. We never see, store, or transmit the content you scan.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-neutral-800/60 flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-rose-400" />
                <span className="text-xs text-neutral-500 font-bold uppercase tracking-wider">End-to-end encrypted</span>
              </div>
            </div>

            {/* CARD 6 — Feature highlight: Detection breadth */}
            <div className="bg-[#0a0a0a] border border-neutral-800/80 rounded-aura-sm p-6 md:p-7 flex flex-col justify-between hover:border-neutral-700 transition-all duration-300 group md:col-span-1">
              <div>
                <div className="w-12 h-12 rounded-aura-xs bg-aura-authentic/[0.08] border border-aura-authentic/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Eye className="w-5 h-5 text-aura-authentic" />
                </div>
                <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
                  Multi-Modal Detection
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Unified analysis across images, audio, video, and generated text. Detects outputs from DALL-E, Midjourney, Sora, and 40+ other generators.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-neutral-800/60 flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-white">40+</span>
                <span className="text-xs text-neutral-500 font-bold uppercase tracking-wider">AI models covered</span>
              </div>
            </div>
          </div>

          {/* Bottom CTA banner */}
          <div className="mt-12 md:mt-16 bg-gradient-to-r from-[#0a0a0a] to-[#0d1210] border border-neutral-800 rounded-aura-sm p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-aura-authentic/10 border border-aura-authentic/20 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-7 h-7 text-aura-authentic" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
                  Start protecting your feed today
                </h3>
                <p className="text-neutral-400 text-sm md:text-base mt-1">
                  Free for personal use. No credit card required.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleAddToBrowser}
              className="
                flex-shrink-0 inline-flex items-center gap-3
                bg-aura-authentic text-black font-extrabold
                px-8 py-4 rounded-aura-xs
                hover:bg-emerald-400 active:scale-[0.97]
                focus-visible:outline-none
                transition-all duration-200
                shadow-[0_0_24px_rgba(16,185,129,0.2)]
                hover:shadow-[0_0_40px_rgba(16,185,129,0.35)]
              "
            >
              <BrowserIcon className="w-5 h-5" />
              Install Free Extension
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
