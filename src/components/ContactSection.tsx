import * as React from "react";
import { ArrowUpRight, Check, Copy, Phone } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  BOUNCY_SPRING,
  BUTTON_INTERACTION,
  CHIP_INTERACTION,
  LIVING_SPRING,
  STAGGER_CONTAINER_VARIANTS,
  TEXT_REVEAL_VARIANTS,
  VIEWPORT_ONCE,
} from "../lib/motion";

export function ContactSection() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("rezwanur.rahman9642@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#EDE8DF]/10 bg-[#08080B] pt-24 pb-12 md:pt-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          {/* Left Column: Direct Invitation */}
          <motion.div
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <motion.p
              variants={TEXT_REVEAL_VARIANTS}
              className="font-mono-tabular text-xs uppercase tracking-[0.22em] text-[#C9A961]"
            >
              Kind Regards · Get in Touch
            </motion.p>
            <motion.h2
              variants={TEXT_REVEAL_VARIANTS}
              whileHover={{ x: 2 }}
              transition={LIVING_SPRING}
              className="font-display mt-3 text-4xl leading-[1.08] tracking-tight text-[#EDE8DF] text-balance sm:text-5xl"
            >
              Always happy to listen and collaborate on your next project.
            </motion.h2>
            <motion.p
              variants={TEXT_REVEAL_VARIANTS}
              className="mt-5 max-w-[46ch] text-sm leading-relaxed text-[#EDE8DF]/75 sm:text-base"
            >
              This is Ariyan—thank you kindly for taking the time to browse this
              archive. Please feel welcome to reach out anytime for brand
              identities, packaging labels, print layouts, posters, or
              certificates.
            </motion.p>

            <motion.div
              variants={TEXT_REVEAL_VARIANTS}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.a
                href="mailto:rezwanur.rahman9642@gmail.com?subject=Let%27s%20Work%20Together&amp;body=Hi%20Arian%2C%20I%27d%20love%20to%20collaborate%20with%20you."
                {...BUTTON_INTERACTION}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#EDE8DF] px-6 text-xs font-semibold tracking-[0.04em] text-[#08080B] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
              >
                <span>Send an Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>

              <motion.a
                href="tel:+8801552349642"
                {...BUTTON_INTERACTION}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#EDE8DF] px-6 text-xs font-semibold tracking-[0.04em] text-[#08080B] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Make a Phone Call</span>
              </motion.a>

              <motion.button
                type="button"
                onClick={handleCopyEmail}
                {...BUTTON_INTERACTION}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#EDE8DF]/20 bg-[#0E0E13] px-5 text-xs font-medium text-[#EDE8DF] transition-colors hover:border-[#C9A961] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.85, y: 3 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.85, y: -3 }}
                      transition={BOUNCY_SPRING}
                      className="inline-flex items-center gap-2"
                    >
                      <Check className="h-3.5 w-3.5 text-[#C9A961]" />
                      <span>Copied rezwanur.rahman9642@gmail.com</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.85, y: 3 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.85, y: -3 }}
                      transition={BOUNCY_SPRING}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="h-3.5 w-3.5 text-[#C9A961]" />
                      <span>rezwanur.rahman9642@gmail.com</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column: Selected Channels */}
          <motion.div
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="space-y-4 border-t border-[#EDE8DF]/10 pt-8 lg:col-span-5 lg:border-t-0 lg:pt-0"
          >
            <motion.p
              variants={TEXT_REVEAL_VARIANTS}
              className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#EDE8DF]/45"
            >
              Connect Elsewhere
            </motion.p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#EDE8DF]/80 sm:flex sm:flex-wrap lg:grid lg:grid-cols-2">
              {[
                { label: "Behance", href: "https://www.behance.net" },
                { label: "Dribbble", href: "https://dribbble.com" },
                { label: "Instagram", href: "https://www.instagram.com" },
                { label: "LinkedIn", href: "https://www.linkedin.com" },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  variants={TEXT_REVEAL_VARIANTS}
                  whileHover={CHIP_INTERACTION.whileHover}
                  whileTap={CHIP_INTERACTION.whileTap}
                  transition={BOUNCY_SPRING}
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#C9A961] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A961]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quiet Minimal Footer */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#EDE8DF]/10 pt-8 text-xs text-[#EDE8DF]/50 sm:flex-row sm:items-center">
          <p className="font-mono-tabular">
            Thank you for visiting · © {new Date().getFullYear()} Rezwanur Rahman Arian.
          </p>
          <motion.a
            href="#top"
            {...CHIP_INTERACTION}
            className="font-mono-tabular transition-colors hover:text-[#C9A961] will-change-transform"
          >
            Back to top
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
