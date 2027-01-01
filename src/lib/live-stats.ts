export interface LiveEcosystemStats {
  githubPublicRepos: number;
  githubFollowers: number;
  githubStars: number;
  hfModels: number;
  hfDatasets: number;
  hfSpaces: number;
  recentRepos: {
    name: string;
    url: string;
    language: string | null;
    description: string | null;
    pushedAt: string;
  }[];
  source: "live" | "fallback";
  syncedAt: string;
}

export const FALLBACK_STATS: LiveEcosystemStats = {
  githubPublicRepos: 28,
  githubFollowers: 10,
  githubStars: 8,
  hfModels: 4,
  hfDatasets: 3,
  hfSpaces: 4,
  recentRepos: [
    {
      name: "heteroinfer",
      url: "https://github.com/anmol1140w/heteroinfer",
      language: "Python",
      description:
        "Cross-hardware ML inference, NNCF INT8 quantization, O(log L) Vision Mamba parallel scan, and LLM serving profiler.",
      pushedAt: "2026-12-14",
    },
    {
      name: "vim-remote-sensing",
      url: "https://github.com/anmol1140w/vim-remote-sensing",
      language: "Python",
      description:
        "Masked Autoencoder with Vision Mamba (Vim / SatMamba) for self-supervised representation learning on EuroSAT.",
      pushedAt: "2026-12-14",
    },
    {
      name: "slot-remote-sensing",
      url: "https://github.com/anmol1140w/slot-remote-sensing",
      language: "Python",
      description:
        "Object-centric representation learning with Slot Attention for scene decomposition and land-cover classification.",
      pushedAt: "2026-12-08",
    },
    {
      name: "constitution-rag",
      url: "https://github.com/anmol1140w/constitution-rag",
      language: "Python",
      description:
        "Evidence-grounded, claim-verified RAG system & web app for the Constitution of India.",
      pushedAt: "2026-12-06",
    },
  ],
  source: "fallback",
  syncedAt: "2026-12-21T00:49:00Z",
};

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 4000): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        "User-Agent": "anmolsrivastava-cv-portfolio",
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getLiveEcosystemStats(): Promise<LiveEcosystemStats> {
  const [ghUser, ghRepos, hfModels, hfDatasets, hfSpaces] = await Promise.all([
    fetchJsonWithTimeout<{ public_repos?: number; followers?: number }>(
      "https://api.github.com/users/anmol1140w"
    ),
    fetchJsonWithTimeout<
      Array<{
        name: string;
        html_url: string;
        fork: boolean;
        language: string | null;
        description: string | null;
        pushed_at: string;
        stargazers_count: number;
      }>
    >("https://api.github.com/users/anmol1140w/repos?per_page=100&sort=pushed"),
    fetchJsonWithTimeout<Array<{ id: string }>>(
      "https://huggingface.co/api/models?author=ANMOL1140W&limit=50"
    ),
    fetchJsonWithTimeout<Array<{ id: string }>>(
      "https://huggingface.co/api/datasets?author=ANMOL1140W&limit=50"
    ),
    fetchJsonWithTimeout<Array<{ id: string }>>(
      "https://huggingface.co/api/spaces?author=ANMOL1140W&limit=50"
    ),
  ]);

  if (!ghUser && !ghRepos && !hfModels) {
    return FALLBACK_STATS;
  }

  const ownRepos = Array.isArray(ghRepos) ? ghRepos.filter((r) => !r.fork) : [];
  const stars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const recentRepos =
    ownRepos.length > 0
      ? ownRepos
          .filter((r) => r.name !== "anmol1140w" && r.name !== "portfolio")
          .slice(0, 4)
          .map((r) => ({
            name: r.name,
            url: r.html_url,
            language: r.language,
            description: r.description,
            pushedAt: r.pushed_at?.slice(0, 10) ?? "",
          }))
      : FALLBACK_STATS.recentRepos;

  return {
    githubPublicRepos: ghUser?.public_repos ?? FALLBACK_STATS.githubPublicRepos,
    githubFollowers: ghUser?.followers ?? FALLBACK_STATS.githubFollowers,
    githubStars: ownRepos.length > 0 ? stars : FALLBACK_STATS.githubStars,
    hfModels: Array.isArray(hfModels) ? hfModels.length : FALLBACK_STATS.hfModels,
    hfDatasets: Array.isArray(hfDatasets) ? hfDatasets.length : FALLBACK_STATS.hfDatasets,
    hfSpaces: Array.isArray(hfSpaces) ? hfSpaces.length : FALLBACK_STATS.hfSpaces,
    recentRepos,
    source: "live",
    syncedAt: new Date().toISOString(),
  };
}
