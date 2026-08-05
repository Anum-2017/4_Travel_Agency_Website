"use client";

import * as React from "react";
import { toast } from "sonner";
import { Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

export function Newsletter() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!email) {
      setError("Email is required");
      return;
    }
    if (!valid) {
      setError("Enter a valid email address");
      return;
    }
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEmail("");
      toast.success("Subscribed!", {
        description: "Get ready for exclusive travel deals in your inbox.",
      });
    }, 800);
  }

  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-600 via-cyan-500 to-sky-700 dark:from-sky-900 dark:via-cyan-900 dark:to-sky-950" />
      <div className="absolute -top-24 -right-24 size-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-orange-400/20 blur-3xl" />

      <AnimatedSection className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <AnimatedItem>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-white uppercase backdrop-blur">
            <Mail className="size-3.5" />
            Stay Inspired
          </span>
        </AnimatedItem>
        <AnimatedItem>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
            Join the WanderVista Insider List
          </h2>
        </AnimatedItem>
        <AnimatedItem>
          <p className="mx-auto mt-4 max-w-xl text-base text-sky-100 sm:text-lg">
            Get exclusive deals, hidden-gem destinations, and travel
            inspiration delivered to your inbox. No spam — just wanderlust.
          </p>
        </AnimatedItem>
        <AnimatedItem>
          <form
            onSubmit={onSubmit}
            noValidate
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <div className="flex-1">
              <Label htmlFor="newsletter-email" className="sr-only">
                Email address
              </Label>
              <Input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                aria-invalid={!!error}
                className="h-12 border-white/40 bg-white/15 text-white placeholder:text-sky-200 backdrop-blur"
              />
              {error && (
                <p role="alert" className="mt-2 text-left text-xs font-medium text-amber-200">
                  {error}
                </p>
              )}
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="bg-accent text-accent-foreground shadow-lg hover:bg-accent/90"
            >
              {loading ? "Subscribing…" : (
                <>
                  Subscribe <Send />
                </>
              )}
            </Button>
          </form>
        </AnimatedItem>
      </AnimatedSection>
    </section>
  );
}
