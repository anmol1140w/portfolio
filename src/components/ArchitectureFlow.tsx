import { ArrowRight } from "lucide-react";

interface ArchitectureFlowProps {
  steps: { step: string; detail: string }[];
}

export function ArchitectureFlow({ steps }: ArchitectureFlowProps) {
  const gridCols =
    steps.length >= 5
      ? "lg:grid-cols-5"
      : steps.length === 4
        ? "lg:grid-cols-4"
        : "lg:grid-cols-3";

  return (
    <div className={`grid gap-3 sm:grid-cols-2 ${gridCols}`}>
      {steps.map((node, idx) => (
        <div
          key={node.step}
          className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#0d121b] p-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-400">
                Step {String(idx + 1).padStart(2, "0")}
              </span>
              {idx < steps.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 text-zinc-600 lg:block" />
              )}
            </div>
            <p className="mt-2 text-sm font-semibold leading-snug text-zinc-100">
              {node.step}
            </p>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{node.detail}</p>
        </div>
      ))}
    </div>
  );
}
