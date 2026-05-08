"use client";

import { FadeImage } from "@/components/fade-image";
import Link from "next/link";

const drinksVibes = [
  {
    id: 1,
    name: "The Firepit",
    title: "Wednesday Cocktail Nights",
    description:
      "Midweek plans sorted. Every Wednesday from 4PM to 10PM, enjoy 2 cocktails for the price of 1 at The Firepit. Good drinks, great company, and the perfect excuse to stay out a little longer.",
    day: "Wednesday",
    time: "4PM - 10PM",
    image: "/images/margarita.jpg",
    secondaryImage: "/images/firepit.png",
    bookingLink: "https://wa.me/263778347608",
  },
  {
    id: 2,
    name: "The Firepit",
    title: "Thursday Wine Tastings",
    description:
      "Thursday evenings at The Firepit are made for wine lovers. Purchase a meal and enjoy a complimentary wine tasting experience that turns dinner into something a little more memorable.",
    day: "Thursday",
    time: "Evening",
    image: "/images/red-wine.jpg",
    secondaryImage: "/images/firepit.png",
    bookingLink: "https://wa.me/263778347608",
  },
  {
    id: 3,
    name: "Luna's Restaurant",
    title: "Golden Hours",
    description:
      "The drinks hit different during golden hour. Every Friday and Saturday from 4PM to 6PM, Luna brings together good drinks, better vibes, and the perfect atmosphere to ease into the weekend.",
    day: "Fri and Sat",
    time: "4PM - 6PM",
    image: "/images/cocktail-girl.jpg",
    secondaryImage: "/images/lunas.png",
    bookingLink: "https://wa.me/263771727990",
  },
];

export function DrinksVibesSection() {
  return (
    <section id="drinks" className="bg-secondary/30">
      {/* Section Title */}
      <div className="px-4 py-12 sm:px-6 text-center md:px-12 md:py-20 lg:px-20 lg:py-28 lg:pb-12">
        <span className="mb-4 inline-block rounded-full bg-purple-100 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-purple-700">
          Drinks, Vibes and After-Work Plans
        </span>
        <h2 className="mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Unwind and Enjoy.
          <br />
          The Best Happy Hours.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-xs sm:text-sm text-muted-foreground">
          Your guide to the best cocktails, wine nights, and after-work vibes
        </p>
      </div>

      {/* Drinks Grid */}
      <div className="grid grid-cols-1 gap-6 sm:gap-8 px-4 sm:px-6 pb-12 sm:pb-16 md:grid-cols-3 md:px-12 md:pb-20 lg:px-20">
        {drinksVibes.map((item) => (
          <div key={item.id} className="group overflow-hidden rounded-lg sm:rounded-2xl bg-background shadow-sm">
            {/* Stacked Images */}
            <div className="relative">
              {/* Main drink image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <FadeImage
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-2 top-2 sm:left-4 sm:top-4 flex gap-2">
                  <span className="inline-block rounded-full bg-white/90 px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-semibold text-foreground">
                    {item.day}
                  </span>
                  <span className="inline-block rounded-full bg-purple-500 px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-semibold text-white">
                    {item.time}
                  </span>
                </div>
              </div>
              {/* Secondary venue image */}
              <div className="relative aspect-[16/6] overflow-hidden">
                <FadeImage
                  src={item.secondaryImage || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-purple-600">
                {item.name}
              </p>
              <h3 className="text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <Link
                href={item.bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-purple-600"
              >
                Book a Table
                <svg
                  className="h-4 w-4"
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
