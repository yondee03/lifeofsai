"use client";

import { FadeImage } from "@/components/fade-image";

const hiddenGems = [
  {
    id: 1,
    image: "/images/flower-garden.jpg",
    alt: "Romantic garden setup with fairy lights",
  },
  {
    id: 2,
    image: "/images/oak-tree-breakfast.png",
    alt: "Oak Tree Restaurant breakfast",
  },
  {
    id: 3,
    image: "/images/oak-tree.png",
    alt: "Oak Tree latte art",
  },
];

export function HiddenGemsSection() {
  return (
    <section id="hidden-gems" className="bg-background">
      {/* Section Title */}
      <div className="px-4 py-12 sm:px-6 text-center md:px-12 md:py-20 lg:px-20 lg:py-28 lg:pb-12">
        <span className="mb-4 inline-block rounded-full bg-emerald-100 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-emerald-700">
          Hidden Gems
        </span>
        <h2 className="mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Oak Tree Restaurant
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-xs sm:text-base leading-relaxed text-muted-foreground">
          Some mornings deserve more than what is on the menu. At Oak Tree Restaurant, 
          breakfast becomes personal — custom creations made just for you with flaky, 
          golden textures and fresh wholesome ingredients. If you are craving something 
          different, just ask. Chances are, they will make it happen.
        </p>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 gap-3 sm:gap-4 px-4 sm:px-6 pb-12 sm:pb-16 md:grid-cols-3 md:px-12 md:pb-20 lg:px-20">
        {hiddenGems.map((gem) => (
          <div key={gem.id} className="group">
            <div className="relative aspect-square overflow-hidden rounded-lg sm:rounded-2xl">
              <FadeImage
                src={gem.image || "/placeholder.svg"}
                alt={gem.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Feature Badge */}
      <div className="flex justify-center px-4 pb-12 sm:px-6 sm:pb-16 md:px-12 md:pb-20 lg:px-20">
        <div className="inline-flex items-center gap-3 rounded-full border border-border bg-background px-4 sm:px-6 py-2 sm:py-3 shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-xs sm:text-sm font-medium text-foreground">
            Breakfast, Your Way
          </span>
        </div>
      </div>
    </section>
  );
}
