"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectEntry,
} from "@/data/projects";

const STATUS_STYLE: Record<ProjectEntry["status"], string> = {
  Live: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  Awarded: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  Published: "border-sky-400/25 bg-sky-400/10 text-sky-300",
  Research: "border-indigo-400/25 bg-indigo-400/10 text-indigo-300",
  "Open Source": "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
};

function ProjectCard({ project, featured }: { project: ProjectEntry; featured?: boolean }) {
  return (
    <article
      className={`card-surface group flex flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 sm:p-6 ${
        featured ? "min-h-[280px]" : "min-h-[220px]"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wide ${
                STATUS_STYLE[project.status]
              }`}
            >
              {project.status}
            </span>
            <span className="font-mono text-[11px] text-zinc-500">
              {project.category}
            </span>
          </div>
          <span className="font-mono text-[11px] text-zinc-500">{project.year}</span>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="focus-ring mt-4 block rounded-md"
        >
          <h3 className="font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-sky-300">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-zinc-400">{project.tagline}</p>
        </Link>

        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-3 border-y border-white/[0.06] py-3">
          <div>
            <div className="tabular-nums font-mono text-sm font-semibold text-white">
              {project.primaryMetric.value}
            </div>
            <div className="font-mono text-[10px] text-zinc-500">
              {project.primaryMetric.label}
            </div>
          </div>
          {project.secondaryMetric && (
            <div className="border-l border-white/[0.08] pl-3">
              <div className="tabular-nums font-mono text-sm font-semibold text-sky-300">
                {project.secondaryMetric.value}
              </div>
              <div className="font-mono text-[10px] text-zinc-500">
                {project.secondaryMetric.label}
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, featured ? 6 : 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
        <Link
          href={`/projects/${project.slug}`}
          className="focus-ring inline-flex items-center gap-1 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300"
        >
          Case study
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>

        <div className="flex items-center gap-3 text-xs text-zinc-400">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5" /> Code
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-emerald-300 transition-colors hover:text-emerald-200"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Live
            </a>
          )}
          {project.hfSpaceUrl && (
            <a
              href={project.hfSpaceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-amber-300 transition-colors hover:text-amber-200"
            >
              HF Space
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectGrid() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const featured = useMemo(() => PROJECTS.filter((p) => p.featured), []);
  const filtered = useMemo(() => {
    if (selectedCategory === "All") {
      return PROJECTS.filter((p) => !p.featured);
    }
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="border-b border-white/[0.07] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-sky-400">
              <Sparkles className="h-3.5 w-3.5" />
              Selected Engineering Work
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Flagship AI, RAG &amp; ML systems
            </h2>
          </div>
          <p className="max-w-md text-xs text-zinc-400">
            Every card links to a verified GitHub repository, live demo or Hugging Face
            asset, and a full architecture case study.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} featured />
          ))}
        </div>

        <div className="mt-16 border-t border-white/[0.07] pt-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Explore by domain
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                {selectedCategory === "All"
                  ? "Additional production builds, hackathons, and research baselines."
                  : `Showing all ${filtered.length} repositories in ${selectedCategory}.`}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PROJECT_CATEGORIES.map((category) => {
                const active = category === selectedCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`focus-ring rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      active
                        ? "border-sky-400/50 bg-sky-400/15 text-sky-200"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-6 grid gap-4 md:grid-cols-2 ${
              selectedCategory === "All" ? "" : "lg:grid-cols-3"
            }`}
          >
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
