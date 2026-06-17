"use client";

import { Star, Quote } from "lucide-react";

import { testimonials } from "@/lib/data/testimonials";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function TestimonialsSection() {
  return (
    <section className="section bg-secondary-900" aria-labelledby="testimonials-heading">
      <div className="container-tight">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-400">
              Customer Reviews
            </p>
            <h2 id="testimonials-heading" className="mt-2 text-3xl text-white sm:text-4xl">
              What Our Customers Say
            </h2>
          </div>
          <div className="flex items-center gap-1 text-primary-400" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-current" />
            ))}
          </div>
        </div>

        <Carousel className="mt-10">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id}>
                <Card className="h-full border-0 bg-secondary-800">
                  <CardContent className="flex h-full flex-col p-6">
                    <Quote className="h-8 w-8 text-primary-500" aria-hidden="true" />
                    <div className="mt-3 flex items-center gap-1 text-primary-400" aria-label={`${testimonial.rating} out of 5 stars`}>
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary-200">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                    <div className="mt-5 flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-white">{testimonial.name}</p>
                        <p className="text-xs text-secondary-400">
                          {testimonial.location}
                          {testimonial.vehicle ? ` · ${testimonial.vehicle}` : ""}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex justify-center gap-3">
            <CarouselPrevious className="border-secondary-700 bg-secondary-800 text-white hover:bg-secondary-700" />
            <CarouselNext className="border-secondary-700 bg-secondary-800 text-white hover:bg-secondary-700" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
