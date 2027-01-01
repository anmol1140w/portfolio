import Link from "next/link";
import { Mail, Terminal } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-[#07090d] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
              <Terminal className="h-3.5 w-3.5 text-sky-400" />
              <span>Off the clock</span>
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-400">
              {PROFILE.offTheClock.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Navigate
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              <li>
                <Link href="/#projects" className="hover:text-white">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/#benchmarks" className="hover:text-white">
                  Benchmarks
                </Link>
              </li>
              <li>
                <Link href="/#recognition" className="hover:text-white">
                  Honors &amp; OSS
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-white">
                  Resumes (PDF)
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Connect
            </h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-zinc-300">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-sky-400" /> {PROFILE.email}
              </a>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-zinc-400" /> github/anmol1140w
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-zinc-400" /> LinkedIn
              </a>
              <a
                href={PROFILE.socials.huggingface}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-amber-300"
              >
                <span className="font-mono text-[11px] font-bold text-amber-400">
                  HF
                </span>{" "}
                ANMOL1140W
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/[0.07] pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.handle}) ·{" "}
            {PROFILE.domain}
          </span>
          <span>Built with Next.js &amp; Tailwind CSS · Deployed on Vercel</span>
        </div>
      </div>
    </footer>
  );
}
