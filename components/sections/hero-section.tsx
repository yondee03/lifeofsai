"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const word = "lifeo_ofsai";

const sideImages = [
  {
    src: "/images/garden-latte.jpg",
    alt: "Garden cafe experience",
    position: "left",
    span: 1,
  },
  {
    src: "/images/oak-tree2.png",
    alt: "Oak Tree Restaurant interior",
    position: "left",
    span: 1,
  },
  {
    src: "/images/cocktail-girl.jpg",
    alt: "Cocktails and good times",
    position: "right",
    span: 1,
  },
  {
    src: "/images/flower-garden.jpg",
    alt: "Romantic garden setup",
    position: "right",
    span: 1,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile on mount
    setIsMobile(window.innerWidth < 768);
    
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = isMobile ? window.innerHeight : window.innerHeight * 2;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));
      
      setScrollProgress(progress);
      
      // Mark animation as complete when fully scrolled
      if (progress >= 0.95) {
        setAnimationComplete(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isMobile]);

  // Text fades out first (0 to 0.2)
  const textOpacity = Math.max(0, 1 - (scrollProgress / 0.2));
  
  // Image transforms start after text fades (0.2 to 1)
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.8));
  
  // Smooth interpolations - simplified for mobile
  const centerWidth = isMobile ? 100 : 100 - (imageProgress * 58); // 100% to 42%
  const centerHeight = isMobile ? 100 : 100 - (imageProgress * 30); // 100% to 70%
  const sideWidth = isMobile ? 0 : imageProgress * 22; // 0% to 22% (hidden on mobile)
  const sideOpacity = isMobile ? 0 : imageProgress;
  const sideTranslateLeft = isMobile ? 0 : -100 + (imageProgress * 100); // -100% to 0%
  const sideTranslateRight = isMobile ? 0 : 100 - (imageProgress * 100); // 100% to 0%
  const borderRadius = isMobile ? 16 : imageProgress * 24; // 0px to 24px
  const gap = imageProgress * (isMobile ? 8 : 16); // 0px to 8-16px
  
  // Vertical offset for side columns to move them up on mobile
  const sideTranslateY = -(imageProgress * 15); // Move up by 15% when fully expanded

  return (
    <section ref={sectionRef} className="relative bg-background">
      {/* Sticky container for scroll animation */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="flex h-full w-full items-center justify-center">
          {/* Bento Grid Container */}
          <div 
            className="relative flex h-full w-full items-stretch justify-center"
            style={{ gap: `${gap}px`, padding: `${imageProgress * 16}px`, paddingBottom: `${60 + (imageProgress * 40)}px` }}
          >
            
            {/* Left Column */}
            <div 
              className="flex flex-col will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateLeft}%) translateY(${sideTranslateY}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideImages.filter(img => img.position === "left").map((img, idx) => (
                <div 
                  key={idx} 
                  className="relative overflow-hidden will-change-transform"
                  style={{
                    flex: img.span,
                    borderRadius: `${borderRadius}px`,
                  }}
                >
                  <Image
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Main Hero Image - Center */}
            <div 
              className="relative overflow-hidden will-change-transform"
              style={{
                width: `${centerWidth}%`,
                height: `${centerHeight}%`,
                flex: "0 0 auto",
                borderRadius: `${borderRadius}px`,
              }}
            >
              <Image
                src="/images/hero.jpeg"
                alt="lifeo_ofsai - Find your vibe, live the moment"
                fill
                className="object-cover"
                priority
              />
              
              {/* Overlay Text - Fades out first */}
              <div 
                className="absolute inset-0 flex items-end overflow-hidden"
                style={{ opacity: textOpacity }}
              >
                <h1 className="w-full text-[22vw] font-medium leading-[0.8] tracking-tighter text-white">
                  {word.split("").map((letter, index) => (
                    <span
                      key={index}
                      className="inline-block animate-[slideUp_0.8s_ease-out_forwards] opacity-0"
                      style={{
                        animationDelay: `${index * 0.08}s`,
                        transition: 'all 1.5s',
                        transitionTimingFunction: 'cubic-bezier(0.86, 0, 0.07, 1)',
                      }}
                    >
                      {letter}
                    </span>
                  ))}
                </h1>
              </div>
            </div>

            {/* Right Column */}
            <div 
              className="flex flex-col will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateRight}%) translateY(${sideTranslateY}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideImages.filter(img => img.position === "right").map((img, idx) => (
                <div 
                  key={idx} 
                  className="relative overflow-hidden will-change-transform"
                  style={{
                    flex: img.span,
                    borderRadius: `${borderRadius}px`,
                  }}
                >
                  <Image
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Scroll space to enable animation - releases smoothly when done */}
      <div 
        className="transition-all duration-500"
        style={{ height: animationComplete ? '100vh' : isMobile ? '100vh' : '200vh' }}
      />

      {/* Tagline Section */}
      <div className="px-4 pt-16 pb-16 md:px-12 md:pt-32 md:pb-24 lg:px-20 lg:pt-48 lg:pb-36">
        <p className="mx-auto max-w-2xl text-center text-xl leading-relaxed text-muted-foreground sm:text-2xl md:text-3xl lg:text-[2.5rem] lg:leading-snug">
          Find your vibe,
          <br />
          live the moment.
        </p>
      </div>
    </section>
  );
}
