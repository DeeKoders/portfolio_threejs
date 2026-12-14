import React, { useEffect, useRef } from "react";

const Lightbox = ({ image, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!image) return;
    ref.current.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [image]);

  if (!image) return null;

  // closing through the dialog returns focus to the thumbnail; "close" then updates state
  const close = () => ref.current.close();

  return (
    <dialog
      ref={ref}
      aria-label={image.alt}
      // Escape closes a modal dialog natively and fires "close"
      onClose={onClose}
      // a click on the backdrop targets the dialog itself
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto p-0 rounded-2xl bg-tertiary text-white max-w-[95vw] max-h-[95vh] backdrop:bg-black/80"
    >
      <figure className="p-3">
        <img
          src={image.src}
          alt={image.alt}
          className="max-w-full max-h-[80vh] mx-auto object-contain"
        />
        <figcaption className="mt-3 flex items-center justify-between gap-4">
          <span className="text-secondary text-[14px]">{image.caption}</span>
          <button
            type="button"
            onClick={close}
            className="bg-primary rounded-xl px-4 py-2 text-[14px] font-medium"
          >
            Close
          </button>
        </figcaption>
      </figure>
    </dialog>
  );
};

export default Lightbox;
