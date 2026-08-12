import HeroScrollSection from "@/components/HeroScrollSection";
import FeaturedProjectsSection from "@/components/FeaturedProjectsSection";
import TextRevealSection from "@/components/TextRevealSection";
import ExpandingFooterSection from "@/components/ExpandingFooterSection";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="w-full bg-[#080808] text-white min-h-screen">
        {/* GSAP Pinned Hero & Scroll Video Section */}
        <HeroScrollSection />

        {/* 4 Epic Featured Projects Section with GSAP 3D Animations & Case Study Modals */}
        <FeaturedProjectsSection />

        {/* Word-by-Word Blur Scroll Reveal Section */}
        <TextRevealSection />

        {/* Expanding Black Pill Card -> Fullscreen Footer Section */}
        <ExpandingFooterSection />
      </main>
    </SmoothScroll>
  );
}
