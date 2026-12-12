"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, socials } from "@/content/site";
import { TransitionLink } from "@/components/providers/PageTransition";

const curtain = [0.76, 0, 0.24, 1] as const;
const cine = [0.16, 1, 0.3, 1] as const;

type Props = {
  open: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  pathname: string;
};

export function MobileMenu({ open, onClose, returnFocusRef, pathname }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = returnFocusRef.current;
    const firstLink = panel?.querySelector<HTMLElement>("a");
    const focusTimer = window.setTimeout(() => firstLink?.focus(), 350);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusables = [toggle, ...Array.from(panel.querySelectorAll<HTMLElement>("a"))].filter(Boolean) as HTMLElement[];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="menu-seluler"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className="fixed inset-0 z-40 flex flex-col bg-ink text-white lg:hidden"
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.85, ease: curtain }}
        >
          <nav aria-label="Navigasi seluler" className="container-x flex flex-1 flex-col justify-center pt-24">
            <ul className="flex flex-col gap-1">
              {nav.map((item, i) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.9, ease: cine, delay: 0.18 + i * 0.06 }}
                    >
                      <TransitionLink
                        href={item.href}
                        label={item.label}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-2"
                      >
                        <span className="label-mono w-8 text-orange">{String(i + 1).padStart(2, "0")}</span>
                        <span className="font-display text-[clamp(2.6rem,11vw,4.5rem)] leading-none transition-colors group-aria-[current=page]:italic group-aria-[current=page]:text-orange">
                          {item.label}
                        </span>
                      </TransitionLink>
                    </motion.div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <motion.div
            className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="label-mono text-white/50">Media sosial</p>
            <ul className="flex gap-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="label-mono link-underline pb-0.5">
                    {s.label}
                    <span className="sr-only"> {s.handle} (membuka tab baru)</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
