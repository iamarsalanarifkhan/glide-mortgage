import Image from "next/image";
import { ContactForm } from "./ContactForm";
import { Reveal } from "../shared/Reveal";
import GridBackgroundDemo from "../ui/grid-background-demo";

export const Contact = ({ light = false }: { light?: boolean }) => {
  return (
    <section
      id="contact-us"
      className={`py-26 relative ${light ? "bg-ivory-2" : "bg-brand-950"}`}
    >
      {!light && (
        <div className="absolute inset-0 z-0">
          <GridBackgroundDemo />
        </div>
      )}
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal type="scale">
          <div className="grid overflow-hidden rounded-[30px] border border-gold-dark shadow-2xl lg:grid-cols-[1fr_1.05fr]">
            <div className="relative flex min-h-[300px] flex-col justify-end bg-brand-900 px-6 py-9 lg:min-h-[420px] lg:px-11 lg:py-14 overflow-hidden">
              <Image
                src="/images/contact.jpg"
                alt=""
                fill
                className="object-cover animate-kenburns motion-reduce:animate-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-brand-950/95 from-15% to-brand-950/50"
              />
              <div className="relative z-10">
                <h2 className="font-heading text-[clamp(34px,4vw,52px)] leading-[1.08] font-semibold text-white">
                  Ready to Make Your Next Move?
                </h2>
                <p className="mt-4 text-muted-text">
                  Tell us a little about your plans. Our mortgage advisors can
                  help you explore suitable options and understand your next
                  steps.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-ivory px-6 py-8 lg:px-11 lg:py-12">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
