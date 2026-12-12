import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Habib Aboe Bakar Alhabsyi, S.E. — Profil & Biografi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const root = process.cwd();
const [serif, serifItalic, portrait] = await Promise.all([
  readFile(join(root, "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff")),
  readFile(join(root, "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff")),
  readFile(join(root, "src/assets/photos/potret-2023.png")),
]);
const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;

export default function OpengraphImage() {
  const archW = 330;
  const archH = 560;
  // Potret sedikit lebih besar dari lengkungnya; emblem di dada jatuh di luar tepi bawah gambar.
  const portraitW = archW * 1.22;
  const portraitH = (portraitW * 1305) / 879;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#121110",
          color: "#fdfcfa",
          fontFamily: "Instrument Serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            background: "radial-gradient(circle at 921px 300px, rgba(254,80,0,0.34) 0%, rgba(254,80,0,0) 48%)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 0 72px 80px", width: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, letterSpacing: 5, color: "#fe5000" }}>
            <div style={{ width: 44, height: 1, background: "#fe5000" }} />
            PROFIL &amp; BIOGRAFI
          </div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 64, fontStyle: "italic", color: "#fe5000", lineHeight: 1 }}>Habib</div>
          <div style={{ display: "flex", fontSize: 128, lineHeight: 0.9, letterSpacing: -2 }}>Aboe Bakar</div>
          <div style={{ display: "flex", alignItems: "flex-start", fontSize: 128, lineHeight: 0.98, letterSpacing: -2 }}>
            Alhabsyi
            <span style={{ fontSize: 26, letterSpacing: 4, marginTop: 18, marginLeft: 12, color: "rgba(253,252,250,0.6)" }}>S.E.</span>
          </div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 30, color: "rgba(253,252,250,0.76)" }}>
            Anggota DPR RI dari Kalimantan Selatan sejak 2004
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 96,
            bottom: 0,
            width: archW + 36,
            height: archH + 18,
            borderTopLeftRadius: 9999,
            borderTopRightRadius: 9999,
            border: "1.5px solid rgba(254,80,0,0.9)",
            borderBottom: "none",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 114,
            bottom: 0,
            width: archW,
            height: archH,
            borderTopLeftRadius: archW / 2,
            borderTopRightRadius: archW / 2,
            overflow: "hidden",
            display: "flex",
            background: "linear-gradient(180deg, #fe5000 0%, #c23d00 58%, #121110 100%)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={portraitSrc}
            width={portraitW}
            height={portraitH}
            style={{ position: "absolute", bottom: -88, left: (archW - portraitW) / 2 }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 190,
              background: "linear-gradient(0deg, #121110 0%, rgba(18,17,16,0) 100%)",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
      ],
    },
  );
}
