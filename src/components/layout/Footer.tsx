import { nav, site, socials } from "@/content/site";
import { TransitionLink } from "@/components/providers/PageTransition";
import { ArchMark } from "@/components/ui/ArchMark";
import { BackToTop } from "./BackToTop";

export function Footer() {
  return (
    <footer className="relative overflow-clip bg-ink text-white" aria-labelledby="footer-title">
      <div className="container-x grid gap-14 pb-16 pt-24 md:grid-cols-12 md:gap-x-8 lg:gap-x-14 lg:pt-32">
        <div className="md:col-span-4 lg:col-span-5">
          <ArchMark className="h-12 w-9 text-orange" />
          <h2 id="footer-title" className="mt-8 font-display text-display-sm">
            {site.fullName}
          </h2>
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-white/60">
            Media informasi dan dokumentasi perjalanan hidup, pendidikan, organisasi, serta kiprah beliau di
            dunia politik dan parlemen.
          </p>
        </div>

        <nav aria-label="Navigasi kaki halaman" className="md:col-span-3 md:col-start-6 lg:col-start-7">
          <p className="label-mono text-orange">Jelajahi</p>
          <ul className="mt-6 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <TransitionLink href={item.href} label={item.label} className="link-underline pb-0.5 text-white/80 hover:text-white">
                  {item.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4 lg:col-span-3">
          <p className="label-mono text-orange">Media sosial</p>
          <ul className="mt-6 space-y-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-baseline gap-3 text-white/80 hover:text-white"
                >
                  <span className="link-underline pb-0.5">{s.label}</span>
                  <span className="label-mono text-white/55">{s.handle}</span>
                  <span className="sr-only">(membuka tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-white/55">Akun sebagaimana tercantum di profil Fraksi PKS DPR RI.</p>
        </div>
      </div>

      <div className="container-x">
        <div className="hairline" />
        <div className="flex flex-col gap-6 py-8 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl leading-relaxed">
            Disusun dari sumber publik yang dapat diverifikasi. Data diperiksa per {site.updated}.{" "}
            <TransitionLink href="/sumber" label="Sumber" className="link-underline text-white/80">
              Lihat sumber &amp; kredit foto
            </TransitionLink>
            .
          </p>
          <BackToTop />
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[24vw] leading-[0.72] text-white/[0.045]"
      >
        Alhabsyi
      </p>
    </footer>
  );
}
