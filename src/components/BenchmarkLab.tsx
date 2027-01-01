"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Cpu, Layers } from "lucide-react";
import {
  EUROSAT_PARADIGM_BENCH,
  SLOT_AE_BENCH,
  VIM_MAE_BENCH,
} from "@/data/benchmarks";

type DatasetMode = "slot" | "vim";
type MetricMode = "throughput" | "p95Ms";

const BAR_COLORS: Record<string, string> = {
  FP32: "#64748b",
  FP16: "#38bdf8",
  INT8: "#34d399",
};

export function BenchmarkLab() {
  const [dataset, setDataset] = useState<DatasetMode>("slot");
  const [metric, setMetric] = useState<MetricMode>("throughput");

  const activeRows = dataset === "slot" ? SLOT_AE_BENCH : VIM_MAE_BENCH;
  const chartData = activeRows.map((row) => ({
    ...row,
    value: metric === "throughput" ? row.throughput : row.p95Ms,
  }));

  return (
    <section
      id="benchmarks"
      className="border-b border-white/[0.07] bg-[#0b0e15]/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400">
              Measured Benchmarks
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Reproducible systems &amp; SSL evaluations
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Every figure comes directly from logged repository runs on{" "}
              <span className="font-mono text-zinc-300">Intel Core Ultra 9 185H</span>{" "}
              (CPU / Arc iGPU / AI Boost NPU) and{" "}
              <span className="font-mono text-zinc-300">EuroSAT RGB</span> (27,000 images).
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-slate-500" /> FP32
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-sky-400" /> FP16
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" /> INT8
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* HeteroInfer Interactive Chart */}
          <div className="card-surface rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-sky-400" />
                <h3 className="text-sm font-semibold text-white">
                  HeteroInfer Quantization &amp; Accelerator Sweep
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-white/10 bg-[#090b10] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setDataset("slot")}
                    className={`rounded-md px-2.5 py-1 font-mono transition-colors ${
                      dataset === "slot"
                        ? "bg-white/10 text-white"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    slot_ae (2.7k)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDataset("vim")}
                    className={`rounded-md px-2.5 py-1 font-mono transition-colors ${
                      dataset === "vim"
                        ? "bg-white/10 text-white"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    vim_mae (64)
                  </button>
                </div>

                <div className="inline-flex rounded-lg border border-white/10 bg-[#090b10] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setMetric("throughput")}
                    className={`rounded-md px-2.5 py-1 font-mono transition-colors ${
                      metric === "throughput"
                        ? "bg-sky-400/20 text-sky-300"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    img/s ↑
                  </button>
                  <button
                    type="button"
                    onClick={() => setMetric("p95Ms")}
                    className={`rounded-md px-2.5 py-1 font-mono transition-colors ${
                      metric === "p95Ms"
                        ? "bg-sky-400/20 text-sky-300"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    P95 ms ↓
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  layout="vertical"
                  margin={{ top: 4, right: 20, bottom: 4, left: 8 }}
                >
                  <CartesianGrid
                    stroke="rgba(255,255,255,0.06)"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                    axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="shortLabel"
                    width={96}
                    tick={{ fill: "#e2e8f0", fontSize: 11, fontFamily: "monospace" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                    contentStyle={{
                      backgroundColor: "#0f131b",
                      border: "1px solid rgba(255,255,255,0.14)",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#f4f4f6",
                    }}
                    formatter={(value) => [
                      metric === "throughput"
                        ? `${Number(value).toLocaleString()} img/s`
                        : `${Number(value).toLocaleString()} ms P95`,
                      metric === "throughput" ? "Throughput" : "P95 Latency",
                    ]}
                  />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={26}>
                    {chartData.map((row) => (
                      <Cell
                        key={row.target}
                        fill={BAR_COLORS[row.precision] ?? "#38bdf8"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 overflow-x-auto border-t border-white/[0.06] pt-3">
              <table className="w-full min-w-[460px] text-left font-mono text-[11px]">
                <thead className="text-zinc-500">
                  <tr>
                    <th className="pb-2 font-medium">Runtime Target</th>
                    <th className="pb-2 text-right font-medium">Acc</th>
                    <th className="pb-2 text-right font-medium">Δ vs PT</th>
                    <th className="pb-2 text-right font-medium">P50 / P95 ms</th>
                    <th className="pb-2 text-right font-medium">img/s</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05] text-zinc-300 tabular-nums">
                  {activeRows.map((row) => (
                    <tr key={row.target}>
                      <td className="py-1.5 text-zinc-200">{row.target}</td>
                      <td className="py-1.5 text-right">{row.accuracy.toFixed(2)}%</td>
                      <td className="py-1.5 text-right text-zinc-400">{row.deltaPts}</td>
                      <td className="py-1.5 text-right">
                        {row.p50Ms} / {row.p95Ms}
                      </td>
                      <td className="py-1.5 text-right font-semibold text-white">
                        {row.throughput.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* EuroSAT SSL Paradigm Comparison */}
          <div className="card-surface flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-emerald-400" />
                <h3 className="text-sm font-semibold text-white">
                  EuroSAT RGB SSL Architecture Study
                </h3>
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">
                Three self-supervised paradigms implemented from scratch in PyTorch with
                published Hugging Face weights.
              </p>

              <div className="mt-6 space-y-4">
                {EUROSAT_PARADIGM_BENCH.map((item) => {
                  const widthPct = ((item.valAcc - 92) / 8) * 100;
                  return (
                    <div
                      key={item.model}
                      className="rounded-xl border border-white/[0.07] bg-[#090c12] p-3.5"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-white">
                          {item.model}
                        </span>
                        <span className="tabular-nums font-mono text-sm font-semibold text-sky-300">
                          {item.valAcc.toFixed(2)}%
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400"
                          style={{ width: `${Math.max(12, Math.min(100, widthPct))}%` }}
                        />
                      </div>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
                        <span>
                          {item.paramsM}M params · {item.complexity}
                        </span>
                        <span>
                          {item.testAcc ? `Test ${item.testAcc}%` : "Baseline split"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-[11px] leading-relaxed text-zinc-400">
              Note: <span className="font-mono text-zinc-300">mae-remote-sensing</span>{" "}
              used ImageNet normalization &amp; unstratified split;{" "}
              <span className="font-mono text-zinc-300">vim</span> &amp;{" "}
              <span className="font-mono text-zinc-300">slot</span> share identical
              stratified 80/10/10 EuroSAT splits.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
