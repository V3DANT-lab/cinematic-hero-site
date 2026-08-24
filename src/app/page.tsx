import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <Header />
      <main className="relative min-h-screen text-white">
        <HeroSection />
      </main>
    </SmoothScroll>
  );
}
