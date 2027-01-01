export type ProjectCategory =
  | "All"
  | "Applied AI / RAG"
  | "ML Systems"
  | "Computer Vision / SSL"
  | "Agentic AI"
  | "Hackathons & OSS";

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectArtifact {
  src: string;
  alt: string;
  caption: string;
  lightFrame?: boolean;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  year: string;
  status: "Live" | "Published" | "Awarded" | "Research" | "Open Source";
  githubRepo: string; // e.g. anmol1140w/heteroinfer
  githubUrl: string;
  liveUrl?: string;
  hfModelUrl?: string;
  hfSpaceUrl?: string;
  hfDatasetUrl?: string;
  primaryMetric: { value: string; label: string };
  secondaryMetric?: { value: string; label: string };
  stack: string[];
  pipeline: { step: string; detail: string }[];
  metricsTable?: ProjectMetric[];
  findings: string[];
  artifacts?: ProjectArtifact[];
  caveat?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Applied AI / RAG",
  "ML Systems",
  "Computer Vision / SSL",
  "Agentic AI",
  "Hackathons & OSS",
];

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "heteroinfer",
    title: "HeteroInfer",
    tagline: "Cross-Hardware ML Inference, NNCF INT8 Quantization & Serving Profiler",
    summary:
      "Heterogeneous inference engine benchmarked across CPU, Intel Arc iGPU, and Intel AI Boost NPU with O(log L) Vision Mamba parallel scan rewrites, bounded micro-batching, subprocess compiler isolation, and an OpenAI/vLLM-compatible Ollama profiler.",
    category: "ML Systems",
    featured: true,
    year: "2026",
    status: "Published",
    githubRepo: "anmol1140w/heteroinfer",
    githubUrl: "https://github.com/anmol1140w/heteroinfer",
    primaryMetric: { value: "4,975 img/s", label: "Arc GPU INT8 (6.3×)" },
    secondaryMetric: { value: "5.98 ms", label: "NPU INT8 P95" },
    stack: [
      "OpenVINO 2026.5",
      "NNCF INT8",
      "FastAPI",
      "PyTorch",
      "ONNX Runtime",
      "Ollama",
      "Prometheus",
      "pytest",
    ],
    pipeline: [
      { step: "FastAPI + /metrics", detail: "Classify, generate & embed routes with Prometheus counters" },
      { step: "Device Router", detail: "Explicit or AUTO EWMA routing across CPU / Arc GPU / NPU" },
      { step: "Micro-Batch Queue", detail: "Bounded queue (max_batch=8, max_wait=5ms) into B=1,4,8 buckets" },
      { step: "Subprocess Probe Guard", detail: "Isolates C++ vpux-compiler SIGABRT crashes during NPU compile" },
      { step: "LLM Streaming Profiler", detail: "Measures TTFT, TPOT & decode tok/s on Ollama / vLLM adapter" },
    ],
    metricsTable: [
      { label: "Slot Attention — Arc GPU INT8 (2,700 imgs)", value: "4,975.5 img/s", note: "6.3× vs PyTorch CPU (785.9 img/s), -0.93 pts acc" },
      { label: "Slot Attention — NPU INT8 (2,700 imgs)", value: "5.98 ms P95", note: "1,380.4 img/s, -0.74 pts vs baseline" },
      { label: "Slot Attention — NPU FP16 (B=1)", value: "96.30% acc", note: "+0.00 pts drop, 100% top-1 agreement" },
      { label: "Vim-MAE — Arc GPU FP16 (B=4, 64 imgs)", value: "1,204.8 ms P50", note: "2.6× faster vs PyTorch CPU, 98.44% (+0.00 pts)" },
      { label: "Vim-MAE — OpenVINO CPU INT8", value: "98.44% acc", note: "100% top-1 agree, 11,998 IR ops in 22.7s" },
      { label: "Ollama llama3.2 (128 in / 64 out, c=1)", value: "13.45 tok/s", note: "451.7 ms TTFT, 74.34 ms TPOT" },
      { label: "Ollama bge-m3 (8-text batch, 1024-d)", value: "11.55 texts/s", note: "692.8 ms batch latency" },
    ],
    findings: [
      "Rewrote Vim-MAE's 256-step sequential Python recurrence into an algebraically equivalent 8-step Hillis-Steele O(log L) associative parallel scan (MaxAbsDiff < 1e-4), unblocking OpenVINO IR export and zero-drop NNCF INT8 quantization.",
      "Discovered an uncatchable C++ vpux-compiler SIGABRT on Intel AI Boost NPU for Vim-MAE B=4 (LLVM error on IE.ReverseSequence lowered from torch.flip); isolated compilation in a probe subprocess so the API host stays alive and logs UNSUPPORTED cleanly.",
      "Caught mixed f64/f32 LayerNormalization export drift in TorchScript ONNX for Slot Attention, resolving it via direct PyTorch-to-OpenVINO conversion (401 ops).",
      "Verified with 9 pytest unit and integration tests on Intel Core Ultra 9 185H (30.27 GiB RAM).",
    ],
  },
  {
    slug: "constitution-rag",
    title: "Constitution of India RAG",
    tagline: "Evidence-Grounded, 5-Step Claim-Verified Legal Retrieval System",
    summary:
      "End-to-end RAG system and live Next.js web app over the 404-page Constitution of India (up to 105th Amendment Act, 2021) featuring article-aware chunking, hybrid BGE-M3 + BM25 RRF retrieval, deterministic + LLM entailment claim verification, and strict out-of-scope abstention.",
    category: "Applied AI / RAG",
    featured: true,
    year: "2026",
    status: "Live",
    githubRepo: "anmol1140w/constitution-rag",
    githubUrl: "https://github.com/anmol1140w/constitution-rag",
    liveUrl: "https://constitution-rag-vert.vercel.app",
    hfDatasetUrl: "https://huggingface.co/datasets/ANMOL1140W/constitution-of-india-rag",
    primaryMetric: { value: "0.983", label: "MRR (36-Q Suite)" },
    secondaryMetric: { value: "0.972", label: "Recall@5" },
    stack: [
      "Python",
      "ChromaDB",
      "BM25Okapi",
      "BAAI/bge-m3",
      "Groq",
      "Ollama",
      "Next.js",
      "TypeScript",
    ],
    pipeline: [
      { step: "PyMuPDF Structural Parse", detail: "404-page PDF → Parts, Articles, Clauses, Schedules & footnotes" },
      { step: "Article-Aware Chunking", detail: "667 chunks via BAAI/bge-m3 tokenizer (600 target / 100 overlap)" },
      { step: "Weighted Hybrid RRF", detail: "0.6 ChromaDB dense (1024-d) + 0.4 BM25Okapi lexical (k=60)" },
      { step: "5-Step Claim Verifier", detail: "Citation check + Groq entailment judge + regen + unsupported pruning" },
      { step: "Strict Abstention", detail: "Refuses to answer without verified retrieved constitutional evidence" },
    ],
    metricsTable: [
      { label: "Recall@5 (36-question benchmark)", value: "0.972", note: "Across 7 question categories + abstention cases" },
      { label: "Mean Reciprocal Rank (MRR)", value: "0.983", note: "Reported in portfolio README" },
      { label: "nDCG@5", value: "0.965", note: "Weighted hybrid RRF (0.6 dense / 0.4 BM25)" },
      { label: "Indexed Corpus Size", value: "667 chunks", note: "404-page PDF (TOC pages 4–31 excluded)" },
      { label: "Embedding Dimension", value: "1024-d", note: "Local Ollama bge-m3 + published HF Dataset" },
    ],
    findings: [
      "Excluded noisy Table of Contents pages (PDF pages 4–31) and preserved original amendment footnotes verbatim to prevent false-positive lexical matches.",
      "Separated tokenizer accounting (BAAI/bge-m3 AutoTokenizer strictly for chunk budgets) from generation model API calls (Groq openai/gpt-oss-120b or Ollama).",
      "Added SHA-256 index manifests so ingestion skips redundant re-embedding and refuses silent model mismatches or ungrounded local fallbacks.",
    ],
    caveat: "Educational information-retrieval system, not legal advice.",
  },
  {
    slug: "vim-remote-sensing",
    title: "Vision Mamba MAE",
    tagline: "Self-Supervised 4-Way Cross-Scan SSM for Remote Sensing Imagery",
    summary:
      "5.27M-parameter Masked Autoencoder built on 4-way SatMamba Vision Mamba blocks for O(N) linear-complexity satellite representation learning on EuroSAT RGB (27,000 Sentinel-2 images), complete with published Hugging Face weights and an interactive Streamlit demo.",
    category: "Computer Vision / SSL",
    featured: true,
    year: "2026",
    status: "Live",
    githubRepo: "anmol1140w/vim-remote-sensing",
    githubUrl: "https://github.com/anmol1140w/vim-remote-sensing",
    hfModelUrl: "https://huggingface.co/ANMOL1140W/vim-remote-sensing",
    hfSpaceUrl: "https://huggingface.co/spaces/ANMOL1140W/vim-remote-sensing",
    primaryMetric: { value: "98.22%", label: "Val Accuracy" },
    secondaryMetric: { value: "97.56%", label: "Held-Out Test Acc" },
    stack: [
      "PyTorch",
      "Vision Mamba (SSM)",
      "mamba_ssm",
      "CUDA AMP",
      "Hugging Face",
      "Streamlit",
      "pytest",
    ],
    pipeline: [
      { step: "Patch Embedding", detail: "64×64 EuroSAT RGB → 2D sin-cos positional patch grid" },
      { step: "Spatial-Order Masking", detail: "Keeps row/column-major permutations intact for directional scan" },
      { step: "4-Way Cross-Scan SSM", detail: "Linear O(N) bidirectional selective state-space blocks" },
      { step: "CUDA / Portable Dispatch", detail: "Auto-selects mamba_ssm CUDA kernels or pure-PyTorch fallback" },
      { step: "MAE Pretrain → Finetune", detail: "100 pretrain + 50 finetune epochs on RTX 3070 (stratified 80/10/10)" },
    ],
    metricsTable: [
      { label: "Total / Encoder Parameters", value: "5.27M / 4.57M", note: "O(N) selective SSM vs O(N²) ViT attention" },
      { label: "Pre-training Best Val Loss (100 ep)", value: "0.4067", note: "Down from 2.3006 at epoch 1" },
      { label: "Best Fine-tune Val Accuracy (50 ep)", value: "98.22%", note: "+3.18 pts vs ViT-MAE baseline (95.04%)" },
      { label: "Held-Out Test Accuracy (2,700 imgs)", value: "97.56%", note: "Stratified 80/10/10 split" },
      { label: "Test Macro P / R / F1", value: "0.975 / 0.975 / 0.975", note: "Exact Macro F1: 0.9749" },
    ],
    findings: [
      "Standard MAE random token shuffling breaks directional state-space causality; implemented spatial-order-preserving masking tracking row↔column permutations before decoder unshuffling.",
      "Engineered a portable pure-PyTorch selective scan fallback so the exact codebase runs across CUDA, Intel XPU, Apple MPS, and CPU, verified by 7 pytest unit and end-to-end smoke tests.",
      "Later optimized with an O(log L) associative parallel scan in HeteroInfer to enable OpenVINO IR export and zero-drop INT8 quantization.",
    ],
    artifacts: [
      {
        src: "/artifacts/vim_tsne.png",
        alt: "t-SNE feature embeddings of Vision Mamba encoder across 10 EuroSAT classes",
        caption: "t-SNE latent space separation across 10 EuroSAT land-cover classes (held-out split).",
        lightFrame: true,
      },
      {
        src: "/artifacts/vim_confusion_matrix.png",
        alt: "EuroSAT test confusion matrix for Vision Mamba MAE",
        caption: "Held-out 2,700-image test confusion matrix (97.56% accuracy, 0.9749 Macro F1).",
        lightFrame: true,
      },
      {
        src: "/artifacts/vim_finetune_curves.png",
        alt: "Vision Mamba MAE fine-tuning accuracy and loss curves over 50 epochs",
        caption: "50-epoch fine-tuning convergence curve (RTX 3070), peaking at 98.22% val accuracy.",
        lightFrame: true,
      },
      {
        src: "/artifacts/vim_reconstruction.png",
        alt: "Masked patch reconstruction visualization at epoch 90",
        caption: "Masked patch reconstruction snapshot from self-supervised pre-training (epoch 90).",
      },
    ],
  },
  {
    slug: "diffmic-v2",
    title: "Q-DiffMIC-v2",
    tagline: "Quantum-Assisted Diffusion Trajectory Grading for Diabetic Retinopathy",
    summary:
      "Dual-conditioned diffusion network (DiffMIC-v2) with EfficientSAM features, 16-step DDIM reverse-trajectory extraction, and Hybrid Quantum Reservoir Computing (HQRC) for 5-grade diabetic retinopathy staging on APTOS 2019 (3,662 fundus images) under stratified 5-fold cross-validation.",
    category: "Computer Vision / SSL",
    featured: true,
    year: "2026",
    status: "Research",
    githubRepo: "anmol1140w/DiffMICv2_APTOS2019",
    githubUrl: "https://github.com/anmol1140w/DiffMICv2_APTOS2019",
    primaryMetric: { value: "0.9400", label: "5-Fold CV QWK" },
    secondaryMetric: { value: "+10.36%", label: "Grade 4 Recall" },
    stack: [
      "PyTorch",
      "DDIM Diffusion",
      "EfficientSAM",
      "PennyLane / HQRC",
      "Gated MIL",
      "APTOS 2019",
      "Paired t-test",
    ],
    pipeline: [
      { step: "Saliency Crop + EfficientSAM", detail: "Vectorized fundus ROI cropping + lesion feature extraction" },
      { step: "Dual-Conditioned Diffusion", detail: "Global + local guidance maps with Gated MIL attention" },
      { step: "16-Step DDIM Trajectory", detail: "Retains intermediate denoising states instead of discarding them" },
      { step: "12Q HQRC Reservoir", detail: "Parameterized quantum layer + entangling ⟨Z_i Z_j⟩ correlators" },
      { step: "Calibrated 5-Grade Staging", detail: "Stratified 5-fold CV + paired t-test & ECE calibration checks" },
    ],
    metricsTable: [
      { label: "Master Q-DiffMIC-v8 — 5-Fold Val Acc", value: "91.74% ± 0.96%", note: "vs 81.86% classical DiffMIC-v2 baseline" },
      { label: "5-Fold Quadratic Weighted Kappa", value: "0.9400 ± 0.001", note: "vs 0.8850 classical baseline" },
      { label: "5-Fold Macro-F1", value: "0.8527 ± 0.021", note: "vs 0.6840 classical baseline" },
      { label: "Held-Out Test Accuracy / Macro-F1", value: "89.40% / 0.7952", note: "Paradigm 7 unified 4Q DCG + 12Q HQRC" },
      { label: "Proliferative DR (Grade 4) Recall Gain", value: "+10.36%", note: "50.20% → 60.56% (p = 0.0146, d = 1.340)" },
      { label: "Expected Calibration Error (ECE)", value: "4.78% ± 2.15%", note: "Halved from 8.79% (p = 0.0224, d = 1.865)" },
      { label: "Balanced Accuracy Gain (vs Classical)", value: "+2.87%", note: "75.57% → 78.44% (p = 0.0189, d = 1.008)" },
    ],
    findings: [
      "Standard diffusion classifiers discard intermediate reverse-sampling steps; extracting 16-step DDIM trajectories preserves ambiguity-resolution dynamics that correlate strongly with minority-grade severity.",
      "Systematically ablated 7 progressive paradigms (ResNet-18 baseline → EfficientSAM → MobileNetV3/EfficientNet-B3 quantum configs → unified 4Q DCG + 12Q HQRC) under identical stratified 5-fold CV.",
      "Earlier single-run snapshot reported on resume: 84.00% test acc, 0.8865 QWK, 0.9410 AUROC, 4.46% ECE; the repository README above reflects the expanded Paradigm 7 5-fold CV evaluation.",
    ],
    caveat:
      "Academic research prototype evaluated on APTOS 2019 using simulated quantum circuits — not validated for clinical diagnostic use.",
  },
  {
    slug: "slot-remote-sensing",
    title: "Slot Attention AE",
    tagline: "Unsupervised Object-Centric Scene Decomposition for Satellite Imagery",
    summary:
      "Ultra-compact 0.61M-parameter Slot Attention autoencoder using 7-slot competitive attention, BO-QSA learnable slot queries, and a Spatial Broadcast Decoder to decompose EuroSAT land-cover scenes without pixel-mask supervision.",
    category: "Computer Vision / SSL",
    featured: true,
    year: "2026",
    status: "Published",
    githubRepo: "anmol1140w/slot-remote-sensing",
    githubUrl: "https://github.com/anmol1140w/slot-remote-sensing",
    hfModelUrl: "https://huggingface.co/ANMOL1140W/slot-remote-sensing",
    primaryMetric: { value: "96.85%", label: "Val Accuracy" },
    secondaryMetric: { value: "0.38M", label: "Classifier Params" },
    stack: [
      "PyTorch",
      "Slot Attention",
      "BO-QSA",
      "Spatial Broadcast Decoder",
      "Hugging Face",
      "Streamlit",
      "pytest",
    ],
    pipeline: [
      { step: "Spatial CNN / ViT Backbone", detail: "4-layer spatial encoder (DINOSAUR ViT mode also supported)" },
      { step: "7-Slot Competitive Attention", detail: "Softmax over slot axis + GRU update + residual MLP" },
      { step: "BO-QSA Query Init", detail: "Learnable slot queries with optional straight-through bi-level opt" },
      { step: "Spatial Broadcast Decoder", detail: "Independent per-slot RGB + alpha masks summing to recon" },
      { step: "Attention-Pooled Classifier", detail: "0.38M-param downstream classifier trained 50 epochs (RTX A4500)" },
    ],
    metricsTable: [
      { label: "Total AE / Classifier Params", value: "0.61M / 0.38M", note: "~2.4× smaller than ViT-MAE baseline" },
      { label: "Unsupervised Pre-train MSE (100 ep)", value: "0.1196", note: "Down from 0.4387 at epoch 1" },
      { label: "Best Fine-tune Val Accuracy (50 ep)", value: "96.85%", note: "+1.81 pts vs ViT-MAE baseline (95.04%)" },
      { label: "Held-Out Test Accuracy (2,700 imgs)", value: "96.30%", note: "Stratified 80/10/10 split" },
      { label: "Test Macro F1", value: "0.9619", note: "0.9624 precision, 0.9616 recall" },
    ],
    findings: [
      "Demonstrated that object-centric region binding achieves +1.81 pts higher EuroSAT validation accuracy than patch-masked ViT-MAE while using less than half the parameter budget.",
      "Produces human-interpretable per-slot alpha masks showing distinct region decomposition without requiring ground-truth segmentation masks.",
      "Quantized in HeteroInfer to 4,975.5 img/s on Intel Arc GPU INT8 and 5.98 ms P95 latency on Intel AI Boost NPU INT8.",
    ],
    artifacts: [
      {
        src: "/artifacts/slot_decomposition.png",
        alt: "Unsupervised 7-slot scene decomposition on EuroSAT RGB tiles at epoch 90",
        caption: "Per-slot RGB & alpha decomposition across 4 EuroSAT scenes (epoch 90, no mask supervision).",
        lightFrame: true,
      },
      {
        src: "/artifacts/slot_tsne.png",
        alt: "t-SNE embeddings from Slot Attention encoder",
        caption: "t-SNE latent space separation of 0.38M-param Slot Attention classifier across 10 classes.",
        lightFrame: true,
      },
      {
        src: "/artifacts/slot_confusion_matrix.png",
        alt: "Slot Attention confusion matrix on held-out EuroSAT test split",
        caption: "Held-out 2,700-image test confusion matrix (96.30% accuracy, 0.9619 Macro F1).",
        lightFrame: true,
      },
    ],
  },
  {
    slug: "adapted-shifu",
    title: "AdaptEd_Shifu",
    tagline: "1st Runner-Up @ CODEYUDH — Adaptive Learning & Concept-Graph Platform",
    summary:
      "Explainable closed-loop educational AI platform that diagnoses student skill gaps across subject-level and concept-level prerequisite graphs (Class 11–12 PCM), routes next-best remedial actions, and gives teachers an intervention queue.",
    category: "Hackathons & OSS",
    featured: true,
    year: "2026",
    status: "Awarded",
    githubRepo: "anmol1140w/AdaptEd_Shifu",
    githubUrl: "https://github.com/anmol1140w/AdaptEd_Shifu",
    liveUrl: "https://adapt-ed-shifu.vercel.app",
    primaryMetric: { value: "1st Runner-Up", label: "CODEYUDH (CU)" },
    secondaryMetric: { value: "Live", label: "Vercel + Render" },
    stack: ["FastAPI", "PostgreSQL", "Python", "React / Next.js", "Docker Compose", "Concept Graphs"],
    pipeline: [
      { step: "Diagnostic Assessment", detail: "Captures evidence mapped to explicit subject & concept IDs" },
      { step: "Mastery & Gap Estimation", detail: "Rolls up concept mastery + confidence into subject summaries" },
      { step: "Prerequisite Graph Drill-Down", detail: "Traces misconceptions to root prerequisite gaps" },
      { step: "Next-Best Action Engine", detail: "Routes targeted learner practice & teacher intervention queue" },
      { step: "Re-Assessment Loop", detail: "Closes the feedback loop to measure mastery progression" },
    ],
    findings: [
      "Confirmed national achievement: First Runner-Up at CODEYUDH, Chandigarh University (Oct 2026).",
      "Designed explicit honesty guardrails separating synthetic demo learners from real classroom data and treating RAG as grounding rather than a factual guarantee.",
      "Packaged with one-command Docker Compose startup across Linux, macOS, and Windows.",
    ],
  },
  {
    slug: "bugsage",
    title: "BUGSage",
    tagline: "2nd Place (Top 3%) @ Agentica 2.0 — Autonomous AI Debugging Agent",
    summary:
      "Multi-agent debugging workflow built during the 60-hour Agentica 2.0 National GenAI Hackathon (IIIT Sri City, 70+ teams). Led the AI engine using LangGraph state routing, reasoning-gap detection, hybrid RRF retrieval, and Pydantic-validated self-repair.",
    category: "Hackathons & OSS",
    featured: false,
    year: "2025",
    status: "Awarded",
    githubRepo: "sharadvyas123/BUGSage",
    githubUrl: "https://github.com/sharadvyas123/BUGSage",
    primaryMetric: { value: "2nd Place", label: "70+ Teams (Top 3%)" },
    secondaryMetric: { value: "AI Lead", label: "60-Hr Hackathon" },
    stack: ["LangGraph", "Hybrid RAG", "BM25 + RRF", "BAAI/bge-small", "Chroma / Qdrant", "Pydantic"],
    pipeline: [
      { step: "Code / Trace Ingestion", detail: "Indexes repo files & stack traces into lexical + dense stores" },
      { step: "Hybrid RRF Retrieval", detail: "Combines BM25 + BAAI/bge-small dense vectors (k=60)" },
      { step: "Gap Detector", detail: "Iteratively flags missing reasoning evidence and logic defects" },
      { step: "Self-Corrective Repair", detail: "Generates targeted tests & Pydantic-validated patches" },
    ],
    findings: [
      "Placed 2nd overall out of 70+ competing teams at IIIT Sri City's 60-hour national hackathon (Team BKC Kings).",
      "Built strict Pydantic schema validation across LangGraph state transitions to curb malformed agent tool outputs.",
    ],
  },
  {
    slug: "agentic-aegis",
    title: "AEGIS Workbench",
    tagline: "Sovereign Local-First Multi-Agent Coding & Verification Workbench",
    summary:
      "Local-first autonomous workbench where a Master router coordinates specialist agents over typed, workspace-confined tools with RBAC, policy enforcement, durable memory, hybrid local retrieval, and hash-chained audit events — with zero silent cloud fallback.",
    category: "Agentic AI",
    featured: false,
    year: "2026",
    status: "Published",
    githubRepo: "anmol1140w/agentic-aegis",
    githubUrl: "https://github.com/anmol1140w/agentic-aegis",
    primaryMetric: { value: "Local-First", label: "No Cloud Fallback" },
    stack: ["Python", "Ollama", "Multi-Agent Systems", "RBAC", "Hash-Chained Audit", "Hybrid Retrieval"],
    pipeline: [
      { step: "Typed Workflow Plan", detail: "Preflight validation & Master capability routing" },
      { step: "RBAC + Policy Gate", detail: "Enforces workspace-confined permissions before tool calls" },
      { step: "Specialist Execution", detail: "Coding, doc, vision, and retrieval agents run locally" },
      { step: "Evidence & Audit Log", detail: "Requires read-back, command evidence & hash-chained events" },
    ],
    findings: [
      "Completion strictly requires read-back verification, command execution evidence, and review rather than LLM self-assertion.",
      "Explicitly reports unavailable local Ollama models instead of silently routing private workspaces to external cloud APIs.",
    ],
  },
  {
    slug: "biorag-hybrid",
    title: "BioRAG-Hybrid",
    tagline: "Classical–Neural Biomedical QA with HMM/Viterbi Evidence Selection",
    summary:
      "Transparent biomedical retrieval and QA milestone fusing BM25 with subword distributional similarity, explicit HMM/Viterbi sentence evidence selection (SUPPORT / CONTEXT / NOISE), and a live Vercel evaluation explorer.",
    category: "Applied AI / RAG",
    featured: false,
    year: "2026",
    status: "Live",
    githubRepo: "anmol1140w/BioRAG-Hybrid-Evaluation",
    githubUrl: "https://github.com/anmol1140w/BioRAG-Hybrid-Evaluation",
    liveUrl: "https://biorag-hybrid-evaluation.vercel.app",
    hfDatasetUrl: "https://huggingface.co/datasets/ANMOL1140W/biorag-hybrid-evaluation",
    primaryMetric: { value: "4,719", label: "BioASQ11 Inspected" },
    stack: ["Python", "BM25", "HMM / Viterbi", "BioASQ11", "Evaluation Harness", "Next.js"],
    pipeline: [
      { step: "BioASQ Loader", detail: "Validated BioASQ11 schema + SHA-256 dataset inspection" },
      { step: "Rank-Score Fusion", detail: "BM25 lexical + subword distributional cosine similarity" },
      { step: "HMM/Viterbi Selector", detail: "Labels sentences into SUPPORT, CONTEXT, and NOISE states" },
      { step: "Extractive Eval Suite", detail: "Recall@k, MRR, EM/F1, and ROUGE-L verification checks" },
    ],
    findings: [
      "Zero-dependency Python stdlib baseline runs end-to-end without GPU access, explicitly separating smoke fixtures from official BioASQ11 abstract corpora.",
      "Published inspection metadata and reproducible artifacts to Hugging Face Datasets and Vercel.",
    ],
  },
  {
    slug: "cairn",
    title: "Cairn",
    tagline: "Public Knowledge Graph Search with Source Attribution",
    summary:
      "Cross-domain knowledge graph search web application indexing research, jobs, news, and patents with explicit source attribution, live-deployed on Vercel.",
    category: "Applied AI / RAG",
    featured: false,
    year: "2026",
    status: "Live",
    githubRepo: "anmol1140w/Cairn--Public-Knowledge-Graph",
    githubUrl: "https://github.com/anmol1140w/Cairn--Public-Knowledge-Graph",
    liveUrl: "https://cairn-pkg.vercel.app",
    primaryMetric: { value: "4 Domains", label: "Research·Jobs·News·Patents" },
    stack: ["TypeScript", "Next.js", "Knowledge Graph", "Vercel", "Source Attribution"],
    pipeline: [
      { step: "Multi-Source Ingest", detail: "Aggregates research, jobs, news & patent records" },
      { step: "Entity Graph Index", detail: "Connects entities across domains with provenance" },
      { step: "Attributed Search UI", detail: "Returns grounded results with direct source links" },
    ],
    findings: [
      "Live production frontend deployed at cairn-pkg.vercel.app with custom domain infrastructure configured on Vercel.",
    ],
  },
  {
    slug: "vyom-plus",
    title: "VYOM+",
    tagline: "Local-First GST Invoice Intelligence, OCR & Reconciliation Engine",
    summary:
      "Structured document extraction and deterministic validation workbench handling CSV, XLSX, PDF, and scanned PNG invoices with CPU OCR, GSTIN checksum verification, total reconciliation, and human-in-the-loop review before JSON/CSV export.",
    category: "ML Systems",
    featured: false,
    year: "2026",
    status: "Published",
    githubRepo: "anmol1140w/vyom_compilers",
    githubUrl: "https://github.com/anmol1140w/vyom_compilers",
    primaryMetric: { value: "4 Formats", label: "CSV·XLSX·PDF·OCR" },
    stack: ["Python", "CPU OCR", "OpenCV", "GST Validation", "Human-in-the-Loop", "Structured Export"],
    pipeline: [
      { step: "Multi-Format Parser", detail: "CSV, XLSX, native PDF text & CPU image OCR" },
      { step: "GSTIN & Math Validator", detail: "Flags checksum failures & line-item total mismatches" },
      { step: "Human Source Review", detail: "Mandatory confirmation (never waives validation errors)" },
      { step: "Audited Export", detail: "Exports nested JSON or flat CSV preserving issue status" },
    ],
    findings: [
      "Strict separation between source confirmation and financial validity: confirming OCR review never waives missing fields, invalid GSTINs, or arithmetic reconciliation errors.",
    ],
  },
  {
    slug: "pharma-qms",
    title: "AIVOA / Pharma QMS",
    tagline: "AI-Assisted Pharmaceutical Complaint Management System",
    summary:
      "Full-stack quality management system separating deterministic business logic from Groq LLM calls for structured complaint summarization and AI risk classification over async PostgreSQL.",
    category: "Applied AI / RAG",
    featured: false,
    year: "2026",
    status: "Live",
    githubRepo: "anmol1140w/pharma_qms",
    githubUrl: "https://github.com/anmol1140w/pharma_qms",
    liveUrl: "https://pharma-qms-delta.vercel.app",
    primaryMetric: { value: "Live", label: "Vercel Deployed" },
    stack: ["FastAPI", "React / TypeScript", "Redux", "Async PostgreSQL", "Groq"],
    pipeline: [
      { step: "Complaint Intake", detail: "Structured intake over async PostgreSQL" },
      { step: "Isolated AI Service", detail: "Groq-powered summary & risk classification" },
      { step: "Traceable Review UI", detail: "React/Redux workflow with strict DB integrity" },
    ],
    findings: [
      "Designed modular AI boundaries keeping pharmaceutical record integrity independent from LLM responses.",
    ],
  },
  {
    slug: "mae-remote-sensing",
    title: "ViT-MAE Baseline",
    tagline: "Self-Supervised Masked Autoencoder for Satellite Imagery",
    summary:
      "1.46M-parameter PyTorch Vision Transformer Masked Autoencoder baseline on EuroSAT RGB (27,000 images), providing the O(N²) self-attention benchmark for Vision Mamba MAE and Slot Attention AE.",
    category: "Computer Vision / SSL",
    featured: false,
    year: "2026",
    status: "Live",
    githubRepo: "anmol1140w/mae-remote-sensing",
    githubUrl: "https://github.com/anmol1140w/mae-remote-sensing",
    hfModelUrl: "https://huggingface.co/ANMOL1140W/mae-remote-sensing",
    hfSpaceUrl: "https://huggingface.co/spaces/ANMOL1140W/mae-remote-sensing",
    primaryMetric: { value: "95.04%", label: "Val Accuracy" },
    secondaryMetric: { value: "1.46M", label: "Total Params" },
    stack: ["PyTorch", "Vision Transformer", "MAE (75% Mask)", "EuroSAT", "Hugging Face"],
    pipeline: [
      { step: "8×8 Patch Tokenization", detail: "64 tokens per 64×64 EuroSAT RGB tile" },
      { step: "75% Random Masking", detail: "Normalized pixel MSE loss on masked patches" },
      { step: "ViT Encoder → Linear/FT", detail: "Baseline evaluated at 95.04% val accuracy (ep 36)" },
    ],
    findings: [
      "Published reproducible weights and interactive Hugging Face Space demo; serves as the direct ViT baseline outperformed by Slot Attention AE (+1.81 pts) and Vim-MAE (+3.18 pts).",
    ],
  },
  {
    slug: "cropsafe",
    title: "AI Crop-Safe Path Planning",
    tagline: "Static & Online Dynamic Obstacle Replanning Simulator",
    summary:
      "Interactive path-planning benchmark comparing BFS, DFS, Greedy Best-First, and Crop-Safe A* under static and dynamically appearing field obstacles, deployed to Hugging Face Spaces with its companion dataset.",
    category: "Agentic AI",
    featured: false,
    year: "2026",
    status: "Live",
    githubRepo: "anmol1140w/AI_CropSafe_PathPlanning_Group4",
    githubUrl: "https://github.com/anmol1140w/AI_CropSafe_PathPlanning_Group4",
    hfSpaceUrl: "https://huggingface.co/spaces/ANMOL1140W/cropsafe-pathplanning",
    hfDatasetUrl: "https://huggingface.co/datasets/ANMOL1140W/cropsafe-pathplanning",
    primaryMetric: { value: "4 Algos", label: "BFS·DFS·Greedy·A*" },
    stack: ["Python", "Heuristic Search", "Dynamic Replanning", "Hugging Face Spaces"],
    pipeline: [
      { step: "Field Grid Map", detail: "Crop zones, costs & dynamic obstacle schedules" },
      { step: "Multi-Algo Planner", detail: "Compares BFS, DFS, Greedy & Crop-Safe A*" },
      { step: "Online Replanning", detail: "Recomputes safe routes on obstacle discovery" },
    ],
    findings: [
      "Shipped both the interactive HF Space demo and companion evaluation dataset.",
    ],
  },
];
