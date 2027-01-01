import { ArrowRight } from "lucide-react";

interface ArchitectureFlowProps {
  steps: { step: string; detail: string }[];
}

export function ArchitectureFlow({ steps }: ArchitectureFlowProps) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex min-w-max items-stretch gap-2.5 lg:min-w-0 lg:flex-wrap">
        {steps.map((node, idx) => (
          <div key={node.step} className="flex items-center gap-2.5">
            <div className="flex w-52 flex-col justify-between rounded-xl border border-white/10 bg-[#0d121b] p-3.5 lg:w-auto lg:min-w-[180px] lg:flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-400">
                  Step {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-zinc-100">{node.step}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{node.detail}</p>
            </div>
            {idx < steps.length - 1 && (
              <ArrowRight className="h-4 w-4 shrink-0 text-zinc-600" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
