import IntroLoader from "@/components/IntroLoader/IntroLoader";
import Header from "@/components/Header/Header";
import HeroSection from "@/components/HeroSection/HeroSection";
import ProblemSection from "@/components/ProblemSection/ProblemSection";
import SolutionSection from "@/components/SolutionSection/SolutionSection";
import ReportPreview from "@/components/ReportPreview/ReportPreview";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import EthicalSection from "@/components/EthicalSection/EthicalSection";
import PricingSection from "@/components/PricingSection/PricingSection";
import FinalCTA from "@/components/FinalCTA/FinalCTA";
import IconWaveSection from "@/components/IconWaveSection/IconWaveSection";
import UploadModal from "@/components/UploadModal/UploadModal";

export default function Home() {
  return (
    <IntroLoader>
      <Header />
      <UploadModal />
      <main>
        <HeroSection />
        <IconWaveSection />
        <ProblemSection />
        <SolutionSection />
        <ReportPreview />
        <HowItWorks />
        <EthicalSection />
        <PricingSection />

        <FinalCTA />
      </main>
    </IntroLoader>
  );
}
