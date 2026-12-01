"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { PortfolioPhoto } from "@/services/service-types";

interface PhotoLightboxProperties {
  galleryPhotos: PortfolioPhoto[];
  openPhotoIndex: number | null;
  onChangePhotoIndex: (nextPhotoIndex: number | null) => void;
}

function wrapPhotoIndex(candidateIndex: number, numberOfPhotos: number): number {
  return (candidateIndex + numberOfPhotos) % numberOfPhotos;
}

export function PhotoLightbox({ galleryPhotos, openPhotoIndex, onChangePhotoIndex }: PhotoLightboxProperties) {
  const lightboxIsOpen = openPhotoIndex !== null;
  const showPhotoWithOffset = (indexOffset: number) =>
    onChangePhotoIndex(wrapPhotoIndex((openPhotoIndex ?? 0) + indexOffset, galleryPhotos.length));

  useEffect(() => {
    if (!lightboxIsOpen) return;
    const keyboardActions: Record<string, () => void> = {
      Escape: () => onChangePhotoIndex(null),
      ArrowRight: () => showPhotoWithOffset(1),
      ArrowLeft: () => showPhotoWithOffset(-1),
    };
    const handleKeyboardNavigation = (keyboardEvent: KeyboardEvent) => keyboardActions[keyboardEvent.key]?.();
    window.addEventListener("keydown", handleKeyboardNavigation);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyboardNavigation);
      document.body.style.overflow = "";
    };
  });

  const displayedPhoto = lightboxIsOpen ? galleryPhotos[openPhotoIndex] : null;

  return (
    <AnimatePresence>
      {displayedPhoto && (
        <motion.div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={displayedPhoto.altText}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => onChangePhotoIndex(null)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={displayedPhoto.photoId}
              className="photo-lightbox__image-frame"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              onClick={(clickEvent) => clickEvent.stopPropagation()}
            >
              <Image
                src={displayedPhoto.imagePath}
                alt={displayedPhoto.altText}
                width={displayedPhoto.widthInPixels}
                height={displayedPhoto.heightInPixels}
                sizes="90vw"
                quality={80}
                className="photo-lightbox__image"
              />
            </motion.div>
          </AnimatePresence>

          <button type="button" className="photo-lightbox__close-button" aria-label="Close" onClick={() => onChangePhotoIndex(null)}>
            ×
          </button>
          <button
            type="button"
            className="photo-lightbox__arrow photo-lightbox__arrow--previous"
            aria-label="Previous photo"
            onClick={(clickEvent) => {
              clickEvent.stopPropagation();
              showPhotoWithOffset(-1);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="photo-lightbox__arrow photo-lightbox__arrow--next"
            aria-label="Next photo"
            onClick={(clickEvent) => {
              clickEvent.stopPropagation();
              showPhotoWithOffset(1);
            }}
          >
            ›
          </button>
          <p className="photo-lightbox__counter">
            {(openPhotoIndex ?? 0) + 1} / {galleryPhotos.length}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
