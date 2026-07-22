// EDIT: drop image files into  public/photos/  then list them here.
// BASE_URL keeps paths correct on GitHub Pages subpaths (e.g. /my-portfolio/).
const B = import.meta.env.BASE_URL;

export const photos = [
  {
    id: "profile",
    src: `${B}photos/profile/ME.JPG`,
    alt: "Jonathan Flores",
    album: "profile",
  },
  { id: "hero", src: `${B}placeholder.jpg`, alt: "Placeholder photo 1", caption: "Night walk archive / 2026" },
  { id: "gallery-2", src: `${B}placeholder.jpg`, alt: "Placeholder photo 2", caption: "Concrete and glass study" },
  { id: "gallery-3", src: `${B}placeholder.jpg`, alt: "Placeholder photo 3", caption: "Field notes / golden hour" },
  { id: "gallery-4", src: `${B}placeholder.jpg`, alt: "Placeholder photo 4", caption: "Untitled / rooftop" },
];
