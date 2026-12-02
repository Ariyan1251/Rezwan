import type { Transition, Variants } from "motion/react";

/**
 * Shared spring physics tuned for 120Hz+ high-refresh-rate displays.
 * Animations strictly target GPU-composited transforms and opacity.
 */
export const BOUNCY_SPRING: Transition = {
  type: "spring",
  stiffness: 520,
  damping: 17,
  mass: 0.62,
};

export const TACTILE_SPRING: Transition = {
  type: "spring",
  stiffness: 440,
  damping: 22,
  mass: 0.72,
};

export const LIVING_SPRING: Transition = {
  type: "spring",
  stiffness: 240,
  damping: 20,
  mass: 0.85,
};

export const MODAL_SPRING: Transition = {
  type: "spring",
  stiffness: 360,
  damping: 24,
  mass: 0.78,
};

export const BUTTON_INTERACTION = {
  whileHover: { scale: 1.045, y: -2 },
  whileTap: { scale: 0.92, y: 1 },
  transition: BOUNCY_SPRING,
};

export const ICON_BUTTON_INTERACTION = {
  whileHover: { scale: 1.1 },
  whileTap: { scale: 0.88 },
  transition: BOUNCY_SPRING,
};

export const CHIP_INTERACTION = {
  whileHover: { scale: 1.035, y: -1.5 },
  whileTap: { scale: 0.93, y: 0.5 },
  transition: BOUNCY_SPRING,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;

export const TEXT_REVEAL_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: LIVING_SPRING,
  },
};

export const STAGGER_CONTAINER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.04,
    },
  },
};
