import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { features, getFeature } from "@/content/features";
import type { Plate } from "@/content/types";

const size = { width: 1200, height: 630 };

/** One image per module, with alt text that says what the card shows. */
export async function generateImageMetadata({ params }: { params: Promise<{ module: string }> }) {
  const feature = getFeature((await params).module);
  const alt = feature
    ? `${feature.name} in Zemmer: ${feature.hero.title}`
    : "Zemmer: gym management software for India";
  return [{ id: "card", alt, size, contentType: "image/png" }];
}

// Token values from CLAUDE.md §5.1 (ImageResponse can't read CSS variables).
const plateHex: Record<Plate, string> = {
  blue: "#204289",
  red: "#D7262E",
  yellow: "#F2C230",
  green: "#17793F",
};

export function generateStaticParams() {
  return features.map((f) => ({ module: f.slug }));
}

async function loadFont(file: string): Promise<Buffer | undefined> {
  try {
    return await readFile(join(process.cwd(), "assets/fonts", file));
  } catch {
    return undefined;
  }
}

export default async function Image({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  const feature = getFeature(module);
  const title = feature?.hero.title ?? "Gym management software for India";
  const name = feature?.name ?? "Zemmer";
  const plate = plateHex[feature?.plate ?? "blue"];

  const [display, text] = await Promise.all([
    loadFont("BigShoulders-ExtraBold.ttf"),
    loadFont("InstrumentSans-Medium.ttf"),
  ]);
  const fonts = [
    ...(display ? [{ name: "Big Shoulders", data: display, weight: 800 as const, style: "normal" as const }] : []),
    ...(text ? [{ name: "Instrument Sans", data: text, weight: 500 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#E8EAED",
        color: "#14181F",
        padding: "72px 80px",
        fontFamily: text ? "Instrument Sans" : undefined,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 9999,
            background: plate,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 11, height: 11, borderRadius: 9999, background: "rgba(255,255,255,0.8)" }} />
        </div>
        <span>{name}</span>
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: display ? "Big Shoulders" : undefined,
          fontWeight: 800,
          // Long titles get smaller type so they stay clear of the line below.
          fontSize: title.length > 45 ? 92 : 112,
          lineHeight: 0.95,
          letterSpacing: "-0.01em",
          maxWidth: 1000,
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 28,
          color: "#4A5160",
        }}
      >
        <span
          style={{ fontFamily: display ? "Big Shoulders" : undefined, fontWeight: 800, fontSize: 40, color: "#14181F" }}
        >
          Zemmer
        </span>
        <span>Gym management software for India</span>
      </div>
    </div>,
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
