import { testimonials } from "@/data/testimonials"
import { SectionHeader } from "../shared/SectionHeader"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { TestimonialCard } from "./TestimonialCard";
import { Reveal } from "../shared/Reveal";
import { DotBackground } from "../shared/DotBackground";

export const Testimonials = () => {
  return (
    <section className="bg-ivory py-26 text-ink relative overflow-hidden">
      <DotBackground />
      <div className="mx-auto max-w-7xl px-6 relative">
        <Reveal type="blur">
          <SectionHeader
            label="Testimonials"
            title="Real Stories. Real Homeowners."
            description="Hear from customers who have worked with Glide Mortgage on their property financing journey."
          />
        </Reveal>
        <Reveal type="scale">
          <Carousel opts={{ align: "start" }} className="mt-13">
            <CarouselContent>
              {testimonials.map((testimonial) => {
                return (
                  <CarouselItem
                    key={testimonial.id}
                    className="basis-full md:basis-1/2 lg:basis-1/3"
                  >
                    <TestimonialCard testimonial={testimonial} />
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <div className="mt-8 flex gap-3">
              <CarouselPrevious className="static translate-y-0 border-gold-dark bg-transparent text-ink hover:bg-brand-950 hover:text-white active:bg-brand-950 active:text-white" />
              <CarouselNext className="static translate-y-0 border-gold-dark bg-transparent text-ink hover:bg-brand-950 hover:text-white active:bg-brand-950 active:text-white" />
            </div>
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}
