import { noteNumber } from "@/content/biography";

/** Nomor catatan kaki yang menaut ke daftar Catatan di akhir halaman. */
export function Cite({ ids }: { ids: string[] }) {
  return (
    <sup className="ml-0.5 whitespace-nowrap font-mono text-[0.62em] font-medium text-orange-deep">
      {[...ids].sort((a, b) => noteNumber(a) - noteNumber(b)).map((id, i) => {
        const n = noteNumber(id);
        return (
          <span key={id}>
            {i > 0 && <span aria-hidden="true">,</span>}
            <a href={`#catatan-${id}`} className="px-px hover:underline" aria-label={`Catatan ${n}`}>
              {n}
            </a>
          </span>
        );
      })}
    </sup>
  );
}
