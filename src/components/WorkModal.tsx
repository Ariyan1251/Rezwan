import * as React from "react";
import { ArrowLeft, ArrowRight, ImageOff, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { PortfolioWork } from "../data/portfolio";
import {
  BOUNCY_SPRING,
  ICON_BUTTON_INTERACTION,
  MODAL_SPRING,
} from "../lib/motion";

interface WorkModalProps {
  work: PortfolioWork | null;
  onClose: () => void;
  onSelectNeighbor: (direction: "prev" | "next") => void;
}

export function WorkModal({
  work,
  onClose,
  onSelectNeighbor,
}: WorkModalProps) {
  const [imgError, setImgError] = React.useState(false);

  React.useEffect(() => {
    setImgError(false);
  }, [work?.id]);

  React.useEffect(() => {
    if (!work) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onSelectNeighbor("prev");
      if (e.key === "ArrowRight") onSelectNeighbor("next");
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [work, onClose, onSelectNeighbor]);

  return (
    <AnimatePresence>
      {work ? (
        <motion.div
          key="work-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={onClose}
        >
          <motion.div
            key="work-modal-dialog"
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={MODAL_SPRING}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#EDE8DF]/15 bg-[#0D0D12] text-[#EDE8DF] will-change-transform"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Controls */}
            <div className="flex items-center justify-between border-b border-[#EDE8DF]/10 px-6 py-4">
              <div className="flex items-center gap-2 font-mono-tabular text-xs text-[#EDE8DF]/65">
                <span className="text-[#C9A961]">{work.index}</span>
                <span aria-hidden="true">·</span>
                <span>{work.category}</span>
                <span aria-hidden="true">·</span>
                <span>{work.year}</span>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  onClick={() => onSelectNeighbor("prev")}
                  aria-label="Previous project"
                  {...ICON_BUTTON_INTERACTION}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE8DF]/15 text-[#EDE8DF]/80 transition-colors hover:border-[#C9A961] hover:text-[#EDE8DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => onSelectNeighbor("next")}
                  aria-label="Next project"
                  {...ICON_BUTTON_INTERACTION}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE8DF]/15 text-[#EDE8DF]/80 transition-colors hover:border-[#C9A961] hover:text-[#EDE8DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  {...ICON_BUTTON_INTERACTION}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE8DF] text-[#08080B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* Modal Body */}
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={MODAL_SPRING}
              className="grid overflow-y-auto lg:grid-cols-12"
            >
              <div
                className={`flex items-center justify-center ${
                  work.surface === "paper" ? "bg-[#F4F1EA]" : "bg-[#08080B]"
                } lg:col-span-7`}
              >
                <div className="flex aspect-[4/3] max-h-[72vh] w-full items-center justify-center overflow-hidden p-4 sm:p-6">
                  {imgError ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl bg-[#111116] p-8 text-center">
                      <ImageOff className="h-6 w-6 text-[#C9A961]" />
                      <p className="font-display text-2xl text-[#EDE8DF]">
                        {work.title}
                      </p>
                      <p className="font-mono-tabular text-xs text-[#EDE8DF]/55">
                        {work.client}
                      </p>
                    </div>
                  ) : (
                    <motion.img
                      src={work.image}
                      alt={`${work.title} — ${work.category} showcase by Rezwanur Rahman Arian`}
                      onError={() => setImgError(true)}
                      whileHover={{ scale: 1.02 }}
                      transition={BOUNCY_SPRING}
                      className="max-h-full max-w-full object-contain will-change-transform"
                    />
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
                <div className="space-y-5">
                  <div>
                    <p className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#C9A961]">
                      {work.client} · {work.location}
                    </p>
                    <h3
                      id="work-modal-title"
                      className="font-display mt-2 text-3xl leading-tight text-[#EDE8DF] sm:text-4xl"
                    >
                      {work.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#EDE8DF]/75">
                      {work.summary}
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-[#EDE8DF]/10 pt-5 text-sm leading-relaxed">
                    <div>
                      <h4 className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#EDE8DF]/50">
                        The Challenge
                      </h4>
                      <p className="mt-1.5 text-[#EDE8DF]/85">{work.challenge}</p>
                    </div>

                    <div>
                      <h4 className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#EDE8DF]/50">
                        Visual Direction
                      </h4>
                      <p className="mt-1.5 text-[#EDE8DF]/85">{work.solution}</p>
                    </div>

                    <div>
                      <h4 className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#EDE8DF]/50">
                        Outcome
                      </h4>
                      <p className="mt-1.5 font-medium text-[#C9A961]">
                        {work.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#EDE8DF]/10 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="font-mono-tabular text-xs text-[#EDE8DF]/60">
                      {work.deliverables.join(" · ")}
                    </p>

                    <div className="flex items-center gap-2" aria-label="Color palette">
                      {work.palette.map((hex) => (
                        <motion.span
                          key={hex}
                          title={hex}
                          whileHover={{ scale: 1.35, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          transition={BOUNCY_SPRING}
                          className="h-4 w-4 cursor-pointer rounded-full border border-[#EDE8DF]/25 will-change-transform"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
