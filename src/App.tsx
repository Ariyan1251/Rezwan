import * as React from "react";
import { MotionConfig, motion } from "motion/react";
import { AuroraHero } from "@/components/ui/aurora-hero";
import LightPillar from "@/components/ui/light-pillar";
import { Navbar } from "./components/Navbar";
import { WorksSection } from "./components/WorksSection";
import { PracticeSection } from "./components/PracticeSection";
import { ContactSection } from "./components/ContactSection";
import { WorkModal } from "./components/WorkModal";
import {
  PORTFOLIO_WORKS,
  type PortfolioWork,
  type WorkCategory,
} from "./data/portfolio";
import { BUTTON_INTERACTION } from "./lib/motion";

export default function App() {
  const [activeCategory, setActiveCategory] =
    React.useState<WorkCategory>("All");
  const [selectedWork, setSelectedWork] =
    React.useState<PortfolioWork | null>(null);

  const visibleWorks = React.useMemo(() => {
    if (activeCategory === "All") return PORTFOLIO_WORKS;
    return PORTFOLIO_WORKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleSelectNeighbor = React.useCallback(
    (direction: "prev" | "next") => {
      if (!selectedWork || visibleWorks.length === 0) return;
      const currentIndex = visibleWorks.findIndex(
        (item) => item.id === selectedWork.id
      );
      if (currentIndex === -1) {
        setSelectedWork(visibleWorks[0]);
        return;
      }
      const nextIndex =
        direction === "next"
          ? (currentIndex + 1) % visibleWorks.length
          : (currentIndex - 1 + visibleWorks.length) % visibleWorks.length;
      setSelectedWork(visibleWorks[nextIndex]);
    },
    [selectedWork, visibleWorks]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#08080B] text-[#EDE8DF]">
        <Navbar />

        <main>
          <AuroraHero
            topInset
            align="editorial-split"
            eyebrow="Graphic Designer · Creative Thinker · Visual Storyteller"
            signature={
              <span className="group inline-flex flex-wrap items-baseline justify-start gap-x-[0.26em] gap-y-1">
                <span className="text-[#EDE8DF]/95">Rezwanur</span>
                <span className="relative italic text-[#DFBE6F] [text-shadow:0_0_32px_rgba(201,169,97,0.24)]">
                  Ariyan
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-center bg-[#C9A961]/55 transition-transform duration-300 ease-out group-hover:scale-x-105"
                  />
                </span>
              </span>
            }
            headline="Forging Ineffaceable Visuals"
            description="Crafting bold visual identities, tactile packaging, editorial print, and formal certificates that help brands and institutions leave a lasting impression."
            meta={["Logos & Identity", "Packaging & Labels", "Print · Posters · Certificates"]}
            colors={["#8C2B6E", "#D4AE55", "#298894"]}
            background="#08080B"
            foreground="#EDE8DF"
            accent="#C9A961"
            amplitude={0.72}
            scale={0.16}
            backgroundOverlay={
              <LightPillar
                topColor="#5227FF"
                bottomColor="#621c5f"
                intensity={1}
                glowAmount={0.0025}
                bloom={0.5}
                pillarWidth={3}
                pillarHeight={0.8}
                pillarRotation={47}
                rotationSpeed={0.75}
                interactive
                clickPulse
                intro
                quality="high"
                mixBlendMode="screen"
                twist={0.4}
                detail={5}
                flow={1}
                noiseIntensity={0.35}
                fade={0}
                lightMode={false}
                className="z-[1]"
                style={{ opacity: 0.62 }}
              />
            }
            action={
              <motion.a
                href="#works"
                {...BUTTON_INTERACTION}
                className="inline-flex h-11 items-center rounded-full bg-[#EDE8DF] px-7 font-mono text-[11px] uppercase tracking-[0.18em] text-[#08080B] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
              >
                Explore Works
              </motion.a>
            }
            secondaryAction={
              <motion.a
                href="#contact"
                {...BUTTON_INTERACTION}
                className="inline-flex h-11 items-center rounded-full border border-[#EDE8DF]/25 px-7 font-mono text-[11px] uppercase tracking-[0.18em] text-[#EDE8DF] transition-colors duration-200 hover:bg-white/5 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
              >
                Get in Touch
              </motion.a>
            }
          />

          <WorksSection
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectWork={setSelectedWork}
          />
          <PracticeSection />
        </main>

        <ContactSection />

        <WorkModal
          work={selectedWork}
          onClose={() => setSelectedWork(null)}
          onSelectNeighbor={handleSelectNeighbor}
        />
      </div>
    </MotionConfig>
  );
}
