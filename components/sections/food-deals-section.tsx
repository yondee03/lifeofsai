"use client";

import { FadeImage } from "@/components/fade-image";
import Link from "next/link";

const foodDeals = [
  {
    id: 1,
    name: "RocoMamas",
    title: "The Two-Way Treat",
    description:
      "Cannot decide between sweet or savoury? You do not have to. Grab a Smash Burger with Fries paired with either Chicken Strips or a Classic Waffle with Ice Cream — all for just $11.",
    price: "$11",
    image: "/images/rocomamas.png",
    bookingLink: null,
  },
  {
    id: 2,
    name: "Cafe Letina",
    title: "The May Hake Special",
    description:
      "Simple. Filling. Full of flavour. Enjoy buttered hake served with chips or rice and salad for just $8 all month long. The perfect everyday lunch spot.",
    price: "$8",
    image: "/images/cafe-letina.png",
    bookingLink: "https://wa.me/263717457547",
  },
  {
    id: 3,
    name: "Dough By Zo",
    title: "Tuesday Platter Madness",
    description:
      "Tuesdays just became dangerous. For only $10, Dough By Zo is loading up a platter with a mini burger, wings, a taco, and fries. Eat in, grab takeaway, or have it delivered.",
    price: "$10",
    image: "/images/doughbyzo.jpeg",
    bookingLink: "https://wa.me/263776213422",
  },
];

export function FoodDealsSection() {
  return (
    <section id="food-deals" className="bg-background">
      {/* Section Title */}
      <div className="px-4 py-12 sm:px-6 text-center md:px-12 md:py-20 lg:px-20 lg:py-28 lg:pb-12">
        <span className="mb-4 inline-block rounded-full bg-orange-100 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-orange-700">
          Weekly Food Deals
        </span>
        <h2 className="mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Best Deals This Week.
          <br />
          Save More, Eat More.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-xs sm:text-sm text-muted-foreground">
          Unbeatable food deals from your favourite spots
        </p>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 gap-6 sm:gap-8 px-4 sm:px-6 pb-12 sm:pb-16 md:grid-cols-3 md:px-12 md:pb-20 lg:px-20">
        {foodDeals.map((deal) => (
          <div key={deal.id} className="group">
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl">
              <FadeImage
                src={deal.image || "/placeholder.svg"}
                alt={deal.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute right-3 top-3 sm:right-4 sm:top-4">
                <span className="inline-block rounded-full bg-orange-500 px-2.5 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm font-bold text-white">
                  {deal.price}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="py-4 sm:py-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-orange-600">
                {deal.name}
              </p>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                {deal.title}
              </h3>
              <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                {deal.description}
              </p>
              {deal.bookingLink && (
                <Link
                  href={deal.bookingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 sm:mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-orange-600"
                >
                  Order Now
                  <svg
                    className="h-3 w-3 sm:h-4 sm:w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
