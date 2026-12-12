import { TransitionLink } from "@/components/providers/PageTransition";
import { cn } from "@/lib/cn";

type Props = {
  href: string;
  label?: string;
  children: React.ReactNode;
  className?: string;
};

/** Tautan teks dengan panah yang bergeser halus saat hover. */
export function ArrowLink({ href, label, children, className }: Props) {
  return (
    <TransitionLink href={href} label={label} className={cn("group inline-flex items-center gap-3", className)}>
      <span className="link-underline pb-0.5">{children}</span>
      <span aria-hidden="true" className="relative inline-flex h-4 w-6 overflow-hidden">
        <span className="absolute inset-0 transition-transform duration-500 ease-cine group-hover:translate-x-full">→</span>
        <span className="absolute inset-0 -translate-x-full transition-transform duration-500 ease-cine group-hover:translate-x-0">→</span>
      </span>
    </TransitionLink>
  );
}
