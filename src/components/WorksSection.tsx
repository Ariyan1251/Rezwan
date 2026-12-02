import * as React from "react";
import { motion } from "motion/react";
import { Gallery5, type Gallery5Item } from "@/components/ui/gallery-5";
import {
  PORTFOLIO_WORKS,
  WORK_CATEGORIES,
  type PortfolioWork,
  type WorkCategory,
} from "../data/portfolio";
import {
  BOUNCY_SPRING,
  CHIP_INTERACTION,
  LIVING_SPRING,
  STAGGER_CONTAINER_VARIANTS,
  TEXT_REVEAL_VARIANTS,
  VIEWPORT_ONCE,
} from "../lib/motion";

interface WorksSectionProps {
  activeCategory: WorkCategory;
  onCategoryChange: (category: WorkCategory) => void;
  onSelectWork: (work: PortfolioWork) => void;
}

interface WorkSetMeta {
  number: string;
  category: Exclude<WorkCategory, "All">;
  subtitle: string;
}

const WORK_SETS: WorkSetMeta[] = [
  {
    number: "01",
    category: "Logos & Identity",
    subtitle:
      "Bilingual brand marks, community emblems, and clean stationery thoughtfully tailored for everyday clarity.",
  },
  {
    number: "02",
    category: "Packaging & Labels",
    subtitle:
      "Print-ready wrap layouts, botanical oil labels, skincare mists, and custom collector bottle designs.",
  },
  {
    number: "03",
    category: "Print & Editorial",
    subtitle:
      "School diaries, cherished yearbook spreads, and corporate notepad layouts prepared with care.",
  },
  {
    number: "04",
    category: "Posters & Social",
    subtitle:
      "Campus event visuals, seasonal invitations, memory collages, and social media covers.",
  },
  {
    number: "05",
    category: "Certificates",
    subtitle:
      "Formal diplomas and appreciation certificates respectfully crafted for Newcastle Law Academy.",
  },
];

export function WorksSection({
  activeCategory,
  onCategoryChange,
  onSelectWork,
}: WorksSectionProps) {
  const worksById = React.useMemo(() => {
    const map = new Map<string, PortfolioWork>();
    for (const work of PORTFOLIO_WORKS) {
      map.set(work.id, work);
    }
    return map;
  }, []);

  const worksByCategory = React.useMemo(() => {
    const grouped: Record<Exclude<WorkCategory, "All">, PortfolioWork[]> = {
      "Logos & Identity": [],
      "Packaging & Labels": [],
      "Print & Editorial": [],
      "Posters & Social": [],
      Certificates: [],
    };
    for (const work of PORTFOLIO_WORKS) {
      grouped[work.category].push(work);
    }
    return grouped;
  }, []);

  const categoryCounts = React.useMemo(
    () => ({
      All: PORTFOLIO_WORKS.length,
      "Logos & Identity": worksByCategory["Logos & Identity"].length,
      "Packaging & Labels": worksByCategory["Packaging & Labels"].length,
      "Print & Editorial": worksByCategory["Print & Editorial"].length,
      "Posters & Social": worksByCategory["Posters & Social"].length,
      Certificates: worksByCategory.Certificates.length,
    }),
    [worksByCategory]
  );

  const visibleSets = React.useMemo(() => {
    if (activeCategory === "All") return WORK_SETS;
    return WORK_SETS.filter((set) => set.category === activeCategory);
  }, [activeCategory]);

  const handleSelectGalleryItem = React.useCallback(
    (item: Gallery5Item) => {
      const work = worksById.get(item.id);
      if (work) {
        onSelectWork(work);
      }
    },
    [worksById, onSelectWork]
  );

  return (
    <section
      id="works"
      className="mx-auto max-w-[1240px] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="flex flex-col justify-between gap-8 border-b border-[#EDE8DF]/10 pb-10 lg:flex-row lg:items-end">
        <motion.div
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-xl"
        >
          <motion.p
            variants={TEXT_REVEAL_VARIANTS}
            className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#C9A961]"
          >
            Selected Works &amp; Certificates
          </motion.p>
          <motion.h2
            variants={TEXT_REVEAL_VARIANTS}
            whileHover={{ x: 2 }}
            transition={LIVING_SPRING}
            className="font-display mt-3 text-3xl leading-[1.1] tracking-tight text-[#EDE8DF] text-balance sm:text-5xl"
          >
            Thoughtful visual work made with care and attention to detail.
          </motion.h2>
        </motion.div>

        {/* Interactive Category Filter Controls with sliding spring pill */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={LIVING_SPRING}
          role="tablist"
          aria-label="Filter work sets by category"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#EDE8DF]/10 bg-[#0E0E13] p-1.5"
        >
          {WORK_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <motion.button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onCategoryChange(category)}
                whileHover={CHIP_INTERACTION.whileHover}
                whileTap={CHIP_INTERACTION.whileTap}
                transition={BOUNCY_SPRING}
                className={[
                  "relative inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]",
                  active
                    ? "text-[#08080B]"
                    : "text-[#EDE8DF]/70 hover:text-[#EDE8DF]",
                ].join(" ")}
              >
                {active ? (
                  <motion.span
                    layoutId="worksActiveCategoryPill"
                    transition={BOUNCY_SPRING}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-[#C9A961]"
                  />
                ) : null}
                <span className="relative z-10">{category}</span>
                <span
                  className={[
                    "relative z-10 font-mono-tabular text-[11px]",
                    active ? "text-[#08080B]/70" : "text-[#EDE8DF]/40",
                  ].join(" ")}
                >
                  {categoryCounts[category]}
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Per-Work-Set Draggable Arc Carousels */}
      <div className="mt-14 space-y-20">
        {visibleSets.map((set) => {
          const setWorks = worksByCategory[set.category];
          const galleryItems: Gallery5Item[] = setWorks.map((work) => ({
            id: work.id,
            index: work.index,
            title: work.title,
            caption: work.summary,
            meta: `${work.client} · ${work.year}`,
            image: work.image,
            alt: `${work.title} — ${work.category} for ${work.client}`,
            surface: work.surface,
            fit: work.fit,
          }));

          return (
            <div key={set.category} className="space-y-6">
              <motion.div
                variants={STAGGER_CONTAINER_VARIANTS}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
              >
                <motion.div variants={TEXT_REVEAL_VARIANTS}>
                  <p className="font-mono-tabular text-xs text-[#C9A961]">
                    {set.number}. {set.category} · {setWorks.length} Works
                  </p>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#EDE8DF]/70">
                    {set.subtitle}
                  </p>
                </motion.div>
                <motion.p
                  variants={TEXT_REVEAL_VARIANTS}
                  className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#EDE8DF]/45"
                >
                  Drag to browse or click a piece
                </motion.p>
              </motion.div>

              <Gallery5
                items={galleryItems}
                onSelectItem={handleSelectGalleryItem}
                ariaLabel={`${set.category} draggable print arc carousel`}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
