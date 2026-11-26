"use client";

import React, { useState } from "react";
import { ProductImage } from "@/types";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Modal } from "@/components/ui/modal";

export interface ImageGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-square w-full rounded-3xl bg-brand-creamDark border border-brand-border flex items-center justify-center p-8 text-center text-brand-muted">
        <div>
          <span className="font-serif text-lg italic block mb-1">Handmade Studio Piece</span>
          <span className="text-xs">Photograph coming soon</span>
        </div>
      </div>
    );
  }

  const currentImage = images[selectedIndex] || images[0];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-4">
      {/* Primary Display Frame */}
      <div className="group relative aspect-square w-full rounded-3xl bg-brand-creamDark border border-brand-border overflow-hidden shadow-soft">
        <img
          src={currentImage.image_url}
          alt={currentImage.alt_text || productName}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
        />

        {/* Lightbox Trigger */}
        <button
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-white/90 text-brand-brown opacity-0 group-hover:opacity-100 transition-all shadow-sm hover:bg-brand-brown hover:text-white"
          aria-label="Enlarge image"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Carousel Navigation Buttons */}
        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 text-brand-brown hover:bg-white shadow-sm transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 text-brand-brown hover:bg-white shadow-sm transition-all"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Selector Strip */}
      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {images.map((img, idx) => (
            <button
              key={img.id || idx}
              onClick={() => setSelectedIndex(idx)}
              className={`relative w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden border-2 transition-all ${
                selectedIndex === idx
                  ? "border-brand-terracotta scale-95 shadow-soft"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={img.image_url}
                alt={img.alt_text || `Thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <Modal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        className="max-w-3xl p-2 bg-black/90 border-0 text-white"
      >
        <div className="aspect-[4/3] w-full flex items-center justify-center overflow-hidden rounded-2xl">
          <img
            src={currentImage.image_url}
            alt={currentImage.alt_text || productName}
            className="max-h-full max-w-full object-contain"
          />
        </div>
      </Modal>
    </div>
  );
}
