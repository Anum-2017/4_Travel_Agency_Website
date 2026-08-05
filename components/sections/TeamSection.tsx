import Image from "next/image";
import { Mail } from "lucide-react";
import { LinkedinIcon } from "@/components/icons/social";
import { team } from "@/lib/data";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

export function TeamSection() {
  return (
    <section className="bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Meet the Team"
          title="The people behind your perfect trip"
          description="Explorers, designers, and obsessives — the crew that turns your travel dreams into detailed plans."
        />

        <AnimatedSection className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <AnimatedItem key={member.id} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-3xl border bg-card transition-all duration-200 hover:-translate-y-1.5 hover:shadow-2xl">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={member.avatar}
                    alt={`Portrait of ${member.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs font-medium tracking-widest text-sky-100 uppercase">
                      {member.role}
                    </p>
                    <h3 className="font-display text-2xl font-bold drop-shadow">
                      {member.name}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-col gap-3 p-5">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t pt-4">
                    <div className="flex gap-2">
                      <a
                        href="#"
                        aria-label={`LinkedIn profile of ${member.name}`}
                        className="flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                      >
                        <LinkedinIcon className="size-4" />
                      </a>
                      <a
                        href="#"
                        aria-label={`Email ${member.name}`}
                        className="flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                      >
                        <Mail className="size-4" />
                      </a>
                    </div>
                    <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      10+ trips
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
