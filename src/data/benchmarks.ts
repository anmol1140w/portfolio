export interface HeteroInferBenchRow {
  target: string;
  shortLabel: string;
  precision: "FP32" | "FP16" | "INT8";
  accuracy: number;
  deltaPts: string;
  p50Ms: number;
  p95Ms: number;
  throughput: number;
}

export const SLOT_AE_BENCH: HeteroInferBenchRow[] = [
  {
    target: "PyTorch CPU FP32 (B=8)",
    shortLabel: "PT CPU FP32",
    precision: "FP32",
    accuracy: 96.3,
    deltaPts: "baseline",
    p50Ms: 10.11,
    p95Ms: 11.21,
    throughput: 785.9,
  },
  {
    target: "OpenVINO NPU FP16 (B=1)",
    shortLabel: "NPU FP16",
    precision: "FP16",
    accuracy: 96.3,
    deltaPts: "+0.00",
    p50Ms: 1.38,
    p95Ms: 2.21,
    throughput: 669.8,
  },
  {
    target: "OpenVINO NPU INT8 (B=8)",
    shortLabel: "NPU INT8",
    precision: "INT8",
    accuracy: 95.56,
    deltaPts: "-0.74",
    p50Ms: 5.76,
    p95Ms: 5.98,
    throughput: 1380.4,
  },
  {
    target: "OpenVINO Arc GPU INT8 (B=8)",
    shortLabel: "Arc GPU INT8",
    precision: "INT8",
    accuracy: 95.37,
    deltaPts: "-0.93",
    p50Ms: 1.57,
    p95Ms: 1.84,
    throughput: 4975.5,
  },
];

export const VIM_MAE_BENCH: HeteroInferBenchRow[] = [
  {
    target: "ONNX Runtime CPU FP32 (B=4)",
    shortLabel: "ORT CPU FP32",
    precision: "FP32",
    accuracy: 98.44,
    deltaPts: "100% agree (B=1)",
    p50Ms: 5823.2,
    p95Ms: 6727.7,
    throughput: 0.67,
  },
  {
    target: "PyTorch CPU FP32 (B=4)",
    shortLabel: "PT CPU FP32",
    precision: "FP32",
    accuracy: 98.44,
    deltaPts: "baseline",
    p50Ms: 3124.7,
    p95Ms: 3203.4,
    throughput: 1.28,
  },
  {
    target: "OpenVINO CPU INT8 (B=4)",
    shortLabel: "OV CPU INT8",
    precision: "INT8",
    accuracy: 98.44,
    deltaPts: "+0.00",
    p50Ms: 2401.2,
    p95Ms: 2430.4,
    throughput: 1.66,
  },
  {
    target: "OpenVINO Arc GPU FP16 (B=4)",
    shortLabel: "Arc GPU FP16",
    precision: "FP16",
    accuracy: 98.44,
    deltaPts: "+0.00",
    p50Ms: 1204.8,
    p95Ms: 1215.9,
    throughput: 3.31,
  },
];

export const EUROSAT_PARADIGM_BENCH = [
  {
    model: "ViT-MAE Baseline",
    paramsM: 1.46,
    valAcc: 95.04,
    testAcc: null,
    complexity: "O(N²) Attention",
    repo: "mae-remote-sensing",
  },
  {
    model: "Slot Attention AE",
    paramsM: 0.61,
    valAcc: 96.85,
    testAcc: 96.3,
    complexity: "7-Slot Competitive",
    repo: "slot-remote-sensing",
  },
  {
    model: "Vim-MAE (4-Way SSM)",
    paramsM: 5.27,
    valAcc: 98.22,
    testAcc: 97.56,
    complexity: "O(N) Cross-Scan",
    repo: "vim-remote-sensing",
  },
];
