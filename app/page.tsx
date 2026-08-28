import React from "react";
import PortfolioHero from "@/components/ui/portfolio-hero";
import { Achievements } from "@/components/sections/Achievements";
import { Toolbox } from "@/components/sections/Toolbox";
import { PhotoGallery } from "@/components/sections/PhotoGallery";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300">
      {/* Interactive Portfolio Hero with Drawer & Theme Toggle */}
      <PortfolioHero />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Achievements />
        <Toolbox />
        <PhotoGallery />
        <About />
        <Contact />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
