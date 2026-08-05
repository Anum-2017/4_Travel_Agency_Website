"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { destinations, categoryLabels } from "@/lib/data";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";
import { DestinationCard } from "@/components/cards/DestinationCard";
import { Input } from "@/components/ui/input";

const categories: ("all" | Category)[] = [
  "all",
  "beaches",
  "mountains",
  "adventure",
  "luxury",
  "cultural",
];

export function DestinationBrowser({
  initialCategory = "all",
}: {
  initialCategory?: "all" | Category;
}) {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"all" | Category>(
    initialCategory
  );

  const filtered = destinations.filter((d) => {
    const matchesCategory = category === "all" || d.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations…"
            aria-label="Search destinations"
            className="pl-9"
          />
        </div>

        <div
          className="flex items-center gap-1 overflow-x-auto rounded-lg border bg-card p-1"
          role="group"
          aria-label="Filter by category"
        >
          <SlidersHorizontal className="ml-2 mr-1 size-4 shrink-0 text-muted-foreground" />
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                "shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer",
                category === c
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {c === "all" ? "All" : categoryLabels[c]}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        Showing{" "}
        <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
        {filtered.length === 1 ? "destination" : "destinations"}
        {category !== "all" && (
          <>
            {" "}
            in <span className="font-semibold text-foreground">{categoryLabels[category]}</span>
          </>
        )}
      </p>

      <AnimatePresence mode="popLayout">
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence>
              {filtered.map((destination) => (
                <motion.div
                  key={destination.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <DestinationCard destination={destination} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 flex flex-col items-center gap-3 text-center"
          >
            <div className="flex size-16 items-center justify-center rounded-2xl bg-muted">
              <Search className="size-7 text-muted-foreground" />
            </div>
            <h3 className="font-display text-xl font-semibold">
              No destinations found
            </h3>
            <p className="max-w-sm text-sm text-muted-foreground">
              Try a different search term or category — the perfect escape is
              out there.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
