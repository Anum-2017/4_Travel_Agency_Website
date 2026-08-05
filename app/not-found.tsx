import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-4 pt-20 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-orange-500 text-white shadow-lg">
        <Compass className="size-8" />
      </div>
      <div>
        <h1 className="font-display text-6xl font-bold text-gradient">
          404
        </h1>
        <h2 className="font-display mt-2 text-2xl font-bold">
          This destination doesn&apos;t exist
        </h2>
        <p className="mt-2 text-muted-foreground">
          The page you&apos;re looking for has wandered off the map. Let&apos;s
          get you back on track.
        </p>
      </div>
      <div className="flex gap-3">
        <Button asChild>
          <Link href="/">Back to Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/destinations">Explore Destinations</Link>
        </Button>
      </div>
    </div>
  );
}
