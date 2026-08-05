"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  MapPinned,
  Plane,
  Search,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const featuredSpots = [
  { name: "Santorini", country: "Greece", rating: 4.9, img: "photo-1613395877344-13d4a8e0d49e" },
  { name: "Bali", country: "Indonesia", rating: 4.8, img: "photo-1537996194471-e657df975ab4" },
  { name: "Swiss Alps", country: "Switzerland", rating: 4.9, img: "photo-1506905925346-21bda4d32df4" },
  { name: "Dubai", country: "UAE", rating: 4.7, img: "photo-1512453979798-5ea266f8880c" },
  { name: "Kyoto", country: "Japan", rating: 4.8, img: "photo-1493976040374-85c8e12f0c0e" },
  { name: "Maldives", country: "Indian Ocean", rating: 5.0, img: "photo-1514282401047-d79a71a590e8" },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Ken Burns background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.12] }}
          transition={{ duration: 24, ease: "easeOut" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2400&q=80"
            alt="Snow-capped mountain peaks above an alpine lake at sunrise"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-950/50 via-transparent to-orange-950/30" />

        {/* Aurora orbs */}
        <motion.div
          className="absolute -top-32 -left-32 size-96 rounded-full bg-sky-400/25 blur-3xl"
          animate={prefersReducedMotion ? undefined : { x: [0, 60, 0], y: [0, 30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-40 bottom-1/4 size-[28rem] rounded-full bg-orange-400/20 blur-3xl"
          animate={prefersReducedMotion ? undefined : { x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        variants={container}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 pt-32 pb-16 text-center sm:px-6 sm:pt-36"
      >
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-white uppercase backdrop-blur-md sm:text-sm">
            <Sparkles className="size-4 text-amber-300" />
            Explore The World Beyond Imagination
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display mt-6 max-w-4xl text-5xl leading-[1.05] font-bold tracking-tight text-white text-balance sm:text-7xl lg:text-8xl"
        >
          Journey to the{" "}
          <span className="relative inline-block bg-gradient-to-r from-sky-300 via-cyan-200 to-orange-300 bg-clip-text text-transparent">
            Extraordinary
            <motion.svg
              viewBox="0 0 300 20"
              className="absolute -bottom-3 left-0 w-full text-orange-400/70"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M2 14 Q 80 4, 150 10 T 298 8"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.8 }}
              />
            </motion.svg>
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-sky-100/90 sm:text-lg lg:text-xl"
        >
          Hand-crafted luxury escapes across breathtaking beaches, towering
          mountains, and hidden cultural gems — designed entirely around you.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button asChild size="xl" className="w-full bg-accent text-accent-foreground shadow-xl shadow-orange-950/40 hover:bg-accent/90 sm:w-auto">
            <Link href="/destinations">
              <MapPinned />
              Explore Destinations
            </Link>
          </Button>
          <Button
            asChild
            size="xl"
            variant="outline"
            className="group w-full border-white/40 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 sm:w-auto"
          >
            <Link href="/packages">
              View Tour Packages
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>

        {/* Quick search bar */}
        <motion.div variants={item} className="mt-14 w-full max-w-3xl">
          <div className="glass-strong grid grid-cols-1 gap-2 rounded-2xl p-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:gap-3">
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
              <MapPinned className="size-5 shrink-0 text-primary" />
              <div className="text-left">
                <p className="text-xs font-semibold text-muted-foreground uppercase">Destination</p>
                <p className="truncate text-sm font-medium">Where to?</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
              <CalendarDays className="size-5 shrink-0 text-primary" />
              <div className="text-left">
                <p className="text-xs font-semibold text-muted-foreground uppercase">Travel Date</p>
                <p className="text-sm font-medium">Flexible dates</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
              <Users className="size-5 shrink-0 text-primary" />
              <div className="text-left">
                <p className="text-xs font-semibold text-muted-foreground uppercase">Travelers</p>
                <p className="text-sm font-medium">2 travelers</p>
              </div>
            </div>
            <Button asChild className="h-full gap-2">
              <Link href="/contact">
                <Search className="size-4" />
                <span className="sm:hidden">Search Trips</span>
                <span className="hidden sm:inline">Search</span>
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-sky-100/80"
        >
          <span className="flex items-center gap-2">
            <Plane className="size-4 text-orange-300" /> 120+ Countries
          </span>
          <span className="flex items-center gap-2">
            <MapPinned className="size-4 text-orange-300" /> 25,000+ Happy Travelers
          </span>
          <span className="flex items-center gap-2">
            <Star className="size-4 fill-amber-300 text-amber-300" /> 4.9/5 Avg. Rating
          </span>
        </motion.div>
      </motion.div>

      {/* Floating destination chips */}
      <div className="pointer-events-none absolute inset-0 z-[5] hidden xl:block">
        <motion.div
          className="absolute top-1/4 left-[6%]"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: prefersReducedMotion ? 0 : [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
        >
          <HeroChip name="Santorini" country="Greece" rating={4.9} img="photo-1613395877344-13d4a8e0d49e" />
        </motion.div>
        <motion.div
          className="absolute right-[5%] bottom-1/3"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: prefersReducedMotion ? 0 : [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <HeroChip name="Swiss Alps" country="Switzerland" rating={4.9} img="photo-1506905925346-21bda4d32df4" />
        </motion.div>
        <motion.div
          className="absolute right-[18%] bottom-[18%]"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: prefersReducedMotion ? 1 : [1, 1.06, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <div className="glass-strong flex items-center gap-3 rounded-2xl px-4 py-3">
            <div className="flex -space-x-2">
              {["from-rose-400 to-orange-400", "from-sky-400 to-cyan-400", "from-emerald-400 to-teal-400"].map(
                (g, i) => (
                  <span
                    key={i}
                    className={`flex size-7 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br text-[10px] font-bold text-white ${g}`}
                  >
                    {["S", "J", "A"][i]}
                  </span>
                )
              )}
            </div>
            <div>
              <p className="text-sm font-semibold">12,400+ reviews</p>
              <div className="flex items-center gap-1 text-xs text-amber-500">
                <Star className="size-3 fill-current" />
                <Star className="size-3 fill-current" />
                <Star className="size-3 fill-current" />
                <Star className="size-3 fill-current" />
                <Star className="size-3 fill-current" />
                <span className="ml-1 text-muted-foreground">5.0</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom marquee strip */}
      <div className="relative z-10 border-t border-white/15 bg-black/20 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-hidden px-4 py-3.5 sm:px-6 lg:px-8">
          <p className="shrink-0 text-xs font-semibold tracking-widest text-sky-200 uppercase">
            Trending
          </p>
          <div className="flex flex-1 gap-8 overflow-hidden">
            <motion.div
              className="flex shrink-0 gap-8"
              animate={prefersReducedMotion ? undefined : { x: [0, -240] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            >
              {featuredSpots.map((s) => (
                <Link
                  key={s.name}
                  href={`/destinations?category=all`}
                  className="flex shrink-0 items-center gap-2 text-sm text-sky-100/90 transition-colors hover:text-white"
                >
                  <span className="flex size-6 items-center justify-center rounded-md overflow-hidden">
                    <Image
                      src={`https://images.unsplash.com/${s.img}?auto=format&fit=crop&w=60&q=60`}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6 object-cover"
                    />
                  </span>
                  {s.name}
                  <span className="flex items-center gap-0.5 text-xs text-amber-300">
                    <Star className="size-3 fill-current" /> {s.rating}
                  </span>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute right-6 bottom-24 z-10 hidden flex-col items-center gap-2 lg:flex"
        animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] font-medium tracking-[0.3em] text-sky-200 uppercase [writing-mode:vertical-lr]">
          Scroll
        </span>
        <span className="block h-10 w-px bg-gradient-to-b from-sky-200 to-transparent" />
      </motion.div>
    </section>
  );
}

function HeroChip({
  name,
  country,
  rating,
  img,
}: {
  name: string;
  country: string;
  rating: number;
  img: string;
}) {
  return (
    <div className="glass-strong flex w-56 items-center gap-3 rounded-2xl p-3 shadow-xl">
      <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
        <Image
          src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=120&q=70`}
          alt=""
          width={56}
          height={56}
          className="size-14 object-cover"
        />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-foreground">{name}</p>
        <p className="truncate text-xs text-muted-foreground">{country}</p>
        <div className="mt-0.5 flex items-center gap-1 text-xs text-amber-500">
          <Star className="size-3 fill-current" />
          <span className="font-semibold text-foreground">{rating}</span>
        </div>
      </div>
    </div>
  );
}
