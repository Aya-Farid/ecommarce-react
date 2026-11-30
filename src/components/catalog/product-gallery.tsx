"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/features/catalog/types";

export function ProductGallery({ product }: { product: Product }) {
  const images = Array.from(new Set([product.imageCover, ...product.images]));
  const [selectedImage, setSelectedImage] = useState(product.imageCover);

  return (
    <div className="h-fit rounded-xl border border-[#e8ebef] bg-white p-3 shadow-[0_2px_4px_rgba(16,24,40,0.06)] sm:p-4">
      <div className="relative aspect-[0.72] overflow-hidden rounded-lg border-2 border-[#10a94f] bg-[#f7f8fa]">
        <Image
          key={selectedImage}
          src={selectedImage}
          alt={product.title}
          fill
          priority
          sizes="(max-width: 767px) 92vw, (max-width: 1199px) 38vw, 380px"
          className="object-contain p-3 transition-opacity duration-200 sm:p-5"
        />
      </div>

      {images.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-2" aria-label="Product images">
          {images.slice(0, 8).map((image, index) => {
            const isSelected = selectedImage === image;

            return (
              <button
                aria-label={`Show product image ${index + 1}`}
                aria-pressed={isSelected}
                className={`relative aspect-square overflow-hidden rounded-md border-2 bg-white transition-all duration-150 ${
                  isSelected
                    ? "border-[#10a94f] ring-2 ring-inset ring-[#10a94f]"
                    : "border-transparent hover:border-[#10a94f] hover:ring-2 hover:ring-inset hover:ring-[#10a94f] focus-visible:border-[#10a94f] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#10a94f] focus-visible:outline-none"
                }`}
                key={`${image}-${index}`}
                onClick={() => setSelectedImage(image)}
                type="button"
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 20vw, 84px"
                  className="object-contain p-1"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
