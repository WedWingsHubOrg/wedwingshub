"use client";

import { useState } from "react";
import type { PortfolioCategory, PortfolioPhoto } from "@/services/service-types";
import { PORTFOLIO_CATEGORY_FILTER_OPTIONS } from "@/services/portfolio-photo-service";
import { MasonryPhotoGallery } from "./masonry-photo-gallery";

type PortfolioCategoryFilter = PortfolioCategory | "All";

function filterPhotosByCategory(allPhotos: PortfolioPhoto[], selectedCategory: PortfolioCategoryFilter): PortfolioPhoto[] {
  if (selectedCategory === "All") return allPhotos;
  return allPhotos.filter((portfolioPhoto) => portfolioPhoto.portfolioCategory === selectedCategory);
}

export function FilterablePortfolioGallery({ allPortfolioPhotos }: { allPortfolioPhotos: PortfolioPhoto[] }) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategoryFilter>("All");
  const visiblePhotos = filterPhotosByCategory(allPortfolioPhotos, selectedCategory);

  return (
    <>
      <div className="portfolio-category-filter" role="tablist" aria-label="Filter portfolio by category">
        {PORTFOLIO_CATEGORY_FILTER_OPTIONS.map((categoryOption) => (
          <button
            key={categoryOption}
            type="button"
            role="tab"
            aria-selected={categoryOption === selectedCategory}
            className={`portfolio-category-filter__option ${categoryOption === selectedCategory ? "portfolio-category-filter__option--selected" : ""}`}
            onClick={() => setSelectedCategory(categoryOption)}
          >
            {categoryOption}
          </button>
        ))}
      </div>
      <MasonryPhotoGallery key={selectedCategory} galleryPhotos={visiblePhotos} />
    </>
  );
}
