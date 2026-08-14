import HeroScrollSection from "@/components/HeroScrollSection";
import FeaturedProjectsSection from "@/components/FeaturedProjectsSection";
import FooterSection from "@/components/FooterSection";
import SmoothScroll from "@/components/SmoothScroll";
import TextRevealSection from "@/components/TextRevealSection";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="w-full bg-[#080808] text-white min-h-screen">
        {/* Simplified Hero Section */}
        <HeroScrollSection />

        {/* 4 Featured Project Cards in 1 Row on Desktop */}
        <FeaturedProjectsSection />
        <TextRevealSection />

        {/* Redesigned Full-Bleed Modern Footer */}
        <FooterSection />
      </main>
    </SmoothScroll>
  );
}
