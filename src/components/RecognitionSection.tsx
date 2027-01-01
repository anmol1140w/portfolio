import { Award, Code2, ExternalLink, GitMerge, Trophy } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { LiveEcosystemStats } from "@/lib/live-stats";

interface RecognitionSectionProps {
  stats: LiveEcosystemStats;
}

const BADGE_ICON = {
  Hackathon: Trophy,
  "Open Source": GitMerge,
  Algorithms: Code2,
} as const;

export function RecognitionSection({ stats }: RecognitionSectionProps) {
  return (
    <>
      <section
        id="recognition"
        className="border-b border-white/[0.07] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-amber-400">
                <Award className="h-3.5 w-3.5" />
                Verified Honors &amp; Open Source
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Hackathons, merged PRs &amp; algorithms
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">
              Competition achievements · fresher profile (0 prior industry roles)
            </span>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {PROFILE.honors.map((honor) => {
              const Icon =
                BADGE_ICON[honor.badge as keyof typeof BADGE_ICON] ?? Award;
              return (
                <div
                  key={honor.title}
                  className="card-surface flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-zinc-300">
                        <Icon className="h-3 w-3 text-sky-400" />
                        {honor.badge}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {honor.date}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {honor.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-sky-400">
                      {honor.org}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {honor.detail}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    <a
                      href={honor.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 transition-colors hover:text-sky-300"
                    >
                      {honor.linkLabel}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live GitHub Recent Activity Strip */}
          <div className="card-surface mt-8 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <h3 className="text-sm font-semibold text-white">
                  Recent Public Repository Activity
                </h3>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">
                {stats.source === "live"
                  ? "Synced live from GitHub API"
                  : "Verified snapshot"}{" "}
                · /api/stats
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {stats.recentRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/[0.07] bg-[#090c12] p-3.5 transition-colors hover:border-sky-400/35"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-xs font-semibold text-white">
                      {repo.name}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-zinc-500">
                      {repo.pushedAt}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-zinc-400">
                    {repo.description || "Active AI / ML engineering repository"}
                  </p>
                  <div className="mt-2 font-mono text-[10px] text-sky-400">
                    {repo.language || "Code"}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="border-b border-white/[0.07] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400">
              Technical Stack &amp; Focus
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Built around systems, evaluation &amp; ML depth
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {PROFILE.skillGroups.map((group) => (
              <div key={group.category} className="card-surface rounded-2xl p-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  {group.category}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-xs text-zinc-400">
            <span className="font-mono font-semibold text-zinc-200">
              Target roles:
            </span>
            {PROFILE.targetRoles.map((role) => (
              <span
                key={role}
                className="rounded-md bg-sky-400/10 px-2 py-0.5 font-mono text-[11px] text-sky-300"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
