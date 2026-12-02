import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BOUNCY_SPRING,
  BUTTON_INTERACTION,
  CHIP_INTERACTION,
  ICON_BUTTON_INTERACTION,
} from "../lib/motion";
import { assetUrl } from "../lib/asset";

const NAV_LINKS = [
  { label: "Works", href: "#works" },
  { label: "Approach", href: "#approach" },
  { label: "Practice", href: "#practice" },
  { label: "Contact", href: "#contact" },
];

const MENU_LIST_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.15,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

const MENU_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: -8, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: BOUNCY_SPRING,
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.95,
    transition: { duration: 0.12 },
  },
};

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const headerRef = React.useRef<HTMLElement>(null);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  React.useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-40"
    >
      {/* Seamless feathered backdrop — zero dividing line into the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[#08080B]/78 backdrop-blur-md md:h-28"
        style={{
          maskImage: "linear-gradient(to bottom, black 52%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 52%, transparent 100%)",
        }}
      />
      <div className="relative z-10 mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-6 md:h-20 md:px-10">
        {/* Zone 1: Transparent signature logo */}
        <motion.a
          href="#top"
          aria-label="Rezwanur Rahman Arian — Back to top"
          whileHover={{ scale: 1.05, y: -1 }}
          whileTap={{ scale: 0.94 }}
          transition={BOUNCY_SPRING}
          className="group relative inline-flex h-10 shrink-0 items-center py-1 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961] md:h-11"
        >
          <img
            src={assetUrl("/assets/ariyan-signature-nav.png")}
            alt="Ariyan signature logo"
            draggable={false}
            className="h-full w-auto object-contain transition-opacity duration-200 group-hover:opacity-0"
          />
          <img
            src={assetUrl("/assets/ariyan-signature-gold.png")}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none absolute inset-y-1 left-0 h-[calc(100%-0.5rem)] w-auto object-contain opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
        </motion.a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              {...CHIP_INTERACTION}
              className="group relative py-1 text-[13px] font-medium tracking-[0.02em] text-[#EDE8DF]/75 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#EDE8DF] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#C9A961] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </motion.a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + fluid morphing 3-line hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="#contact"
            {...BUTTON_INTERACTION}
            className="hidden h-10 items-center rounded-full border border-[#C9A961]/50 bg-[#C9A961] px-5 text-xs font-semibold tracking-[0.04em] text-[#08080B] whitespace-nowrap shrink-0 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EDE8DF] md:inline-flex"
          >
            Get in Touch
          </motion.a>

          <motion.button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            {...ICON_BUTTON_INTERACTION}
            className="relative inline-flex h-11 w-11 flex-col items-center justify-center rounded-xl border border-[#EDE8DF]/15 bg-[#0D0D13]/80 text-[#EDE8DF] transition-colors hover:border-[#C9A961]/55 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961] md:hidden"
          >
            <span className="sr-only">{mobileOpen ? "Close" : "Menu"}</span>
            <motion.span
              animate={
                mobileOpen
                  ? { y: 5, rotate: 45, width: 18 }
                  : { y: 0, rotate: 0, width: 18 }
              }
              transition={BOUNCY_SPRING}
              className="block h-[1.5px] rounded-full bg-current will-change-transform"
            />
            <motion.span
              animate={
                mobileOpen
                  ? { opacity: 0, scaleX: 0.2 }
                  : { opacity: 1, scaleX: 1 }
              }
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="my-[4px] block h-[1.5px] w-[14px] rounded-full bg-[#C9A961] will-change-transform"
            />
            <motion.span
              animate={
                mobileOpen
                  ? { y: -5.5, rotate: -45, width: 18 }
                  : { y: 0, rotate: 0, width: 18 }
              }
              transition={BOUNCY_SPRING}
              className="block h-[1.5px] rounded-full bg-current will-change-transform"
            />
          </motion.button>
        </div>
      </div>

      {/* Fluid 2-Stage Mobile Dropdown: Slight Drop -> Emerging Navigation Card */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-dropdown-shell"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.22 } }}
            className="pointer-events-none absolute inset-x-0 top-full z-40 px-4 pt-2 md:hidden"
          >
            <div className="relative mx-auto flex max-w-[1240px] justify-end">
              {/* Stage 1: Initial subtle liquid bead drop */}
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, y: -10, scaleX: 0.6, scaleY: 1.5 }}
                animate={{
                  opacity: [0, 0.95, 0],
                  y: [-8, 6, 12],
                  scaleX: [0.6, 1.15, 1.5],
                  scaleY: [1.5, 0.85, 0.45],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.28,
                  times: [0, 0.42, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none absolute right-5 top-0 h-3 w-3 rounded-full bg-[#C9A961] blur-[1px] will-change-transform"
              />

              {/* Stage 2: Emerging rounded navigation card blooming from the drop */}
              <motion.div
                initial={{
                  opacity: 0,
                  scaleX: 0.18,
                  scaleY: 0.12,
                  y: -12,
                }}
                animate={{
                  opacity: 1,
                  scaleX: 1,
                  scaleY: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scaleX: 0.24,
                  scaleY: 0.14,
                  y: -14,
                  transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
                }}
                transition={{
                  type: "spring",
                  stiffness: 360,
                  damping: 22,
                  mass: 0.78,
                  delay: 0.08,
                }}
                style={{ transformOrigin: "88% 0%" }}
                className="pointer-events-auto w-full max-w-[340px] overflow-hidden rounded-[20px] border border-[#EDE8DF]/14 bg-[#0D0D13]/95 p-5 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.92)] backdrop-blur-xl will-change-transform"
              >
                <motion.nav
                  aria-label="Mobile Navigation"
                  variants={MENU_LIST_VARIANTS}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="flex flex-col gap-1.5"
                >
                  {NAV_LINKS.map((item) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={handleLinkClick}
                      variants={MENU_ITEM_VARIANTS}
                      whileHover={{ x: 4, scale: 1.015 }}
                      whileTap={{ scale: 0.95 }}
                      transition={BOUNCY_SPRING}
                      className="flex min-h-[46px] items-center justify-between rounded-xl px-3.5 text-sm font-medium text-[#EDE8DF]/88 transition-colors hover:bg-white/[0.04] hover:text-[#C9A961] will-change-transform"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#C9A961]/45"
                      />
                    </motion.a>
                  ))}

                  <motion.div
                    variants={MENU_ITEM_VARIANTS}
                    className="pt-2.5"
                  >
                    <motion.a
                      href="#contact"
                      onClick={handleLinkClick}
                      {...BUTTON_INTERACTION}
                      className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#C9A961] px-6 text-xs font-semibold tracking-[0.04em] text-[#08080B] will-change-transform"
                    >
                      Get in Touch
                    </motion.a>
                  </motion.div>
                </motion.nav>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
