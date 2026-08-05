import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { AnimatedSection, AnimatedItem } from "@/components/shared/AnimatedSection";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Our Office",
    lines: ["128 Horizon Avenue, Suite 400", "Karachi, Pakistan"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+92 300 123 4567", "+92 21 3456 7890"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["hello@wandervista.com", "bookings@wandervista.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Mon–Sat: 9:00 AM – 7:00 PM", "Sunday: Closed"],
  },
];

export function ContactSection({
  initialDestination = "",
}: {
  initialDestination?: string;
}) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Booking form */}
          <div className="lg:col-span-3">
            <AnimatedSection>
              <AnimatedItem>
                <div className="flex items-start gap-4">
                  <span className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-lg sm:flex">
                    <MessageCircle className="size-7" />
                  </span>
                  <div>
                    <h2 className="font-display text-3xl font-bold">
                      Request a free travel quote
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                      Fill out the form and our destination experts will reach
                      out within 24 hours with a tailor-made itinerary — no
                      payment required.
                    </p>
                  </div>
                </div>
              </AnimatedItem>
              <AnimatedItem className="mt-8">
                <div className="relative overflow-hidden rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
                  <div className="absolute -top-20 -right-20 size-52 rounded-full bg-sky-400/10 blur-3xl" />
                  <div className="relative">
                    <BookingForm initialDestination={initialDestination} />
                  </div>
                </div>
              </AnimatedItem>
            </AnimatedSection>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2">
            <AnimatedSection className="flex h-full flex-col gap-4">
              <AnimatedItem>
                <div className="rounded-3xl bg-gradient-to-br from-sky-700 via-sky-600 to-cyan-500 p-7 text-white shadow-xl">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="size-7" />
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        Talk to a travel expert
                      </h3>
                      <p className="text-sm text-sky-100">
                        Average response time: under 2 minutes
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-2">
                    {[
                      "WhatsApp & live chat 24/7",
                      "Free itinerary consultations",
                      "Multi-language support",
                    ].map((line) => (
                      <p key={line} className="flex items-center gap-2 text-sm text-sky-50">
                        <span className="size-1.5 rounded-full bg-amber-300" />
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </AnimatedItem>

              {contactInfo.map((info) => (
                <AnimatedItem key={info.title}>
                  <div className="group flex items-start gap-4 rounded-2xl border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow transition-transform duration-200 group-hover:scale-110">
                      <info.icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold">
                        {info.title}
                      </h3>
                      {info.lines.map((line) => (
                        <p key={line} className="text-sm text-muted-foreground">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <AnimatedSection>
          <AnimatedItem>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-bold">
                  Find us on the map
                </h2>
                <p className="mt-1 text-muted-foreground">
                  Drop by for a coffee and a conversation about your next trip.
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="size-2 rounded-full bg-emerald-500" />
                Currently open
              </div>
            </div>
            <div className="relative mt-6 h-[320px] w-full overflow-hidden rounded-3xl border bg-muted shadow-sm sm:aspect-[16/7] sm:h-auto">
              <Image
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=2000&q=80"
                alt="Stylized world map illustration"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 flex items-start gap-3 rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur dark:bg-black/50">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold">
                    WanderVista Travels HQ
                  </p>
                  <p className="text-xs text-muted-foreground">
                    128 Horizon Avenue, Suite 400, Karachi
                  </p>
                </div>
              </div>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </section>
    </>
  );
}
