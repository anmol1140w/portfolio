"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Mail,
  Search,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  meta: string;
  action: () => void;
  external?: boolean;
  icon: "project" | "resume" | "link" | "email";
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const items = useMemo<PaletteItem[]>(() => {
    const projectItems: PaletteItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Projects & Case Studies",
      label: p.title,
      meta: `${p.category} · ${p.primaryMetric.value}`,
      icon: "project",
      action: () => {
        router.push(`/projects/${p.slug}`);
        onClose();
      },
    }));

    const quickItems: PaletteItem[] = [
      {
        id: "email",
        group: "Quick Actions",
        label: "Copy Email Address",
        meta: PROFILE.email,
        icon: "email",
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
      {
        id: "resume-genai",
        group: "Quick Actions",
        label: "Download GenAI / Applied AI Resume (PDF)",
        meta: "PDF",
        icon: "resume",
        action: () => {
          window.open(PROFILE.resumes[0].href, "_blank");
          onClose();
        },
      },
      {
        id: "resume-research",
        group: "Quick Actions",
        label: "Download ML Research / CV Resume (PDF)",
        meta: "PDF",
        icon: "resume",
        action: () => {
          window.open(PROFILE.resumes[1].href, "_blank");
          onClose();
        },
      },
      {
        id: "gh",
        group: "Profiles",
        label: "GitHub",
        meta: "@anmol1140w",
        icon: "link",
        external: true,
        action: () => {
          window.open(PROFILE.socials.github, "_blank");
          onClose();
        },
      },
      {
        id: "hf",
        group: "Profiles",
        label: "Hugging Face",
        meta: "ANMOL1140W",
        icon: "link",
        external: true,
        action: () => {
          window.open(PROFILE.socials.huggingface, "_blank");
          onClose();
        },
      },
      {
        id: "li",
        group: "Profiles",
        label: "LinkedIn",
        meta: "in/anmol-srivastava-1140w",
        icon: "link",
        external: true,
        action: () => {
          window.open(PROFILE.socials.linkedin, "_blank");
          onClose();
        },
      },
      {
        id: "lc",
        group: "Profiles",
        label: "LeetCode",
        meta: "Knight · 1850+",
        icon: "link",
        external: true,
        action: () => {
          window.open(PROFILE.socials.leetcode, "_blank");
          onClose();
        },
      },
    ];

    return [...quickItems, ...projectItems];
  }, [onClose, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.meta.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#0f131b] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, resume, or profile..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded p-1 text-zinc-400 hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-zinc-500">
              No matching projects or commands.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  {item.icon === "project" && (
                    <FolderGit2 className="h-4 w-4 shrink-0 text-sky-400" />
                  )}
                  {item.icon === "resume" && (
                    <FileDown className="h-4 w-4 shrink-0 text-emerald-400" />
                  )}
                  {item.icon === "email" &&
                    (copied ? (
                      <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                    ))}
                  {item.icon === "link" && (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" />
                  )}
                  <span className="truncate text-sm text-zinc-100">
                    {item.id === "email" && copied ? "Copied email!" : item.label}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                  {item.icon === "email" ? (
                    <span className="inline-flex items-center gap-1">
                      <Copy className="h-3 w-3" /> {item.meta}
                    </span>
                  ) : (
                    item.meta
                  )}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
