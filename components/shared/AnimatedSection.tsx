"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const StaggerContext = React.createContext<number | null>(null);

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
}

export function AnimatedSection({ children, className }: AnimatedSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <div className={cn(className)}>
      {React.Children.map(children, (child, i) => (
        <StaggerContext.Provider key={i} value={i}>
          {child}
        </StaggerContext.Provider>
      ))}
    </div>
  );
}

interface AnimatedItemProps {
  children: React.ReactNode;
  className?: string;
}

export function AnimatedItem({ children, className }: AnimatedItemProps) {
  const prefersReducedMotion = useReducedMotion();
  const index = React.useContext(StaggerContext);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        type: "spring",
        stiffness: 90,
        damping: 18,
        delay: index != null ? index * 0.12 : 0,
      }}
    >
      {children}
    </motion.div>
  );
}
