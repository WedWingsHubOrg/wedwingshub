"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import type { PortfolioPhoto } from "@/services/service-types";
import { PhotoLightbox } from "./photo-lightbox";
import { SMOOTH_EASING_CURVE } from "@/components/animation/reveal-on-scroll";

export function MasonryPhotoGallery({ galleryPhotos }: { galleryPhotos: PortfolioPhoto[] }) {
  const [openPhotoIndex, setOpenPhotoIndex] = useState<number | null>(null);

  return (
    <>
      <div className="masonry-photo-gallery">
        {galleryPhotos.map((galleryPhoto, photoPosition) => (
          <motion.button
            type="button"
            key={galleryPhoto.photoId}
            className="masonry-photo-gallery__tile"
            aria-label={`Open photo: ${galleryPhoto.altText}`}
            onClick={() => setOpenPhotoIndex(photoPosition)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.9, delay: (photoPosition % 3) * 0.1, ease: SMOOTH_EASING_CURVE }}
          >
            <Image
              src={galleryPhoto.imagePath}
              alt={galleryPhoto.altText}
              width={galleryPhoto.widthInPixels}
              height={galleryPhoto.heightInPixels}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="masonry-photo-gallery__image"
            />
          </motion.button>
        ))}
      </div>

      <PhotoLightbox galleryPhotos={galleryPhotos} openPhotoIndex={openPhotoIndex} onChangePhotoIndex={setOpenPhotoIndex} />
    </>
  );
}
