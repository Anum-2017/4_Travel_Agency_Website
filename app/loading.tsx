import { Compass } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <div className="relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-orange-500 text-white shadow-lg">
        <Compass className="size-7 animate-spin" style={{ animationDuration: "1.5s" }} />
      </div>
      <p className="font-display text-lg font-semibold">
        Wander<span className="text-gradient">Vista</span>
      </p>
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-2 animate-bounce rounded-full bg-primary"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
