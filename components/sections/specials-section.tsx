"use client";

import { FadeImage } from "@/components/fade-image";
import Link from "next/link";

const mothersDaySpecials = [
  {
    id: 1,
    name: "Upstate",
    title: "Mother's Day Dining Experience",
    description:
      "Treat Mom to something a little more special this May. Upstate is serving a beautifully curated 3-course dining experience for just $50 per person — the perfect excuse to slow down, celebrate, and create memories over great food and warm conversation. Running from 11 May to 31 May.",
    price: "$50",
    image: "/images/upstate.png",
    bookingLink: "https://wa.me/263787019493",
  },
  {
    id: 2,
    name: "Plunge Zimbabwe",
    title: "Relaxation for Two",
    description:
      "This Mother's Day, give Mom the gift she actually deserves: rest. Book yourself in for a sauna, body roll, or plunge session at Plunge Zimbabwe and your mother joins completely free. A calming, feel-good experience designed for relaxation, recovery, and quality time together. Available from 11 May to 15 May only.",
    price: "FREE for Mom",
    image: "/images/plunge.png",
    bookingLink: "https://wa.me/263775433307",
  },
  {
    id: 3,
    name: "The Firepit",
    title: "Celebrate Mom Properly",
    description:
      'Big family lunch? Intimate dinner? The Firepit has a Mother\'s Day package for every kind of celebration. Enjoy the "Me and Mom" 5-course experience with dessert and wine for just $35, or go bigger with family packages for 7 people from $125 and 12 people from $199 including drinks.',
    price: "From $35",
    image: "/images/firepit.png",
    bookingLink: "https://wa.me/263778347608",
  },
];

export function SpecialsSection() {
  return (
    <section id="specials" className="bg-background">
      {/* Section Title */}
      <div className="px-4 py-12 sm:px-6 text-center md:px-12 md:py-20 lg:px-20 lg:py-28 lg:pb-12">
        <span className="mb-4 inline-block rounded-full bg-pink-100 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-pink-700">
          Mother's Day Specials
        </span>
        <h2 className="mt-4 text-2xl sm:text-3xl font-medium tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Celebrate Mom.
          <br />
          She Deserves It.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-xs sm:text-sm text-muted-foreground">
          Make this Mother's Day unforgettable with these handpicked experiences
        </p>
      </div>

      {/* Specials Grid */}
      <div className="grid grid-cols-1 gap-6 sm:gap-8 px-4 sm:px-6 pb-12 sm:pb-16 md:grid-cols-3 md:px-12 md:pb-20 lg:px-20">
        {mothersDaySpecials.map((special) => (
          <div key={special.id} className="group">
            {/* Image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl sm:rounded-2xl">
              <FadeImage
                src={special.image || "/placeholder.svg"}
                alt={special.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                <span className="inline-block rounded-full bg-white/90 px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-semibold text-foreground">
                  {special.price}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="py-4 sm:py-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-pink-600">
                {special.name}
              </p>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                {special.title}
              </h3>
              <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                {special.description}
              </p>
              <Link
                href={special.bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 sm:mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-pink-600"
              >
                Book Now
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
