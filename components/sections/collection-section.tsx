"use client";

import { FadeImage } from "@/components/fade-image";

const shopPicks = [
  {
    id: 1,
    name: "Curated Experiences",
    description: "Discover unique dining and nightlife experiences",
    price: "View",
    image: "/images/food-1.jpeg",
    comingSoon: true,
  },
  {
    id: 2,
    name: "Fashion Picks",
    description: "Shop my favorite fashion finds",
    price: "View",
    image: "/images/shop-with-me.jpeg",
    comingSoon: true,
  },
  {
    id: 3,
    name: "Lifestyle Essentials",
    description: "Must-have items for living your best life",
    price: "View",
    image: "/images/red-dress.jpeg",
    comingSoon: true,
  },
  {
    id: 4,
    name: "Date Night Spots",
    description: "Premium venues for romantic evenings",
    price: "View",
    image: "/images/wine-dining.jpeg",
    comingSoon: true,
  },
  {
    id: 5,
    name: "Hidden Gems",
    description: "Underrated spots you would not expect",
    price: "View",
    image: "/images/flower-garden.jpg",
    comingSoon: false,
  },
  {
    id: 6,
    name: "Weekend Vibes",
    description: "Best places for weekend hangouts",
    price: "View",
    image: "/images/girlfriends.jpg",
    comingSoon: false,
  },
];

export function CollectionSection() {
  return (
    <section id="shop" className="bg-background">
      {/* Section Title */}
      <div className="px-4 py-12 sm:px-6 md:px-12 lg:px-20 md:py-16 lg:py-20">
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground md:text-4xl">
          Shop My Picks
        </h2>
      </div>

      {/* Accessories Grid/Carousel */}
      <div className="pb-16 sm:pb-20 md:pb-24">
        {/* Mobile: Horizontal Carousel */}
        <div className="flex gap-4 sm:gap-6 overflow-x-auto px-4 sm:px-6 pb-4 md:hidden snap-x snap-mandatory scrollbar-hide">
          {shopPicks.map((item) => (
            <div key={item.id} className="group flex-shrink-0 w-[75vw] snap-center">
              {/* Image */}
              <div className="relative aspect-[2/3] overflow-hidden rounded-lg sm:rounded-2xl bg-secondary">
                <FadeImage
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105"
                />
                {/* Vignette overlay for coming soon items */}
                {item.comingSoon && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="rounded-full bg-white/90 px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-foreground shadow-lg">
                        Coming Soon
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Content */}
              <div className="py-4 sm:py-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-medium leading-snug text-foreground">
                      {item.name}
                    </h3>
                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-base sm:text-lg font-medium text-foreground flex-shrink-0">
                    {item.comingSoon ? "" : item.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 md:px-12 lg:px-20">
          {shopPicks.map((item) => (
            <div key={item.id} className="group">
              {/* Image */}
              <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-secondary">
                <FadeImage
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105"
                />
                {/* Vignette overlay for coming soon items */}
                {item.comingSoon && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="rounded-full bg-white/90 px-6 py-2 text-sm font-semibold uppercase tracking-wider text-foreground shadow-lg">
                        Coming Soon
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Content */}
              <div className="py-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium leading-snug text-foreground">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <span className="font-medium text-foreground text-2xl">
                    {item.comingSoon ? "" : item.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
