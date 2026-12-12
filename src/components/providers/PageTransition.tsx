"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { ArchMark } from "@/components/ui/ArchMark";

type TransitionContextValue = { navigate: (href: string, label?: string) => void };

const TransitionContext = createContext<TransitionContextValue | null>(null);

/**
 * Transisi antarhalaman bergaya tirai: tirai menutup, halaman berganti,
 * lalu tirai terangkat. Dilewati bila pengguna memilih gerak dikurangi.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const phase = useRef<"idle" | "covering" | "covered">("idle");
  const safety = useRef<number | undefined>(undefined);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (curtainRef.current) gsap.set(curtainRef.current, { yPercent: 100 });
    return () => window.clearTimeout(safety.current);
  }, []);

  const reveal = useCallback(() => {
    const el = curtainRef.current;
    if (!el) return;
    window.clearTimeout(safety.current);
    gsap.to(el, {
      yPercent: -100,
      duration: 0.95,
      ease: "power4.inOut",
      delay: 0.12,
      onComplete: () => {
        gsap.set(el, { yPercent: 100, visibility: "hidden" });
        phase.current = "idle";
        delete document.documentElement.dataset.curtain;
      },
    });
  }, []);

  const navigate = useCallback(
    (href: string, nextLabel?: string) => {
      const target = href.split("#")[0] || "/";
      const el = curtainRef.current;
      if (target === pathname || prefersReducedMotion() || phase.current !== "idle" || !el) {
        router.push(href);
        return;
      }
      phase.current = "covering";
      // Penanda bagi halaman tujuan bahwa tirai sedang menutup layar.
      document.documentElement.dataset.curtain = "1";
      setLabel(nextLabel ?? "");
      router.prefetch(target);
      gsap.fromTo(
        el,
        { yPercent: 100, visibility: "visible" },
        {
          yPercent: 0,
          duration: 0.75,
          ease: "power4.inOut",
          onComplete: () => {
            phase.current = "covered";
            router.push(href);
            safety.current = window.setTimeout(reveal, 4000);
          },
        },
      );
    },
    [pathname, router, reveal],
  );

  useEffect(() => {
    if (phase.current !== "covered") return;
    const id = requestAnimationFrame(() => reveal());
    return () => cancelAnimationFrame(id);
  }, [pathname, reveal]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{ visibility: "hidden" }}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-night text-white"
      >
        <div className="flex flex-col items-center gap-6">
          <ArchMark className="h-10 w-8 text-orange" />
          <p className="font-display text-display-sm italic">{label}</p>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  /** Nama halaman tujuan, ditampilkan di tirai transisi. */
  label?: string;
  prefetch?: boolean;
};

export function TransitionLink({ href, label, onClick, children, prefetch, ...rest }: TransitionLinkProps) {
  const ctx = useContext(TransitionContext);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || !ctx) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (rest.target && rest.target !== "_self") return;
    if (/^(https?:|mailto:|tel:|#)/.test(href)) return;
    event.preventDefault();
    ctx.navigate(href, label);
  };

  return (
    <Link href={href} prefetch={prefetch} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
