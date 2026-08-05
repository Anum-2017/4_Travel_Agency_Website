"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { CalendarDays, Loader2, Send, Users } from "lucide-react";
import { destinations } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  phone: z
    .string()
    .min(7, "Enter a valid phone number")
    .regex(/^[+\d][\d\s\-()]*$/, "Enter a valid phone number"),
  destination: z.string().min(1, "Select a destination"),
  travelDate: z.string().min(1, "Pick a travel date"),
  travelers: z.string().min(1, "Select number of travelers"),
  message: z
    .string()
    .max(500, "Message must be under 500 characters")
    .optional(),
});

type FormValues = z.infer<typeof bookingSchema>;

const travelerOptions = ["1", "2", "3", "4", "5", "6+"];

export function BookingForm({
  compact = false,
  initialDestination = "",
}: {
  compact?: boolean;
  initialDestination?: string;
}) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      destination: initialDestination,
      travelDate: "",
      travelers: "2",
      message: "",
    },
  });

  const validDestinationIds = React.useMemo(
    () => new Set(destinations.map((d) => d.id)),
    []
  );

  React.useEffect(() => {
    if (initialDestination && validDestinationIds.has(initialDestination)) {
      setValue("destination", initialDestination);
    }
  }, [initialDestination, validDestinationIds, setValue]);

  async function onSubmit(values: FormValues) {
    await new Promise((r) => setTimeout(r, 1200));
    console.log("Booking submitted:", values);
    toast.success("Booking request received!", {
      description: `Thank you, ${values.name.split(" ")[0]}. Our travel experts will contact you within 24 hours.`,
    });
    reset({
      name: "",
      email: "",
      phone: "",
      destination: "",
      travelDate: "",
      travelers: "2",
      message: "",
    });
  }

  const fieldGrid = "grid gap-4 sm:grid-cols-2";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
      aria-label="Trip booking form"
    >
      <div className={fieldGrid}>
        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className="font-medium">
            Full Name
          </Label>
          <Input
            id="name"
            placeholder="John Carter"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email" className="font-medium">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            autoComplete="email"
            inputMode="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-4"}>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone" className="font-medium">
            Phone Number
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+92 300 0000000"
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          {errors.phone && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label className="font-medium">Number of Travelers</Label>
          <Controller
            control={control}
            name="travelers"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger aria-label="Number of travelers">
                  <Users className="size-4 text-muted-foreground" />
                  <SelectValue placeholder="Select travelers" />
                </SelectTrigger>
                <SelectContent>
                  {travelerOptions.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt} {opt === "1" ? "Traveler" : "Travelers"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.travelers && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errors.travelers.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="destination" className="font-medium">
            Destination / Package
          </Label>
          <Controller
            control={control}
            name="destination"
            render={({ field }) => (
              <Select value={field.value || undefined} onValueChange={field.onChange}>
                <SelectTrigger
                  id="destination"
                  aria-label="Destination"
                  aria-invalid={!!errors.destination}
                >
                  <SelectValue placeholder="Select a destination" />
                </SelectTrigger>
                <SelectContent>
                  {destinations.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.name}, {d.country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.destination && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errors.destination.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="travelDate" className="font-medium">
            Preferred Travel Date
          </Label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="travelDate"
              type="date"
              min={new Date().toISOString().split("T")[0]}
              className="pl-9"
              aria-invalid={!!errors.travelDate}
              {...register("travelDate")}
            />
          </div>
          {errors.travelDate && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errors.travelDate.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message" className="font-medium">
          Message{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Textarea
          id="message"
          placeholder="Tell us about your dream trip, special requests, or questions…"
          rows={4}
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && (
          <p role="alert" className="text-xs font-medium text-destructive">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className={cn("w-full", compact ? "sm:w-auto" : "sm:w-full")}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" />
            Sending request…
          </>
        ) : (
          <>
            <Send />
            Request Free Quote
          </>
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        No payment required now — our experts will craft a personalized
        itinerary within 24 hours.
      </p>
    </form>
  );
}
