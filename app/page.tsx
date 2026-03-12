import HeroSection from "@/app/components/HeroSection";
import LifestyleSection from "@/app/components/LifestyleSection";
import StateSelector from "@/app/components/StateSelector";

export default function Home() {
  return (
    <div className="space-y-16">
      <HeroSection />
      <StateSelector />
      <LifestyleSection />
    </div>
  );
}
