import { cn } from "@/lib/cn";

type Line = { text: string; x: number; y: number; anchor?: "start" | "middle" | "end"; size?: number };

/**
 * Nama sebagai SVG supaya hurufnya selalu membentang selebar `--name-w` dan garis
 * luarnya bisa digambar. Ukuran `viewBox` mengikuti lebar teks Instrument Serif 100 px.
 * Rasio tiap susunan dipakai juga oleh `--chin` di globals.css.
 */
const arrangements: { className: string; viewBox: string; name: Line[]; small: Line[] }[] = [
  {
    // Layar lebar: satu baris penuh.
    className: "block tall:hidden",
    viewBox: "0 0 664 128",
    name: [{ text: "Aboe Bakar Alhabsyi", x: 4, y: 104 }],
    small: [
      { text: "Habib", x: 7, y: 23, size: 27 },
      { text: "S.E.", x: 658, y: 23, size: 17, anchor: "end" },
    ],
  },
  {
    // Layar tinggi: dua baris bertumpuk.
    className: "hidden tall:block",
    viewBox: "0 0 374 212",
    name: [
      { text: "Aboe Bakar", x: 187, y: 104, anchor: "middle" },
      { text: "Alhabsyi", x: 187, y: 188, anchor: "middle" },
    ],
    small: [
      { text: "Habib", x: 1, y: 22, size: 24 },
      { text: "S.E.", x: 366, y: 188, size: 22, anchor: "end" },
    ],
  },
];

export function NameArt() {
  return (
    <span data-depth="name" aria-hidden="true" className="block select-none">
      {arrangements.map(({ className, viewBox, name, small }) => (
        <span key={viewBox} className={cn("relative", className)}>
          <span data-depth="outline" className="block">
            <svg data-hero data-outline viewBox={viewBox} className="hero-outline block w-full overflow-visible font-display text-white">
              {name.map((line) => (
                <text
                  key={line.text}
                  x={line.x}
                  y={line.y}
                  textAnchor={line.anchor}
                  fontSize={100}
                  letterSpacing={-2}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={0.5}
                >
                  {line.text}
                </text>
              ))}
            </svg>
          </span>
          <span data-depth="fill" className="absolute inset-0 block">
            <svg data-hero data-fill viewBox={viewBox} className="hero-wipe block w-full overflow-visible font-display">
              <g className="fill-white">
                {name.map((line) => (
                  <text key={line.text} x={line.x} y={line.y} textAnchor={line.anchor} fontSize={100} letterSpacing={-2}>
                    {line.text}
                  </text>
                ))}
              </g>
              <g>
                {small.map((line) => (
                  <text
                    key={line.text}
                    // Gelar jatuh di atas pijar oranye, jadi putih; sapaan ada di sisi gelap.
                    className={line.text === "Habib" ? "fill-orange" : "fill-white/85"}
                    x={line.x}
                    y={line.y}
                    textAnchor={line.anchor}
                    fontSize={line.size}
                    fontStyle={line.text === "Habib" ? "italic" : undefined}
                  >
                    {line.text}
                  </text>
                ))}
              </g>
            </svg>
          </span>
        </span>
      ))}
    </span>
  );
}
