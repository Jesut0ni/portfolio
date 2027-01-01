import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

export const alt = "Jesutoni Omiye, Product Manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [portrait, bold, medium] = await Promise.all([
    readFile(join(process.cwd(), "public", "portrait.jpg"), "base64"),
    readFile(join(process.cwd(), "assets", "Poppins-Bold.ttf")),
    readFile(join(process.cwd(), "assets", "Poppins-Medium.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#f4efe6",
        color: "#1c1a16",
        fontFamily: "Poppins",
        fontWeight: 500,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flex: 1,
          padding: "64px",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
          Jesutoni Omiye
        </div>
        <div style={{ fontSize: 36, color: "#1f6b4a", marginTop: 20 }}>Product Manager</div>
        <div style={{ fontSize: 34, color: "#45413a", marginTop: 36, lineHeight: 1.35 }}>
          I build AI products that make complicated things simple.
        </div>
      </div>
      <img
        src={`data:image/jpeg;base64,${portrait}`}
        width={440}
        height={630}
        style={{ objectFit: "cover" }}
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: "Poppins", data: bold, weight: 700 },
        { name: "Poppins", data: medium, weight: 500 },
      ],
    },
  );
}
