"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ImageOff } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  BOUNCY_SPRING,
  BUTTON_INTERACTION,
  ICON_BUTTON_INTERACTION,
  LIVING_SPRING,
  VIEWPORT_ONCE,
} from "@/src/lib/motion";

export interface Gallery5Item {
  id: string;
  index: string;
  title: string;
  caption: string;
  meta: string;
  image: string;
  alt: string;
  surface?: "paper" | "dark";
  fit?: "contain" | "cover";
}

export interface Gallery5Props {
  items: Gallery5Item[];
  onSelectItem?: (item: Gallery5Item) => void;
  initialIndex?: number;
  className?: string;
  ariaLabel?: string;
}

const FRICTION = 0.91;
const SNAP_SPRING = 0.16;
const DRAG_SENSITIVITY_PX = 285;
const CLICK_THRESHOLD_PX = 7;

function getCardSpacingForWidth(w: number): number {
  if (w < 640) return 236;
  if (w < 1024) return 274;
  return 308;
}

export function Gallery5({
  items,
  onSelectItem,
  initialIndex,
  className,
  ariaLabel = "Draggable arc carousel",
}: Gallery5Props) {
  const count = items.length;
  const maxIndex = Math.max(0, count - 1);
  const defaultIndex = React.useMemo(() => {
    if (typeof initialIndex === "number") {
      return Math.max(0, Math.min(maxIndex, initialIndex));
    }
    return Math.min(2, Math.floor(maxIndex / 2));
  }, [initialIndex, maxIndex]);

  const [activeIndex, setActiveIndex] = React.useState<number>(defaultIndex);
  const [isDragging, setIsDragging] = React.useState(false);
  const [imgErrors, setImgErrors] = React.useState<Record<string, boolean>>({});

  const stageRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const posRef = React.useRef<number>(defaultIndex);
  const activeIndexRef = React.useRef<number>(defaultIndex);
  const cardSpacingRef = React.useRef<number>(
    typeof window !== "undefined" ? getCardSpacingForWidth(window.innerWidth) : 296
  );
  const targetRef = React.useRef<number | null>(defaultIndex);
  const velocityRef = React.useRef<number>(0);
  const draggingRef = React.useRef<boolean>(false);
  const dragMovedPxRef = React.useRef<number>(0);
  const lastXRef = React.useRef<number>(0);
  const lastTimeRef = React.useRef<number>(0);
  const lastTickRef = React.useRef<number>(0);
  const rafRef = React.useRef<number | null>(null);
  const dragRafRef = React.useRef<number | null>(null);
  const reducedMotionRef = React.useRef<boolean>(false);
  const mountedRef = React.useRef<boolean>(true);

  const applyCardTransforms = React.useCallback(
    (pos: number) => {
      const spacing = cardSpacingRef.current;
      const nodes = cardRefs.current;
      for (let idx = 0; idx < count; idx++) {
        const el = nodes[idx];
        if (!el) continue;

        const offset = idx - pos;
        const absOffset = Math.abs(offset);

        const x = offset * spacing;
        const y = Math.pow(absOffset, 1.65) * 19 - 14;
        const rotateDeg = offset * 4.6;
        const scale = Math.max(0.74, 1 - absOffset * 0.085);
        const opacity =
          absOffset > 3.4 ? 0 : Math.max(0, 1 - Math.max(0, absOffset - 2.1) * 0.6);
        const zIndex = Math.max(1, 35 - Math.round(absOffset * 8));

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotateDeg.toFixed(3)}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(4);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = absOffset > 3.2 ? "none" : "auto";
      }

      const nextActive = Math.max(0, Math.min(maxIndex, Math.round(pos)));
      if (nextActive !== activeIndexRef.current) {
        activeIndexRef.current = nextActive;
        setActiveIndex(nextActive);
      }
    },
    [count, maxIndex]
  );

  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (dragRafRef.current !== null) {
        window.cancelAnimationFrame(dragRafRef.current);
      }
    };
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  React.useEffect(() => {
    const updateSpacing = () => {
      cardSpacingRef.current = getCardSpacingForWidth(window.innerWidth);
      applyCardTransforms(posRef.current);
    };
    updateSpacing();
    window.addEventListener("resize", updateSpacing, { passive: true });
    return () => window.removeEventListener("resize", updateSpacing);
  }, [applyCardTransforms]);

  // Delta-time normalized high-refresh animation loop (60Hz–240Hz+) that mutates
  // GPU transforms directly without per-frame React reconciliation.
  const startLoop = React.useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = (now: number) => {
      if (!mountedRef.current) {
        rafRef.current = null;
        return;
      }

      if (draggingRef.current) {
        lastTickRef.current = now;
        rafRef.current = null;
        return;
      }

      const prev = lastTickRef.current || now;
      lastTickRef.current = now;
      // Normalize physics to 60Hz baseline so 60Hz/90Hz/120Hz/144Hz/240Hz displays
      // feel identical in timing while rendering every single display refresh frame.
      const dtMs = Math.min(48, Math.max(1, now - prev));
      const dtScale = dtMs / 16.6667;

      let pos = posRef.current;
      let vel = velocityRef.current;
      const explicitTarget = targetRef.current;
      let settled = false;

      if (explicitTarget !== null) {
        if (reducedMotionRef.current) {
          pos = explicitTarget;
          vel = 0;
          settled = true;
        } else {
          const diff = explicitTarget - pos;
          const alpha = 1 - Math.pow(1 - SNAP_SPRING, dtScale);
          pos += diff * alpha;
          vel = 0;
          if (Math.abs(diff) < 0.0005) {
            pos = explicitTarget;
            settled = true;
          }
        }
      } else {
        pos += vel * dtScale;
        vel *= Math.pow(FRICTION, dtScale);

        const edgeAlpha = 1 - Math.pow(1 - 0.25, dtScale);
        const edgeDamp = Math.pow(0.6, dtScale);
        if (pos < 0) {
          pos += (0 - pos) * edgeAlpha;
          vel *= edgeDamp;
        } else if (pos > maxIndex) {
          pos += (maxIndex - pos) * edgeAlpha;
          vel *= edgeDamp;
        }

        if (Math.abs(vel) < 0.012) {
          const snapped = Math.max(0, Math.min(maxIndex, Math.round(pos)));
          targetRef.current = snapped;
          vel = 0;
        }
      }

      if (
        Math.abs(pos - posRef.current) > 0.0001 ||
        vel !== velocityRef.current ||
        settled
      ) {
        posRef.current = pos;
        velocityRef.current = vel;
        applyCardTransforms(pos);
      }

      if (settled) {
        rafRef.current = null;
        lastTickRef.current = 0;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    lastTickRef.current = 0;
    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyCardTransforms, maxIndex]);

  // Keep bounds valid when items list changes
  React.useEffect(() => {
    const clamped = Math.max(0, Math.min(maxIndex, defaultIndex));
    posRef.current = clamped;
    targetRef.current = clamped;
    velocityRef.current = 0;
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);
    applyCardTransforms(clamped);
  }, [applyCardTransforms, defaultIndex, maxIndex]);

  const snapTo = React.useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(maxIndex, index));
      velocityRef.current = 0;
      targetRef.current = clamped;
      if (reducedMotionRef.current) {
        posRef.current = clamped;
        applyCardTransforms(clamped);
        return;
      }
      startLoop();
    },
    [applyCardTransforms, maxIndex, startLoop]
  );

  React.useEffect(() => {
    const scheduleDragPaint = () => {
      if (dragRafRef.current !== null) return;
      dragRafRef.current = window.requestAnimationFrame(() => {
        dragRafRef.current = null;
        if (!mountedRef.current) return;
        applyCardTransforms(posRef.current);
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const samples = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      const events = samples.length > 0 ? samples : [e];

      for (const sample of events) {
        const now = sample.timeStamp || performance.now();
        const dx = sample.clientX - lastXRef.current;
        const dt = Math.max(2, now - lastTimeRef.current);
        dragMovedPxRef.current += Math.abs(dx);

        let deltaPos = -dx / DRAG_SENSITIVITY_PX;
        const current = posRef.current;
        if ((current < 0 && deltaPos < 0) || (current > maxIndex && deltaPos > 0)) {
          deltaPos *= 0.35;
        }

        const nextPos = current + deltaPos;
        const instantVel = (deltaPos / dt) * 16.6667;
        velocityRef.current = velocityRef.current * 0.42 + instantVel * 0.58;
        posRef.current = nextPos;
        targetRef.current = null;
        lastXRef.current = sample.clientX;
        lastTimeRef.current = now;
      }

      scheduleDragPaint();
    };

    const handlePointerUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = false;
      setIsDragging(false);
      if (dragRafRef.current !== null) {
        window.cancelAnimationFrame(dragRafRef.current);
        dragRafRef.current = null;
      }
      applyCardTransforms(posRef.current);

      const clampedVel = Math.max(-0.42, Math.min(0.42, velocityRef.current));
      velocityRef.current = clampedVel;
      if (Math.abs(clampedVel) < 0.015) {
        targetRef.current = Math.max(
          0,
          Math.min(maxIndex, Math.round(posRef.current))
        );
      } else {
        targetRef.current = null;
      }
      startLoop();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [applyCardTransforms, maxIndex, startLoop]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    draggingRef.current = true;
    dragMovedPxRef.current = 0;
    lastXRef.current = e.clientX;
    lastTimeRef.current = e.timeStamp || performance.now();
    velocityRef.current = 0;
    targetRef.current = null;
    setIsDragging(true);
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const active = Math.max(0, Math.min(maxIndex, Math.round(posRef.current)));
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      snapTo(active - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      snapTo(active + 1);
    } else if (e.key === "Enter" || e.key === " ") {
      if (onSelectItem && items[active]) {
        e.preventDefault();
        onSelectItem(items[active]);
      }
    }
  };

  const handleCardClick = (item: Gallery5Item, index: number) => {
    if (dragMovedPxRef.current > CLICK_THRESHOLD_PX) return;
    const distance = Math.abs(index - posRef.current);
    if (distance > 0.35) {
      snapTo(index);
      return;
    }
    onSelectItem?.(item);
  };

  if (count === 0) return null;

  const activeItem = items[activeIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={LIVING_SPRING}
      className={cn(
        "relative select-none rounded-2xl border border-[#EDE8DF]/10 bg-[#0B0B10]",
        className
      )}
    >
      {/* Curved Arc Track */}
      <div
        ref={stageRef}
        role="region"
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onPointerDown={handleStagePointerDown}
        onKeyDown={handleStageKeyDown}
        style={{ touchAction: "pan-y" }}
        className={cn(
          "relative h-[320px] w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961] sm:h-[380px] md:h-[410px]",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        {/* Subtle edge vignette masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-40 w-12 bg-gradient-to-r from-[#0B0B10] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-40 w-12 bg-gradient-to-l from-[#0B0B10] to-transparent sm:w-24"
        />

        <div className="relative flex h-full w-full items-center justify-center">
          {items.map((item, idx) => {
            const offset = idx - defaultIndex;
            const absOffset = Math.abs(offset);
            const spacing = cardSpacingRef.current;

            const x = offset * spacing;
            const y = Math.pow(absOffset, 1.65) * 19 - 14;
            const rotateDeg = offset * 4.6;
            const scale = Math.max(0.74, 1 - absOffset * 0.085);
            const opacity =
              absOffset > 3.4 ? 0 : Math.max(0, 1 - Math.max(0, absOffset - 2.1) * 0.6);
            const zIndex = Math.max(1, 35 - Math.round(absOffset * 8));
            const isCenter = idx === activeIndex;

            const surfaceClass =
              item.surface === "paper" ? "bg-[#F4F1EA]" : "bg-[#121218]";
            const imgClass =
              item.fit === "cover"
                ? "h-full w-full object-cover"
                : "h-full w-full object-contain p-3 sm:p-4";

            return (
              <div
                key={item.id}
                ref={(node) => {
                  cardRefs.current[idx] = node;
                }}
                style={{
                  transform: `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotateDeg.toFixed(3)}deg) scale(${scale.toFixed(4)})`,
                  opacity,
                  zIndex,
                  willChange: "transform, opacity",
                  pointerEvents: absOffset > 3.2 ? "none" : "auto",
                }}
                className="absolute top-1/2 left-1/2 -ml-[118px] -mt-[100px] w-[236px] sm:-ml-[144px] sm:-mt-[120px] sm:w-[288px] md:-ml-[160px] md:-mt-[132px] md:w-[320px]"
              >
                <motion.button
                  type="button"
                  onClick={() => handleCardClick(item, idx)}
                  whileHover={
                    isDragging
                      ? undefined
                      : {
                          scale: isCenter ? 1.035 : 1.02,
                          y: isCenter ? -6 : -3,
                        }
                  }
                  whileTap={{ scale: 0.94, y: 1 }}
                  transition={BOUNCY_SPRING}
                  aria-label={`${item.title} — ${
                    isCenter ? "Open case study" : "Center print in arc"
                  }`}
                  className={cn(
                    "group relative block w-full overflow-hidden rounded-2xl border bg-[#0E0E13] text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]",
                    isCenter
                      ? "border-[#C9A961]/65 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)]"
                      : "border-[#EDE8DF]/12 opacity-90 hover:border-[#EDE8DF]/35"
                  )}
                >
                  <div
                    className={cn(
                      "relative aspect-[4/3] w-full overflow-hidden",
                      surfaceClass
                    )}
                  >
                    {imgErrors[item.id] ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#14141B] p-5 text-center">
                        <ImageOff className="h-5 w-5 text-[#C9A961]/70" />
                        <p className="font-display text-base text-[#EDE8DF]">
                          {item.title}
                        </p>
                      </div>
                    ) : (
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className={cn(
                          imgClass,
                          "transition-transform duration-300 ease-out will-change-transform",
                          isCenter ? "group-hover:scale-[1.03]" : ""
                        )}
                      />
                    )}
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Snapped Active Print Caption & Controls */}
      <div className="flex flex-col justify-between gap-5 border-t border-[#EDE8DF]/10 bg-[#0E0E13]/85 px-6 py-5 sm:flex-row sm:items-center md:px-8">
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0, y: 10, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 22,
            mass: 0.65,
          }}
          className="min-w-0 flex-1"
        >
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#C9A961]">
            {activeItem.index} · {activeItem.meta}
          </p>
          <h4 className="font-display mt-1 truncate text-xl text-[#EDE8DF] sm:text-2xl">
            {activeItem.title}
          </h4>
          <p className="mt-1 line-clamp-1 text-sm text-[#EDE8DF]/65">
            {activeItem.caption}
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="mr-1 font-mono-tabular text-xs text-[#EDE8DF]/45">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </div>

          <motion.button
            type="button"
            onClick={() => snapTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous print in set"
            whileHover={activeIndex === 0 ? undefined : ICON_BUTTON_INTERACTION.whileHover}
            whileTap={activeIndex === 0 ? undefined : ICON_BUTTON_INTERACTION.whileTap}
            transition={BOUNCY_SPRING}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE8DF]/15 text-[#EDE8DF]/80 transition-colors hover:border-[#C9A961] hover:text-[#EDE8DF] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
          >
            <ArrowLeft className="h-4 w-4" />
          </motion.button>

          <motion.button
            type="button"
            onClick={() => snapTo(activeIndex + 1)}
            disabled={activeIndex === maxIndex}
            aria-label="Next print in set"
            whileHover={
              activeIndex === maxIndex ? undefined : ICON_BUTTON_INTERACTION.whileHover
            }
            whileTap={
              activeIndex === maxIndex ? undefined : ICON_BUTTON_INTERACTION.whileTap
            }
            transition={BOUNCY_SPRING}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EDE8DF]/15 text-[#EDE8DF]/80 transition-colors hover:border-[#C9A961] hover:text-[#EDE8DF] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
          >
            <ArrowRight className="h-4 w-4" />
          </motion.button>

          {onSelectItem ? (
            <motion.button
              type="button"
              onClick={() => onSelectItem(activeItem)}
              whileHover={BUTTON_INTERACTION.whileHover}
              whileTap={BUTTON_INTERACTION.whileTap}
              transition={BOUNCY_SPRING}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#EDE8DF] px-5 text-xs font-semibold tracking-[0.04em] text-[#08080B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C9A961] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.button>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

export default Gallery5;
