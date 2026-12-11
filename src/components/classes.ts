/*
 * Class names of the site's plain CSS (this project's Turbopack CSS rule disables CSS modules, so
 * the files are global and the names prefixed). Both sets live at the end of src/styles/v2.css.
 */

/** Text, button and star border used by the contact form (bn-*). */
export const s = {
  btn: "bn-btn",
  muted: "bn-muted",
  star: "bn-star",
} as const;

/** Flat Raspberry Pi sketch shown until the 3D model loads (bs-*). */
export const bs = {
  pi: "bs-pi",
  piStage: "bs-piStage",
  piShadow: "bs-piShadow",
  piBase: "bs-piBase",
  piTop: "bs-piTop",
  piBoard: "bs-piBoard",
  piFaint: "bs-piFaint",
  piFill: "bs-piFill",
  piAccent: "bs-piAccent",
  piLabel: "bs-piLabel",
} as const;
