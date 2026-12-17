import { defineTheme } from "@astryxdesign/core/theme";

/*
  Only the logo's gold (#887549) and grey (#8c9192), black, white and shades of them.
  Black text on gold passes contrast; grey is too light for small text on white, so a
  darker shade of it is used there. Every library colour is replaced, so no blue remains.
*/
const gold = "#887549";
const grey = "#8c9192";
const greyDark = "#4d5050";
const greyPale = "#f3f4f4";
const line = "#d1d3d3";
const ink = "#000000";
const paper = "#ffffff";

const tokens: Record<string, string> = {
  "--color-background-body": greyPale,
  "--color-background-surface": paper,
  "--color-background-card": paper,
  "--color-background-popover": paper,
  "--color-background-muted": greyPale,
  "--color-background-inverted": ink,
  "--color-text-primary": ink,
  "--color-text-secondary": greyDark,
  "--color-text-disabled": grey,
  "--color-text-accent": ink,
  "--color-icon-primary": ink,
  "--color-icon-secondary": greyDark,
  "--color-icon-accent": gold,
  "--color-accent": gold,
  "--color-on-accent": "#ffffff",
  "--color-accent-muted": "#e7e3db",
  "--color-neutral": "#8c919233",
  "--color-overlay-hover": "#8c919226",
  "--color-overlay-pressed": "#8c91924d",
  "--color-tint-hover": ink,
  "--color-border": line,
  "--color-border-emphasized": grey,
  "--color-border-control": grey,
  "--color-track": line,
  "--color-skeleton": line,
  "--focus-outline-color": gold,
  "--font-family-body": "var(--font-geist, system-ui), system-ui, sans-serif",
  "--font-family-heading": "var(--font-jost, system-ui), system-ui, sans-serif",
};

// Status colours too: a message is carried by its words and a heavy border, not by hue.
for (const state of ["error", "warning", "success", "info"]) {
  tokens[`--color-${state}`] = ink;
  tokens[`--color-text-${state}`] = ink;
  tokens[`--color-border-${state}`] = ink;
  tokens[`--color-icon-${state}`] = ink;
  tokens[`--color-${state}-muted`] = "#e7e3db";
  tokens[`--color-on-${state}-muted`] = ink;
  tokens[`--color-on-${state}`] = paper;
}

export const drawingOfficeTheme = defineTheme({ name: "drawing-office", tokens });
