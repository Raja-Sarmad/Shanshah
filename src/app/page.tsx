import HeroScrollSection from "@/components/HeroScrollSection";
import FeaturedProjectsSection from "@/components/FeaturedProjectsSection";
import TextRevealSection from "@/components/TextRevealSection";

export default function Home() {
  return (
    <main className="w-full bg-[#080808] text-white min-h-screen">
      {/* GSAP Pinned Hero & Scroll Video Section */}
      <HeroScrollSection />

      {/* 4 Epic Featured Projects Section with GSAP 3D Animations & Case Study Modals */}
      <FeaturedProjectsSection />

      {/* Word-by-Word Blur Scroll Reveal Section (Winline, Haval, Dota2, Roar Games...) */}
      <TextRevealSection />
    </main>
  );
}
