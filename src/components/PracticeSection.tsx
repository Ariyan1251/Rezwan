import * as React from "react";
import { motion } from "motion/react";
import {
  PRACTICE_PILLARS,
  STUDIO_ATELIER_IMAGE,
  STUDIO_METRICS,
} from "../data/portfolio";
import {
  BOUNCY_SPRING,
  LIVING_SPRING,
  STAGGER_CONTAINER_VARIANTS,
  TACTILE_SPRING,
  TEXT_REVEAL_VARIANTS,
  VIEWPORT_ONCE,
} from "../lib/motion";

const MARQUEE_ITEMS = [
  "Logos & Identity",
  "Packaging & Labels",
  "Print & Editorial",
  "Posters & Social",
  "Certificates",
  "Bengali & Latin Typography",
];

export function PracticeSection() {
  const [imgError, setImgError] = React.useState(false);

  return (
    <>
      {/* Subtle Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#EDE8DF]/10 bg-[#0B0B0F] py-4"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono-tabular text-xs uppercase tracking-[0.24em] text-[#EDE8DF]/45">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (label, idx) => (
              <React.Fragment key={`${label}-${idx}`}>
                <span>{label}</span>
                <span className="text-[#C9A961]">·</span>
              </React.Fragment>
            )
          )}
        </div>
      </div>

      {/* Approach & Studio Split */}
      <section
        id="approach"
        className="mx-auto max-w-[1240px] px-6 py-24 md:px-10 md:py-32"
      >
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Manifesto & Practice Disciplines */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <motion.div
              variants={STAGGER_CONTAINER_VARIANTS}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <motion.p
                variants={TEXT_REVEAL_VARIANTS}
                className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#C9A961]"
              >
                Approach &amp; Collaboration
              </motion.p>
              <motion.h2
                variants={TEXT_REVEAL_VARIANTS}
                whileHover={{ x: 2 }}
                transition={LIVING_SPRING}
                className="font-display mt-3 text-3xl leading-[1.12] tracking-tight text-[#EDE8DF] text-balance sm:text-5xl"
              >
                Good design begins with listening carefully to your story.
              </motion.h2>
              <motion.p
                variants={TEXT_REVEAL_VARIANTS}
                className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#EDE8DF]/75"
              >
                This is Ariyan, a graphic designer and visual storyteller who
                genuinely appreciates helping brands, student communities, and
                institutions express who they are with warmth and clarity. Every
                project is approached with patience, open listening, and gentle
                care—from custom lettering and tactile packaging to thoughtful
                editorial print and event visuals.
              </motion.p>
            </motion.div>

            <motion.div
              id="practice"
              variants={STAGGER_CONTAINER_VARIANTS}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="mt-12 border-t border-[#EDE8DF]/12"
            >
              {PRACTICE_PILLARS.map((pillar) => (
                <motion.div
                  key={pillar.number}
                  variants={TEXT_REVEAL_VARIANTS}
                  whileHover={{ x: 6 }}
                  whileTap={{ scale: 0.99 }}
                  transition={TACTILE_SPRING}
                  className="group grid grid-cols-1 gap-3 border-b border-[#EDE8DF]/12 py-6 transition-colors hover:border-[#C9A961]/40 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="font-mono-tabular text-xs text-[#C9A961] transition-transform duration-200 group-hover:scale-110 sm:col-span-1 sm:pt-1">
                    {pillar.number}.
                  </div>
                  <div className="sm:col-span-11">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <h3 className="font-display text-xl text-[#EDE8DF] transition-colors group-hover:text-[#C9A961]">
                        {pillar.title}
                      </h3>
                      <span className="font-mono-tabular text-[11px] text-[#EDE8DF]/45">
                        {pillar.deliverables}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#EDE8DF]/70">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Full-height Studio Atelier Image */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={LIVING_SPRING}
            className="lg:col-span-5"
          >
            <motion.div
              whileHover={{ scale: 1.015, y: -4 }}
              whileTap={{ scale: 0.985 }}
              transition={BOUNCY_SPRING}
              className="group h-full min-h-[420px] overflow-hidden rounded-2xl border border-[#EDE8DF]/10 bg-[#0E0E13] transition-colors hover:border-[#C9A961]/35 will-change-transform"
            >
              {imgError ? (
                <div className="flex h-full min-h-[420px] flex-col justify-end bg-[#111116] p-8">
                  <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#C9A961]">
                    Workspace · Dhaka
                  </p>
                  <p className="font-display mt-2 text-2xl text-[#EDE8DF]">
                    This is Ariyan · Design Archive
                  </p>
                </div>
              ) : (
                <img
                  src={STUDIO_ATELIER_IMAGE}
                  alt="Rezwanur Rahman Arian graphic design studio desk with typography proofs, Pantone swatch deck, and design monographs"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] will-change-transform"
                />
              )}
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Studio Proof Strip below the Split */}
        <motion.div
          variants={STAGGER_CONTAINER_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-[#EDE8DF]/10 pt-10 md:grid-cols-4"
        >
          {STUDIO_METRICS.map((metric) => (
            <motion.div
              key={metric.label}
              variants={TEXT_REVEAL_VARIANTS}
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={BOUNCY_SPRING}
              className="cursor-default space-y-1 rounded-xl p-2 -m-2 transition-colors hover:bg-white/[0.025] will-change-transform"
            >
              <p className="font-display font-mono-tabular text-3xl text-[#EDE8DF] sm:text-4xl">
                {metric.value}
              </p>
              <p className="text-sm font-medium text-[#EDE8DF]/85">
                {metric.label}
              </p>
              <p className="font-mono-tabular text-xs text-[#EDE8DF]/45">
                {metric.context}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
}
