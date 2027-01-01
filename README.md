# Anmol Srivastava — Portfolio (`anmolsrivastava.cv`)

Personal AI / ML / Applied AI & Research portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Recharts**. Deployed on **Vercel** with ISR (`revalidate = 3600`) for live GitHub and Hugging Face ecosystem stats — no separate backend server required.

## Highlights

- **14 verified GitHub-backed project case studies** (`/projects/[slug]`) with architecture pipelines, measured benchmark tables, key engineering findings, and real evaluation plots committed from `vim-remote-sensing` and `slot-remote-sensing`.
- **Interactive Benchmark Lab** comparing `HeteroInfer` quantization runs across CPU, Intel Arc iGPU, and Intel AI Boost NPU (`slot_ae` 2,700 images & `vim_mae` 64 images), plus EuroSAT SSL paradigm comparison.
- **Live GitHub + Hugging Face Sync** via Next.js Server Components and `/api/stats` (with graceful static fallback so rate limits never break builds or rendering).
- **Resume Hub** (`/resume`) comparing and serving the two tailored CV PDFs (GenAI / Applied AI Engineer & ML Research / Computer Vision).
- **Keyboard Command Palette** (`Cmd/Ctrl + K`) to jump across case studies, resumes, email copy, and social profiles.
- **Dynamic SEO & Social Cards** (`opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, JSON-LD `Person` schema).

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run build
```

## Deployment

- **Hosting:** Vercel (`anmolsrivastava.cv`)
- **Why no Render backend:** Next.js ISR and `/api/stats` handle server-side caching cleanly with zero cold starts.
