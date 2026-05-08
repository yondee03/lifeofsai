"use client";

import Link from "next/link";

const footerLinks = {
  explore: [
    { label: "Deals", href: "#deals" },
    { label: "Weekend", href: "#weekend" },
    { label: "Date Night", href: "#datenight" },
    { label: "Shop", href: "#shop" },
  ],
  about: [
    { label: "Hidden Gems", href: "#" },
    { label: "Book Me", href: "https://www.instagram.com/lifeo_ofsaii/" },
    { label: "Collaborations", href: "https://www.instagram.com/lifeo_ofsaii/" },
    { label: "Contact", href: "#" },
  ],
  service: [
    { label: "Instagram", href: "https://www.instagram.com/lifeo_ofsaii/" },
    { label: "WhatsApp", href: "#" },
    { label: "Ask Sai", href: "https://www.instagram.com/lifeo_ofsaii/" },
    { label: "Search", href: "#" },
  ],
};

export function FooterSection() {
  return (
    <footer className="bg-background">
      {/* Main Footer Content */}
      <div className="border-t border-border px-4 py-12 sm:px-6 md:px-12 md:py-20 lg:px-20 lg:py-24">
        <div className="grid grid-cols-2 gap-8 sm:gap-12 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <Link href="/" className="text-base md:text-lg font-medium text-foreground">
lifeo_ofsaii
            </Link>
            <p className="mt-4 max-w-xs text-xs sm:text-sm leading-relaxed text-muted-foreground">
              Find your vibe, live the moment. Curated dining, nightlife, and lifestyle experiences in Harare.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="mb-4 text-xs sm:text-sm font-medium text-foreground">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="mb-4 text-xs sm:text-sm font-medium text-foreground">About</h4>
            <ul className="space-y-3">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-xs sm:text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service */}
          <div>
            <h4 className="mb-4 text-xs sm:text-sm font-medium text-foreground">Service</h4>
            <ul className="space-y-3">
              {footerLinks.service.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-xs sm:text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border px-4 py-6 sm:px-6 md:px-12 lg:px-20">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-muted-foreground text-center md:text-left">
            2026 lifeo_ofsaii. All rights reserved.
          </p>

          

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Instagram
            </Link>
            <Link
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Twitter
            </Link>
            <Link
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              YouTube
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
