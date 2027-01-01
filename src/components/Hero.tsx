"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";
import type { LiveEcosystemStats } from "@/lib/live-stats";

interface HeroProps {
  stats: LiveEcosystemStats;
}

export function Hero({ stats }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const quickStats = [
    {
      value: String(stats.githubPublicRepos),
      label: "GitHub Repos",
      sub: stats.source === "live" ? "Live synced" : "Verified snapshot",
    },
    {
      value: `${stats.hfModels + stats.hfDatasets + stats.hfSpaces}`,
      label: "HF Hub Assets",
      sub: `${stats.hfModels}M · ${stats.hfDatasets}D · ${stats.hfSpaces}S`,
    },
    {
      value: "4,975",
      label: "Arc GPU img/s",
      sub: "HeteroInfer INT8",
    },
    {
      value: "1850+",
      label: "LeetCode Knight",
      sub: "500+ solved · C++",
    },
  ];

  return (
    <section className="relative overflow-hidden border-b border-white/[0.07]">
      <div className="grid-backdrop pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
        <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>{PROFILE.availability}</span>
        </div>

        <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.06]">
          {PROFILE.name}{" "}
          <span className="block text-zinc-400 sm:mt-1">{PROFILE.headline}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {PROFILE.subheadline}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-zinc-400">
          <span>{PROFILE.education.institution}</span>
          <span className="text-zinc-600">·</span>
          <span>CGPA {PROFILE.education.cgpa}</span>
          <span className="text-zinc-600">·</span>
          <span>1st Runner-Up @ CODEYUDH (AdaptEd_Shifu)</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
          >
            Explore Systems
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <Link
            href="/resume"
            className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
          >
            <FileText className="h-4 w-4 text-sky-400" />
            Compare CVs (PDF)
          </Link>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Copied {PROFILE.email}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
                {PROFILE.email}
              </>
            )}
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5" /> GitHub
          </a>
          <a
            href={PROFILE.socials.huggingface}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-300"
          >
            <span className="font-mono text-[11px] font-bold text-amber-400">HF</span>{" "}
            Hugging Face
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-300"
          >
            <LinkedInIcon className="h-3.5 w-3.5" /> LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" /> Email
          </a>
          <a
            href={PROFILE.socials.leetcode}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-amber-300"
          >
            LC Knight
          </a>
          <a
            href={PROFILE.socials.x}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            X / @anmol1140w
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {quickStats.map((item) => (
            <div
              key={item.label}
              className="card-surface rounded-xl px-4 py-4 transition-colors"
            >
              <div className="tabular-nums font-display text-2xl font-semibold text-white sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-300">{item.label}</div>
              <div className="mt-0.5 font-mono text-[11px] text-zinc-500">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
