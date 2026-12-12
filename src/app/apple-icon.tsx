import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const mark = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" stroke="#c2a26a" stroke-width="3" stroke-linecap="round"><path d="M17 53V30a15 15 0 0 1 30 0v23"/><path d="M24.5 53V31a7.5 7.5 0 0 1 15 0v22"/><path d="M32 8.5v5"/></g></svg>`,
);

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0b1220" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/svg+xml,${mark}`} width={150} height={150} />
      </div>
    ),
    size,
  );
}
