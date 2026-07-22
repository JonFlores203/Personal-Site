// EDIT: drop image files into  public/photos/  then list them here.
// BASE_URL keeps paths correct on GitHub Pages subpaths (e.g. /my-portfolio/).
const B = import.meta.env.BASE_URL;

export const photo_icons = [
    { id: "gallery-2", src: `${B}placeholder.jpg`, alt: "Placeholder photo 2", caption: "Concrete and glass study" },

    {
    id: "profile",
    src: `${B}photos/profile/ME.JPG`,
    alt: "Jonathan Flores",
    album: "profile",
    },
    ];
