import { ImageResponse } from "next/og";
import { apps } from "../../content/apps";

// Link preview card, drawn as a release sheet at build time.
export const alt = "oddbatch. A quiet shelf for small apps.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ink = "#111111";
const bone = "#ece8df";
const orange = "#e2541e";
const blue = "#2433e0";

const count = apps.length;
const releases = `${count} ${count === 1 ? "release" : "releases"}`;

const headline = ["A QUIET SHELF", "FOR SMALL APPS."];
const monoText = ["$oddbatch", "oddbatch.app", "BATCH 01", releases, "No rankings. No cut."];

// Satori cannot read woff2, so fetch TrueType instances of the site's two
// faces from Google Fonts, subset to the characters this card uses.
async function loadFont(family: string, axes: string, text: string) {
  const unique = Array.from(new Set(text)).join("");
  const cssUrl =
    `https://fonts.googleapis.com/css2?family=${family}:${axes}` +
    `&text=${encodeURIComponent(unique)}`;
  const css = await (await fetch(cssUrl)).text();
  const match = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/);
  if (!match) throw new Error(`No TrueType source for ${family}`);
  return (await fetch(match[1])).arrayBuffer();
}

export default async function Image() {
  const [archivo, mono] = await Promise.all([
    loadFont("Archivo", "wdth,wght@75,800", headline.join("")),
    loadFont("JetBrains+Mono", "wght@500", monoText.join("")),
  ]);

  const label = { fontFamily: "Mono", fontSize: 24 };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: bone,
          color: ink,
          padding: "36px 56px 56px",
        }}
      >
        <div
          style={{
            ...label,
            display: "flex",
            justifyContent: "space-between",
            paddingBottom: 20,
            borderBottom: `3px solid ${ink}`,
            fontWeight: 500,
          }}
        >
          <span>$oddbatch</span>
          <span>oddbatch.app</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 36,
            fontFamily: "Archivo",
            fontSize: 132,
            lineHeight: 0.86,
            letterSpacing: "-0.03em",
          }}
        >
          {headline.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 16, marginTop: "auto", height: 150 }}>
          <div
            style={{
              ...label,
              flex: 7,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: 24,
              background: orange,
              color: ink,
            }}
          >
            <span>BATCH 01</span>
            <span>{releases}</span>
          </div>
          <div
            style={{
              ...label,
              flex: 5,
              display: "flex",
              alignItems: "flex-end",
              padding: 24,
              background: blue,
              color: "#f4f1ea",
            }}
          >
            No rankings. No cut.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: archivo, weight: 800, style: "normal" },
        { name: "Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
