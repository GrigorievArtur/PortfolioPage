import { useRef } from "react";

export default function Screenshot({ id, src, alt, caption, title }) {
  const preview = useRef(null);
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const captionId = id + "Caption";

  function open(event) {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      typeof dialog.current.showModal !== "function"
    ) {
      return;
    }

    event.preventDefault();
    dialog.current.showModal();
    closeButton.current.focus();
  }

  function close() {
    dialog.current.close();
  }

  function closeFromBackdrop(event) {
    if (event.target === dialog.current) close();
  }

  function restoreFocus() {
    preview.current.focus({ preventScroll: true });
  }

  return (
    <>
      <figure className="projectPreview">
        <a
          className="previewImage"
          href={src}
          ref={preview}
          onClick={open}
          aria-label={"Enlarge the " + title + " screenshot"}
          aria-haspopup="dialog"
        >
          <img
            src={src}
            alt={alt}
            width="1440"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <span aria-hidden="true">Enlarge</span>
        </a>
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
      <dialog
        className="lightbox"
        aria-labelledby={captionId}
        ref={dialog}
        onClose={restoreFocus}
        onClick={closeFromBackdrop}
      >
        <div className="lightboxSurface">
          <div className="lightboxBar">
            <h2 className="lightboxTitle" id={captionId}>
              {caption || title}
            </h2>
            <div className="lightboxActions">
              <a
                className="projectLink"
                href={src}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open image
              </a>
              <button
                className="projectLink projectLinkPrimary"
                type="button"
                ref={closeButton}
                onClick={close}
              >
                Close
              </button>
            </div>
          </div>
          <img className="lightboxImage" src={src} alt={alt} loading="lazy" />
        </div>
      </dialog>
    </>
  );
}
