import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { Reveal } from "@/components/shared/Reveal";

export const metadata: Metadata = {
  title: "Mortgage FAQs in Dubai | Glide Mortgage",
  description:
    "Find answers to common mortgage questions about eligibility, down payments, pre-approval and home financing in Dubai and the UAE.",
};

const FaqsPage = () => {
  return (
    <main className="bg-ivory">
      {/* Banner */}
      <section className="relative h-100 overflow-hidden bg-brand-950 lg:h-138">
        <Image
          src="/images/calculator.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-brand-950/80" />

        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pt-20">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Frequently Asked Questions
          </p>

          <h1 className="max-w-2xl font-heading text-5xl leading-[1.05] font-semibold text-white sm:text-6xl lg:text-7xl">
            Your Questions. Answered.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-2 sm:text-lg">
            Get clear answers to common questions about buying and financing
            property in the UAE.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        aria-label="Mortgage frequently asked questions"
        className="bg-ivory-2 py-16 lg:py-26"
      >
        <div className="mx-auto max-w-7xl px-6">
          <FaqAccordion className="mx-auto max-w-[960px]" />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-brand-950 py-16 text-center lg:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <h2 className="font-heading text-4xl font-semibold text-white sm:text-5xl">
              Still Have Questions?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ivory-2">
              Speak with our mortgage advisors for guidance tailored to your
              needs.
            </p>

            <Link
              href="/contact-us"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-light"
            >
              Contact Us
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default FaqsPage;
