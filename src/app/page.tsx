import { PortfolioShell } from "@/components/PortfolioShell";
import { Hero } from "@/components/Hero";
import { BenchmarkLab } from "@/components/BenchmarkLab";
import { ProjectGrid } from "@/components/ProjectGrid";
import { RecognitionSection } from "@/components/RecognitionSection";
import { Footer } from "@/components/Footer";
import { getLiveEcosystemStats } from "@/lib/live-stats";

export const revalidate = 3600;

export default async function HomePage() {
  const stats = await getLiveEcosystemStats();

  return (
    <PortfolioShell>
      <Hero stats={stats} />
      <ProjectGrid />
      <BenchmarkLab />
      <RecognitionSection stats={stats} />
      <Footer />
    </PortfolioShell>
  );
}
