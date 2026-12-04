// Post background colors. A post can set `background` to a hex code or one of
// these names; the text color is then chosen for contrast (always ≥ 4.5:1).

export const namedColors: Record<string, string> = {
  beige: "#f5f5dc",
  cream: "#fffdd0",
  ivory: "#fffff0",
  white: "#ffffff",
  yellow: "#ffff00",
  lemon: "#fdff9e",
  khaki: "#f0e68c",
  gold: "#ffd700",
  orange: "#ffa500",
  peach: "#ffdab9",
  salmon: "#fa8072",
  coral: "#ff7f50",
  tomato: "#ff6347",
  red: "#ff0000",
  pink: "#ffc0cb",
  hotpink: "#ff69b4",
  plum: "#dda0dd",
  lavender: "#e6e6fa",
  purple: "#800080",
  lightblue: "#add8e6",
  skyblue: "#87ceeb",
  blue: "#0000ff",
  navy: "#000080",
  lightcyan: "#e0ffff",
  aqua: "#00ffff",
  mint: "#c1f0c1",
  lightgreen: "#90ee90",
  lime: "#00ff00",
  green: "#008000",
  olive: "#808000",
  brown: "#8b4513",
  gray: "#808080",
  silver: "#c0c0c0",
  black: "#000000",
};

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** "pink" or "#FFC0CB" or "#fcb" → "#ffc0cb"; undefined if not recognized. */
export function resolveColor(value: string): string | undefined {
  const v = value.trim().toLowerCase();
  if (namedColors[v]) return namedColors[v];
  if (!HEX.test(v)) return undefined;
  return v.length === 4 ? `#${[...v.slice(1)].map((c) => c + c).join("")}` : v;
}

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Black or white text, whichever contrasts more with the background. */
export function inkFor(background: string): string {
  const L = luminance(background);
  const vsBlack = (L + 0.05) / 0.05;
  const vsWhite = 1.05 / (L + 0.05);
  return vsBlack >= vsWhite ? "#000000" : "#ffffff";
}

/** CSS custom properties that recolor the music layout for one post. */
export function themeStyle(background: string): string {
  const ink = inkFor(background);
  return [
    `--paper:${background}`,
    `--ink:${ink}`,
    `--muted:${ink}`,
    `--link:${ink}`,
    `--visited:${ink}`,
    `--rule:${ink}`,
    `--box:transparent`,
  ].join(";");
}
