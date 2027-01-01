import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { Footer } from "@/components/Footer";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <PortfolioShell>
      <article className="mx-auto max-w-5xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <Link
          href="/#projects"
          className="focus-ring inline-flex items-center gap-1.5 rounded-md font-mono text-xs text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to all systems
        </Link>

        <header className="mt-6 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 uppercase tracking-wide text-sky-300">
              {project.status}
            </span>
            <span className="text-zinc-400">{project.category}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400">{project.year}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-500">{project.githubRepo}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg text-zinc-300">{project.tagline}</p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              <GitHubIcon className="h-4 w-4" />
              View Repository
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-400/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open Live App
              </a>
            )}
            {project.hfSpaceUrl && (
              <a
                href={project.hfSpaceUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-400/20"
              >
                Hugging Face Space
              </a>
            )}
            {project.hfModelUrl && (
              <a
                href={project.hfModelUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25"
              >
                HF Model Weights
              </a>
            )}
            {project.hfDatasetUrl && (
              <a
                href={project.hfDatasetUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25"
              >
                HF Dataset
              </a>
            )}
          </div>
        </header>

        {/* Architecture Pipeline */}
        <section className="mt-10">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
            System Pipeline
          </h2>
          <div className="mt-4">
            <ArchitectureFlow steps={project.pipeline} />
          </div>
        </section>

        {/* Verified Metrics Table */}
        {project.metricsTable && project.metricsTable.length > 0 && (
          <section className="mt-12">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
              Verified Metrics &amp; Benchmarks
            </h2>
            <div className="card-surface mt-4 overflow-hidden rounded-2xl">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="border-b border-white/[0.08] bg-white/[0.02] font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    <tr>
                      <th className="px-5 py-3 font-medium">Metric / Configuration</th>
                      <th className="px-5 py-3 font-medium">Measured Value</th>
                      <th className="px-5 py-3 font-medium">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.05]">
                    {project.metricsTable.map((row) => (
                      <tr key={row.label}>
                        <td className="px-5 py-3 text-zinc-200">{row.label}</td>
                        <td className="tabular-nums px-5 py-3 font-mono font-semibold text-white">
                          {row.value}
                        </td>
                        <td className="px-5 py-3 text-xs text-zinc-400">
                          {row.note ?? "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Engineering Findings */}
        <section className="mt-12">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
            Key Engineering Decisions &amp; Findings
          </h2>
          <ul className="mt-4 space-y-3">
            {project.findings.map((finding) => (
              <li
                key={finding}
                className="card-surface flex items-start gap-3 rounded-xl px-4 py-3.5 text-sm leading-relaxed text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{finding}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Visual Artifacts from GitHub Repos */}
        {project.artifacts && project.artifacts.length > 0 && (
          <section className="mt-12">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-sky-400">
              Logged Training &amp; Evaluation Figures
            </h2>
            <p className="mt-1.5 text-xs text-zinc-400">
              Rendered directly from committed artifacts in{" "}
              <span className="font-mono text-zinc-300">{project.githubRepo}</span>.
            </p>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {project.artifacts.map((art) => (
                <figure
                  key={art.src}
                  className="card-surface overflow-hidden rounded-2xl p-3"
                >
                  <div
                    className={`overflow-hidden rounded-xl ${
                      art.lightFrame ? "bg-white p-2" : "bg-[#090b10]"
                    }`}
                  >
                    <Image
                      src={art.src}
                      alt={art.alt}
                      width={960}
                      height={640}
                      loading="eager"
                      className="h-auto w-full rounded-lg object-contain"
                    />
                  </div>
                  <figcaption className="mt-3 px-1 text-xs leading-relaxed text-zinc-400">
                    {art.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Caveat / Honesty Notice */}
        {project.caveat && (
          <div className="mt-10 flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3 text-xs leading-relaxed text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>{project.caveat}</span>
          </div>
        )}

        {/* Tech Stack */}
        <section className="mt-10 border-t border-white/[0.08] pt-8">
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
            Stack
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Next / Prev */}
        <nav className="mt-12 grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="card-surface flex items-center gap-3 rounded-xl p-4 transition-colors hover:border-sky-400/30"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-zinc-500" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Previous
              </div>
              <div className="text-sm font-semibold text-white">
                {prevProject.title}
              </div>
            </div>
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="card-surface flex items-center justify-end gap-3 rounded-xl p-4 text-right transition-colors hover:border-sky-400/30"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Next
              </div>
              <div className="text-sm font-semibold text-white">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-zinc-500" />
          </Link>
        </nav>
      </article>
      <Footer />
    </PortfolioShell>
  );
}
