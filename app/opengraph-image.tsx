import { ImageResponse } from "next/og";
import { SIGNATURE, WORDMARK, type Lockup } from "@/lib/lockup";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The card every shared link renders, and one Google can pick as the result's
 * thumbnail. It is the home screen as it stands: the drawn lockup in ink on
 * paper, with the skater under the start of the name. Both words come from the
 * same outlines the hero uses (lib/lockup.ts), so no font has to be loaded and
 * the lettering cannot drift from the page. If the hero is redesigned, this
 * has to be redesigned with it.
 */

// The --paper and --ink tokens from app/globals.css, which this route cannot read.
const PAPER = "#f3f4f4";
const INK = "#2c2c2c";

// The same proportions as .stack, .lockup-sub and .skater, set a little larger
// than on the page so the name survives being shown as a thumbnail.
const STACK = 900;
const WORDMARK_WIDTH = STACK * 0.33;
const SKATER_WIDTH = 130;

const svgUri = (viewBox: string, body: string) => {
  const [, , w, h] = viewBox.split(" ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${viewBox}">${body}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
};

const word = (lockup: Lockup) =>
  svgUri(
    lockup.viewBox,
    lockup.glyphs.map((g) => `<path fill="${INK}" d="${g.d}"/>`).join(""),
  );

const heightFor = (viewBox: string, width: number) => {
  const [, , w, h] = viewBox.split(" ").map(Number);
  return Math.round((width * h) / w);
};

// The "skate" drawing from components/Doodle.tsx. It is repeated here because
// that file is a client module, so a server route cannot read its data.
const SKATER_VIEWBOX = "0 0 126 118";
const SKATER = [
  "M30 99c24 6 62 6 88 0",
  "M46 101v5",
  "M108 101v5",
  "M79 60 61 83l-11 14",
  "M79 60l17 21 10 16",
  "M79 60l7-27",
  "M85 41l20-9 11 7",
  "M84 43l-19-6-9 8",
  "M6 62h19",
  "M1 77h22",
  "M12 90h14",
];
const SKATER_DOTS = [
  [90, 25, 9],
  [46, 108, 7],
  [108, 108, 7],
];

const skater = svgUri(
  SKATER_VIEWBOX,
  `<g fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${SKATER.map(
    (d) => `<path d="${d}"/>`,
  ).join("")}${SKATER_DOTS.map(
    ([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`,
  ).join("")}</g>`,
);

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: PAPER,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
            width: STACK,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={word(SIGNATURE)}
            width={STACK}
            height={heightFor(SIGNATURE.viewBox, STACK)}
          />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={word(WORDMARK)}
            width={WORDMARK_WIDTH}
            height={heightFor(WORDMARK.viewBox, WORDMARK_WIDTH)}
            style={{ alignSelf: "flex-end", marginTop: 16 }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={skater}
            width={SKATER_WIDTH}
            height={heightFor(SKATER_VIEWBOX, SKATER_WIDTH)}
            style={{ position: "absolute", left: 0, top: "100%", marginTop: 18 }}
          />
        </div>
      </div>
    ),
    size,
  );
}
