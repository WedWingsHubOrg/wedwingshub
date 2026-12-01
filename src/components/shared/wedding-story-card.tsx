import Image from "next/image";
import Link from "next/link";
import type { WeddingStory } from "@/services/service-types";
import { getPortfolioPhotoById } from "@/services/portfolio-photo-service";

export function WeddingStoryCard({ weddingStory }: { weddingStory: WeddingStory }) {
  const coverPhoto = getPortfolioPhotoById(weddingStory.coverPhotoId);

  return (
    <Link href={`/stories/${weddingStory.storySlug}/`} className="wedding-story-card">
      <div className="wedding-story-card__image-frame">
        <Image
          src={coverPhoto.imagePath}
          alt={coverPhoto.altText}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="cover-image wedding-story-card__image"
        />
        <span className="wedding-story-card__view-label">View story</span>
      </div>
      <p className="eyebrow-label">{weddingStory.weddingStyle}</p>
      <h3 className="wedding-story-card__couple-names">{weddingStory.coupleNames}</h3>
      <p className="wedding-story-card__location">{weddingStory.weddingLocation}</p>
    </Link>
  );
}
