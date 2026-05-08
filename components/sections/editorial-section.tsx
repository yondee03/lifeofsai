"use client";

const specs = [
  { label: "Budget", value: "Casual" },
  { label: "Premium", value: "Luxury" },
  { label: "Date Night", value: "Vibes" },
  { label: "Hidden Gems", value: "Unique" },
];

export function EditorialSection() {
  return (
    <section className="bg-background">
      {/* Newsletter Banner */}
      

      {/* Decorative Icons */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 pb-12 sm:pb-16 md:pb-20">
        
        
      </div>

      {/* Specs Grid */}
      <div className="grid grid-cols-2 border-t border-border md:grid-cols-4">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="border-b border-r border-border p-4 sm:p-6 md:p-8 text-center last:border-r-0 md:border-b-0"
          >
            <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
              {spec.label}
            </p>
            <p className="font-medium text-foreground text-2xl sm:text-3xl md:text-4xl">
              {spec.value}
            </p>
          </div>
        ))}
      </div>


    </section>
  );
}
