"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { travelPackages, categoryLabels } from "@/lib/data";
import type { Category } from "@/lib/types";
import { PackageCard } from "@/components/cards/PackageCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categories: ("all" | Category)[] = [
  "all",
  "beaches",
  "mountains",
  "adventure",
  "luxury",
  "cultural",
];

export function PackageBrowser() {
  const [category, setCategory] = React.useState<"all" | Category>("all");

  const filtered = travelPackages.filter(
    (p) => category === "all" || p.category === category
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Tabs
        value={category}
        onValueChange={(v) => setCategory(v as "all" | Category)}
      >
        <TabsList className="h-auto w-full flex-wrap gap-1 p-1.5">
          {categories.map((c) => (
            <TabsTrigger
              key={c}
              value={c}
              className="flex-none rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {c === "all" ? "All Packages" : categoryLabels[c]}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <AnimatePresence mode="wait">
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="mt-10"
        >
          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          ) : (
            <p className="mt-16 text-center text-muted-foreground">
              No packages in this category yet — check back soon.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
