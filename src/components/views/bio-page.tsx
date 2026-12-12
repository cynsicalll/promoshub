"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Lock,
  ExternalLink,
  ArrowUpRight,
  Play,
  Eye,
  Wallet,
  Pencil,
  Users,
  ThumbsUp,
  Film,
  Trophy,
  Bike,
  Snowflake,
  DollarSign,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { BioProfile, BioMilestone } from "@/app/api/bio/route";

export type LoginDestination = "financial" | "edit";

function formatCompact(n: number): string {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

const ICON_MAP: Record<string, { icon: React.ElementType; color: string }> = {
  trophy: { icon: Trophy, color: "#FF9F0A" },
  users: { icon: Users, color: "#30D158" },
  eye: { icon: Eye, color: "#0A84FF" },
  bike: { icon: Bike, color: "#FF375F" },
  ski: { icon: Snowflake, color: "#64D2FF" },
  money: { icon: DollarSign, color: "#BF5AF2" },
};

const FALLBACK: BioProfile = {
  displayName: "Cynsical",
  bio: "i like money & fast things",
  tagline: "Influencer · Entrepreneur · Yapper",
  aboutText: "",
  profileImage: "",
  tiktokHandle: "sigmadudereal",
  tiktokUrl: "https://www.tiktok.com/@sigmadudereal",
  followers: 100000,
  following: 0,
  totalLikes: 10000000,
  videoCount: 50,
  totalViews: 100000000,
  showFollowers: false,
  showFollowing: false,
  showTotalLikes: false,
  showVideoCount: false,
  showTotalViews: false,
  socials: [{ id: "tiktok", title: "TikTok", url: "https://www.tiktok.com/@sigmadudereal", handle: "@sigmadudereal", icon: "tiktok" }],
  projects: [
    { id: "promos", title: "Promos", description: "Sound promo management — payments, splits, TikTok analytics.", url: "/?demo=viewer", tags: ["Next.js", "Prisma"], image: "https://image.thum.io/get/width/600/crop/500/https://sigmadude.vercel.app/?demo=viewer" },
    { id: "clipvault", title: "ClipVault", description: "Watches Twitch 24/7, auto-edits viral clips with facecam and titles.", url: "https://clipvault.live", tags: ["Twitch", "AI"], image: "https://image.thum.io/get/width/600/crop/500/https://clipvault.live" },
    { id: "lernpilot", title: "Lernpilot", description: "AI school assistant — solves homework from photos, takes class notes, answers when you're called on.", url: "https://lernpilot-kappa.vercel.app", tags: ["AI", "Education"], image: "https://image.thum.io/get/width/600/crop/500/https://lernpilot-kappa.vercel.app" },
  ],
  achievements: ["100K+ TikTok followers", "100M+ total views", "10M+ total likes", "17-year-old entrepreneur", "Passionate skier (mainly park)", "Motocross/Surron rider"],
  videos: [],
  milestones: [
    { id: "m1", title: "Started TikTok", date: "2024-06-01", icon: "users" },
    { id: "m2", title: "10K followers", date: "2024-09-15", icon: "users" },
    { id: "m3", title: "First 1M view video", date: "2025-01-20", icon: "eye" },
    { id: "m4", title: "100K followers", date: "2025-06-10", icon: "users" },
    { id: "m5", title: "Launched Promos", date: "2025-10-01", icon: "money" },
    { id: "m6", title: "100M+ total views", date: "2026-03-01", icon: "eye" },
  ],
};

// ─── Scroll reveal hook ──────────────────────────────────────────────────────

function useScrollReveal<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// ─── TikTok embed ────────────────────────────────────────────────────────────

function TikTokProfileEmbed({ handle }: { handle: string }) {
  const [loaded, setLoaded] = React.useState(false);
  React.useEffect(() => {
    const existing = document.getElementById("tiktok-embed-script");
    if (!existing) {
      const script = document.createElement("script");
      script.id = "tiktok-embed-script";
      script.src = "https://www.tiktok.com/embed.js";
      script.async = true;
      document.head.appendChild(script);
    }
    const timer = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(timer);
  }, [handle]);

  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
      <div className="flex items-center justify-between px-4 py-2.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <span className="text-sm font-medium text-white">@{handle}</span>
        <a
          href={`https://www.tiktok.com/@${handle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-white/50 hover:text-white transition-colors"
        >
          Visit <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      <div className="flex justify-center min-h-[100px] p-2">
        <blockquote
          className="tiktok-embed"
          cite={`https://www.tiktok.com/@${handle}`}
          data-unique-id={handle}
          data-embed-type="creator"
          style={{ maxWidth: "780px", minWidth: "288px" }}
        >
          <section><a href={`https://www.tiktok.com/@${handle}`} target="_blank" rel="noopener noreferrer">@{handle}</a></section>
        </blockquote>
        {!loaded && (
          <div className="flex items-center text-xs text-white/30">
            <div className="h-3 w-3 animate-spin rounded-full border border-white/10 border-t-white/40 mr-2" />
            Loading…
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Milestone Timeline ──────────────────────────────────────────────────────

function MilestoneTimeline({ milestones }: { milestones: BioMilestone[] }) {
  const sorted = [...milestones].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const latestIndex = sorted.length - 1;

  return (
    <div className="relative pl-5">
      <div className="absolute left-[5px] top-1 bottom-1 w-px bg-white/8" />
      <div className="flex flex-col gap-3">
        {sorted.map((m, i) => (
          <MilestoneCard key={m.id} milestone={m} isLatest={i === latestIndex} delay={i * 80} />
        ))}
      </div>
    </div>
  );
}

function MilestoneCard({ milestone, isLatest, delay }: { milestone: BioMilestone; isLatest: boolean; delay: number }) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const iconEntry = milestone.icon ? ICON_MAP[milestone.icon] : null;
  const Icon = iconEntry?.icon;
  const iconColor = iconEntry?.color ?? "rgba(255,255,255,0.3)";

  return (
    <div
      ref={ref}
      className="relative flex items-start gap-3"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-12px)",
        transition: `opacity 0.25s ease-out ${delay}ms, transform 0.25s ease-out ${delay}ms`,
      }}
    >
      <div
        className="absolute -left-5 top-1.5 w-2.5 h-2.5 rounded-full shrink-0"
        style={{
          background: iconColor,
          boxShadow: isLatest ? `0 0 0 2px ${iconColor}30` : "none",
        }}
      />
      <div className="flex-1 min-w-0 flex items-baseline justify-between gap-2 py-0.5">
        <div className="flex items-center gap-1.5 min-w-0">
          {Icon && <Icon className="h-3 w-3 shrink-0" style={{ color: iconColor }} />}
          <span className="text-sm text-white/90 truncate">{milestone.title}</span>
        </div>
        <span className="text-xs text-white/30 tabular-nums shrink-0">{formatDate(milestone.date)}</span>
      </div>
    </div>
  );
}

// ─── Bio Page ────────────────────────────────────────────────────────────────

export function BioPage({ onLogin }: { onLogin: (destination: LoginDestination) => void }) {
  const { data } = useQuery<BioProfile>({
    queryKey: ["bio-profile"],
    queryFn: async () => {
      const res = await fetch("/api/bio");
      if (!res.ok) throw new Error("failed");
      return res.json();
    },
    staleTime: 60_000,
  });

  const profile = data ?? FALLBACK;

  return (
    <div className="min-h-screen relative" style={{ background: "#0a0a0a", color: "#fafafa" }}>
      {/* Subtle top glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 50% 30% at 50% 0%, rgba(255,255,255,0.025) 0%, transparent 70%)" }}
      />

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fade-in 0.3s ease-out both; }
        .fade-in:nth-child(1) { animation-delay: 0ms; }
        .fade-in:nth-child(2) { animation-delay: 60ms; }
        .fade-in:nth-child(3) { animation-delay: 120ms; }
        .fade-in:nth-child(4) { animation-delay: 180ms; }
        .fade-in:nth-child(5) { animation-delay: 240ms; }
        .fade-in:nth-child(6) { animation-delay: 300ms; }
        @media (prefers-reduced-motion: reduce) {
          .fade-in { animation: none !important; }
        }
      `}</style>

      <div className="relative z-10 mx-auto max-w-md px-6 py-16 flex flex-col gap-10">
        {/* ─── Hero — just name + avatar ─── */}
        <header className="fade-in flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-full overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
            {profile.profileImage ? (
               
              <img src={profile.profileImage} alt={profile.displayName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-base font-medium text-white/30" style={{ fontFamily: "var(--font-display)", background: "#141414" }}>
                {profile.displayName.slice(0, 2).toUpperCase()}
              </div>
            )}
          </div>
          <h1 className="text-xl font-medium tracking-tight text-white" style={{ fontFamily: "var(--font-display)" }}>
            {profile.displayName}
          </h1>
        </header>

        {/* ─── Social ─── */}
        {profile.socials.length > 0 && (
          <div className="fade-in flex justify-center">
            {profile.socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors duration-200"
              >
                {s.handle || s.title}
                <ExternalLink className="h-3 w-3 opacity-40" />
              </a>
            ))}
          </div>
        )}

        {/* ─── TikTok ─── */}
        {profile.tiktokHandle && (
          <section className="fade-in">
            <TikTokProfileEmbed handle={profile.tiktokHandle} />
          </section>
        )}

        {/* ─── Milestones ─── */}
        {profile.milestones && profile.milestones.length > 0 && (
          <section className="fade-in">
            <h2 className="text-xs font-medium text-white/30 mb-3">Milestones</h2>
            <MilestoneTimeline milestones={profile.milestones} />
          </section>
        )}

        {/* ─── Projects ─── */}
        {profile.projects.length > 0 && (
          <section className="fade-in">
            <h2 className="text-xs font-medium text-white/30 mb-3">Projects</h2>
            <div className="flex flex-col gap-2.5">
              {profile.projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </section>
        )}

        {/* ─── Highlights ─── */}
        {profile.achievements.length > 0 && (
          <section className="fade-in">
            <h2 className="text-xs font-medium text-white/30 mb-3">Highlights</h2>
            <div className="flex flex-wrap gap-1.5">
              {profile.achievements.map((a, i) => (
                <span
                  key={i}
                  className="text-xs px-2.5 py-1 rounded-full text-white/60"
                  style={{ border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)" }}
                >
                  {a}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* ─── Footer ─── */}
        <footer className="fade-in pt-8 text-center">
          <p className="text-xs text-white/20">{profile.displayName}</p>
        </footer>
      </div>

      {/* ─── Login ─── */}
      <Popover>
        <PopoverTrigger asChild>
          <button
            className="fixed bottom-4 left-4 z-50 flex h-7 w-7 items-center justify-center rounded-md text-white/30 hover:text-white/60 transition-colors duration-200"
            title="Sign in"
            aria-label="Sign in"
          >
            <Lock className="h-3 w-3" />
          </button>
        </PopoverTrigger>
        <PopoverContent side="top" align="start" sideOffset={8} className="w-44 p-1 rounded-lg" style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.1)" }}>
          <div className="px-2 py-1.5 text-[10px] font-medium uppercase tracking-wider text-white/30">Sign in to</div>
          <button
            onClick={() => onLogin("financial")}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-white/70 hover:bg-white/5 transition-colors"
          >
            <Wallet className="h-3.5 w-3.5 text-white/40" />
            Financial
          </button>
          <button
            onClick={() => onLogin("edit")}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-white/70 hover:bg-white/5 transition-colors"
          >
            <Pencil className="h-3.5 w-3.5 text-white/40" />
            Edit page
          </button>
        </PopoverContent>
      </Popover>
    </div>
  );
}

// ─── Project Card — clean, with screenshot fade ──────────────────────────────

function ProjectCard({ project }: { project: import("@/app/api/bio/route").BioProject }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block rounded-xl overflow-hidden transition-all duration-200 hover:bg-white/[0.03]"
      style={{ border: "1px solid rgba(255,255,255,0.08)" }}
    >
      <div className="flex">
        {/* Left — text */}
        <div className="flex-1 p-3.5 min-w-0 z-10 relative">
          <div className="flex items-center gap-1.5 mb-1">
            <h3 className="text-sm font-medium text-white/90" style={{ fontFamily: "var(--font-display)" }}>
              {project.title}
            </h3>
            <ArrowUpRight className="h-3 w-3 text-white/20 group-hover:text-white/50 transition-colors" />
          </div>
          <p className="text-xs text-white/40 leading-relaxed line-clamp-2">{project.description}</p>
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {project.tags.map((tag) => (
                <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded text-white/30" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        {/* Right — screenshot with clean fade */}
        {project.image && (
          <div className="relative w-28 sm:w-36 shrink-0 overflow-hidden">
            {/* Clean gradient fade from card bg to image */}
            <div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                background: "linear-gradient(to right, #0a0a0a 0%, rgba(10,10,10,0.6) 15%, transparent 40%)",
              }}
            />
            { }
            <img
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover object-top"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).parentElement!.style.display = "none";
              }}
            />
          </div>
        )}
      </div>
    </a>
  );
}
