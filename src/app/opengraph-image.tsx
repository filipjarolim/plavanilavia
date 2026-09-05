import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Plavecká škola Lavia Brno — kurzy plavání pro děti a dospělé";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const font = await readFile(
    join(process.cwd(), "src/app/fonts/IBMPlexSans-SemiBold.ttf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#3b78b0",
          padding: "64px 72px",
          fontFamily: "IBM Plex Sans",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#d4e8f6",
            marginBottom: 18,
          }}
        >
          Brno od roku 1995
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            lineHeight: 1.1,
            color: "white",
            maxWidth: 900,
          }}
        >
          Plavecká škola Lavia
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontSize: 28,
            color: "#e4f1fa",
          }}
        >
          Kurzy plavání pro děti i dospělé
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "IBM Plex Sans",
          data: font,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}
