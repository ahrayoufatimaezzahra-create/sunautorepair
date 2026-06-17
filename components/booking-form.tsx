"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarCheck, CheckCircle2, Loader2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { services } from "@/lib/data/services";

const timeSlots = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number.")
    .regex(/^[0-9+()\-\s]+$/, "Please enter a valid phone number."),
  service: z.string().min(1, "Please select a service."),
  vehicle: z.string().min(2, "Please tell us your vehicle's year, make, and model."),
  date: z.string().min(1, "Please select a preferred date."),
  time: z.string().min(1, "Please select a preferred time."),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function BookingForm() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
  });

  async function onSubmit(values: BookingFormValues) {
    // Simulate network request. In production, wire this up to an API
    // route (e.g. /api/booking) that creates an appointment or sends
    // a notification to the service team.
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log("Booking submission", values);
    reset();
  }

  const todayIso = new Date().toISOString().split("T")[0];

  if (isSubmitSuccessful) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-primary-200 bg-primary-50 p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-primary-600" aria-hidden="true" />
        <h3 className="text-lg font-semibold text-secondary-900">Appointment Requested!</h3>
        <p className="text-sm text-secondary-600">
          We've received your request and will contact you shortly to confirm your appointment
          time.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="booking-name">Full Name</Label>
          <Input
            id="booking-name"
            autoComplete="name"
            className="mt-1.5"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "booking-name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="booking-name-error" className="mt-1.5 text-sm text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="booking-phone">Phone Number</Label>
          <Input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "booking-phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="booking-phone-error" className="mt-1.5 text-sm text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="booking-email">Email Address</Label>
        <Input
          id="booking-email"
          type="email"
          autoComplete="email"
          className="mt-1.5"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "booking-email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <p id="booking-email-error" className="mt-1.5 text-sm text-destructive">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="booking-vehicle">Vehicle (Year, Make, Model)</Label>
        <Input
          id="booking-vehicle"
          placeholder="e.g. 2018 Honda CR-V"
          className="mt-1.5"
          aria-invalid={!!errors.vehicle}
          aria-describedby={errors.vehicle ? "booking-vehicle-error" : undefined}
          {...register("vehicle")}
        />
        {errors.vehicle && (
          <p id="booking-vehicle-error" className="mt-1.5 text-sm text-destructive">
            {errors.vehicle.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="booking-service">Service Needed</Label>
        <Controller
          control={control}
          name="service"
          render={({ field }) => (
            <Select onValueChange={field.onChange} value={field.value}>
              <SelectTrigger id="booking-service" className="mt-1.5" aria-invalid={!!errors.service}>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.slug} value={service.name}>
                    {service.name}
                  </SelectItem>
                ))}
                <SelectItem value="Not sure / general inspection">
                  Not sure / general inspection
                </SelectItem>
              </SelectContent>
            </Select>
          )}
        />
        {errors.service && (
          <p className="mt-1.5 text-sm text-destructive">{errors.service.message}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="booking-date">Preferred Date</Label>
          <Input
            id="booking-date"
            type="date"
            min={todayIso}
            className="mt-1.5"
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "booking-date-error" : undefined}
            {...register("date")}
          />
          {errors.date && (
            <p id="booking-date-error" className="mt-1.5 text-sm text-destructive">
              {errors.date.message}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="booking-time">Preferred Time</Label>
          <Controller
            control={control}
            name="time"
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger id="booking-time" className="mt-1.5" aria-invalid={!!errors.time}>
                  <SelectValue placeholder="Select a time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.time && (
            <p className="mt-1.5 text-sm text-destructive">{errors.time.message}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="booking-notes">Additional Notes (optional)</Label>
        <Textarea
          id="booking-notes"
          className="mt-1.5"
          placeholder="Describe the issue or any special requests..."
          {...register("notes")}
        />
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Submitting...
          </>
        ) : (
          <>
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            Request Appointment
          </>
        )}
      </Button>
      <p className="text-center text-xs text-secondary-500">
        This is a request, not a confirmed appointment. Our team will contact you to confirm
        availability.
      </p>
    </form>
  );
}
