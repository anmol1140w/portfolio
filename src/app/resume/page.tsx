import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink, FileDown } from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Resumes (PDF)",
  description:
    "Download Anmol Srivastava's tailored resumes for GenAI / Applied AI Engineering and ML Research / Computer Vision roles.",
};

export default function ResumePage() {
  return (
    <PortfolioShell>
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to portfolio
        </Link>

        <header className="mt-6 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400">
            Tailored Tracks
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Download CV / Resume
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Two focused one-page PDFs maintained directly from verified repository
            benchmarks and merged open-source contributions.
          </p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {PROFILE.resumes.map((resume) => (
            <div
              key={resume.id}
              className="card-surface flex flex-col rounded-2xl p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-semibold text-white">
                    {resume.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {resume.subtitle}
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2 border-y border-white/[0.06] py-4 text-xs text-zinc-300">
                {resume.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#090b10]">
                <iframe
                  src={`${resume.href}#view=FitH`}
                  title={resume.title}
                  className="h-[460px] w-full bg-white"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={resume.href}
                  download={resume.filename}
                  className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
                >
                  <FileDown className="h-4 w-4" />
                  Download PDF
                </a>
                <a
                  href={resume.href}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Tab
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </PortfolioShell>
  );
}
