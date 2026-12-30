import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export default function PhotoGallery({ photos }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const opener = useRef(null);
  const strip = useRef(null);
  const photo = photos[index];
  if (!photo) return null;

  function select(next) {
    const position = (next + photos.length) % photos.length;
    setIndex(position);
    const row = strip.current;
    if (row) {
      const thumb = row.children[position];
      row.scrollLeft = thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2;
    }
  }

  function view(event, position) {
    opener.current = event.currentTarget;
    select(position);
    setOpen(true);
  }

  function handleKeys(event) {
    if (event.key === "ArrowLeft") select(index - 1);
    if (event.key === "ArrowRight") select(index + 1);
  }

  const counter = `${index + 1} / ${photos.length}`;
  const previous = <button aria-label="Previous photo" onClick={() => select(index - 1)}><ChevronLeft /></button>;
  const next = <button aria-label="Next photo" onClick={() => select(index + 1)}><ChevronRight /></button>;

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <div className="gallery" role="group" aria-label="Photo carousel" onKeyDown={handleKeys}>
        <button className="featured inset" onClick={event => view(event, index)} aria-label={`Enlarge ${photo.caption}`}>
          <img src={photo.src} alt={photo.alt} />
          <Maximize2 size={28} />
        </button>
        <div className="photo-label" aria-live="polite">
          <span>{photo.caption}</span>
          <span className="mono">{index === 0 && "LATEST · "}{counter}</span>
        </div>
        {photos.length > 1 && (
          <div className="filmstrip">
            {previous}
            <div className="thumbnails inset" ref={strip}>
              {photos.map((item, i) => (
                <button key={item.src} aria-label={`Open ${item.caption}`} aria-current={index === i}
                  onClick={event => view(event, i)}>
                  <img src={item.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            {next}
          </div>
        )}
      </div>
      <Dialog.Portal>
        <Dialog.Overlay className="viewer-overlay" />
        <Dialog.Content className="viewer box" onKeyDown={handleKeys}
          onCloseAutoFocus={event => {
            event.preventDefault();
            opener.current?.focus({ preventScroll: true });
          }}>
          <div className="photo-label">
            <Dialog.Title>{photo.caption}</Dialog.Title>
            <Dialog.Close aria-label="Close photo"><X /></Dialog.Close>
          </div>
          <img src={photo.src} alt={photo.alt} />
          <Dialog.Description>{photo.note || photo.alt}</Dialog.Description>
          {photos.length > 1 && (
            <div className="filmstrip">
              {previous}
              <span className="mono" aria-live="polite">{counter}</span>
              {next}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
