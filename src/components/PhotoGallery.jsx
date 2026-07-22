// Archive-style contact sheet. Data comes from src/data/photos.js
export default function PhotoGallery({ photos }) {
  if (!photos?.length) {
    return <p className="muted">No photos in archive yet.</p>;
  }
  return (
    <div className="gallery">
      {photos.map((p, i) => (
        <figure key={p.src + i} className="photo">
          <img src={p.src} alt={p.alt} loading="lazy" />
          <figcaption>
            <span>{p.caption}</span>
            <span className="mono">#{String(i + 1).padStart(3, "0")}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
