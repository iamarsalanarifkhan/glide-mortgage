import Image from "next/image";
import { Contact } from "@/components/home/Contact";

const ContactPage = () => {
  return (
    <main>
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
          <h1 className="max-w-2xl font-heading text-5xl leading-[1.05] font-semibold text-white sm:text-6xl lg:text-7xl">
            Contact Our Mortgage Advisors
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-2 sm:text-lg">
            Share your property plans with us and we&apos;ll help you understand
            your mortgage options and next steps.
          </p>
        </div>
      </section>

      <Contact light />
    </main>
  );
};

export default ContactPage;
