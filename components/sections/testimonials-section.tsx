"use client";

import Image from "next/image";

export function TestimonialsSection() {
  return (
    <section id="book" className="bg-background">
      {/* Large Text Statement */}
      <div className="px-4 py-12 sm:px-6 md:px-12 md:py-24 lg:px-20 lg:py-32">
        <p className="mx-auto max-w-5xl text-lg sm:text-2xl md:text-3xl lg:text-[2.5rem] leading-relaxed md:leading-snug text-foreground">
          For collaborations, promotions and features — let us create something amazing together. 
          Connect with me on Instagram and let us make it happen.
        </p>
      </div>

      {/* About Image */}
      <div className="relative aspect-video sm:aspect-[16/9] w-full">
        <Image
          src="/images/shop-with-me.jpeg"
          alt="Shop with me experience"
          fill
          className="object-cover"
        />
        {/* Fade gradient overlay - white at bottom fading to transparent at top */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>
    </section>
  );
}
