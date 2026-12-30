import { portrait } from "./photo_icons";

// Add photos newest first. The first entry is the initial highlight.
export const photos = [
  {
    src: `${import.meta.env.BASE_URL}photos/landscape/ny.webp`,
    alt: "Sunlight on the curved facade of a building in New York",
    caption: "New York, NY",
    note: "A curve of warm light, one floor at a time.",
  },
  {
    src: portrait,
    alt: "Jonathan in motion, lit in orange and green",
    caption: "Portrait in motion",
    note: "A little blur and two colors of light.",
  },
];
