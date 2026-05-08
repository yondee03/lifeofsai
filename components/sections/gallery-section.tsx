"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";

export function GallerySection() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [sectionHeight, setSectionHeight] = useState("100vh");
  const [translateX, setTranslateX] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastScrollRef = useRef(0);

  const images = [
    { src: "/images/hero.jpeg", alt: "lifeo_ofsaii at the market" },
    { src: "/images/food-1.jpeg", alt: "Delicious sushi and Asian cuisine" },
    { src: "/images/cafe.jpeg", alt: "The Cafe interior ambiance" },
    { src: "/images/wine-dining.jpeg", alt: "Fine dining experience" },
    { src: "/images/outdoor-restaurant.jpeg", alt: "Outdoor restaurant at dusk" },
    { src: "/images/bao-buns.png", alt: "Bao buns at La Parada" },
    { src: "/images/shop-with-me.jpeg", alt: "Shop with me experience" },
    { src: "/images/red-dress.jpeg", alt: "Night out vibes" },
  ];

  // Calculate section height based on content width
  useEffect(() => {
    const calculateHeight = () => {
      if (!containerRef.current) return;
      
      setIsMobile(window.innerWidth < 768);
      
      if (isMobile) {
        // On mobile, use vertical scroll (no horizontal scroll needed)
        setSectionHeight(`auto`);
      } else {
        const containerWidth = containerRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        // Height = viewport height + the extra scroll needed to reveal all content
        const totalHeight = viewportHeight + (containerWidth - viewportWidth);
        setSectionHeight(`${totalHeight}px`);
      }
    };

    // Small delay to ensure container is rendered
    const timer = setTimeout(calculateHeight, 100);
    window.addEventListener("resize", calculateHeight);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculateHeight);
    };
  }, [isMobile]);

  const updateTransform = useCallback(() => {
    if (isMobile) {
      // On mobile, no horizontal scroll transform needed
      setTranslateX(0);
      return;
    }

    if (!galleryRef.current || !containerRef.current) return;
    
    const rect = galleryRef.current.getBoundingClientRect();
    const containerWidth = containerRef.current.scrollWidth;
    const viewportWidth = window.innerWidth;
    
    // Total scroll distance needed to reveal all images
    const totalScrollDistance = containerWidth - viewportWidth;
    
    // Current scroll position within this section
    const scrolled = Math.max(0, -rect.top);
    
    // Progress from 0 to 1
    const progress = Math.min(1, scrolled / totalScrollDistance);
    
    // Calculate new translateX
    const newTranslateX = progress * -totalScrollDistance;
    
    setTranslateX(newTranslateX);
  }, [isMobile]);

  useEffect(() => {
    const handleScroll = () => {
      // Cancel any pending animation frame
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      
      // Use requestAnimationFrame for smooth updates
      rafRef.current = requestAnimationFrame(updateTransform);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateTransform();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateTransform]);

  return (
    <section 
      id="datenight"
      ref={galleryRef}
      className="relative bg-background"
      style={{ height: isMobile ? 'auto' : sectionHeight }}
    >
      {/* Mobile Grid View */}
      {isMobile ? (
        <div className="px-4 py-16">
          <h2 className="text-2xl font-medium text-center mb-8 text-foreground">Gallery</h2>
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-square overflow-hidden rounded-xl"
              >
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  loading={index < 4 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Desktop Sticky container */}
          <div className="sticky top-0 h-screen overflow-hidden">
            <div className="flex h-full items-center">
              {/* Horizontal scrolling container */}
              <div 
                ref={containerRef}
                className="flex gap-6 px-6"
                style={{
                  transform: `translate3d(${translateX}px, 0, 0)`,
                  WebkitTransform: `translate3d(${translateX}px, 0, 0)`,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  perspective: 1000,
                  WebkitPerspective: 1000,
                  touchAction: 'pan-y',
                }}
              >
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="relative h-[70vh] w-[85vw] flex-shrink-0 overflow-hidden rounded-2xl md:w-[60vw] lg:w-[45vw]"
                    style={{
                      transform: 'translateZ(0)',
                      WebkitTransform: 'translateZ(0)',
                    }}
                  >
                    <Image
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      priority={index < 3}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
