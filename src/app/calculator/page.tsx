import Image from "next/image";
import { CalculatorCard } from "@/components/shared/CalculatorCard";

const paymentFactors = [
  {
    title: "Loan amount",
    description: "The amount you borrow from the bank after your down payment.",
  },
  {
    title: "Interest rate",
    description: "Even a small change in the rate changes your monthly cost.",
  },
  {
    title: "Loan term",
    description:
      "A longer term lowers the monthly payment but usually costs more in total.",
  },
];

const CalculatorPage = () => {
  return (
    <main className="relative bg-ivory">
      {/* Banner background */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-100 overflow-hidden bg-brand-950 lg:h-138"
      >
        <Image
          src="/images/calculator.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-brand-950/80" />
      </div>

      {/* Page layout */}
      <div className="relative mx-auto grid max-w-7xl gap-x-20 px-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Banner heading */}
        <section className="flex h-100 flex-col justify-center pt-20 lg:col-start-1 lg:row-start-1 lg:h-138">
          <h1 className="max-w-2xl font-heading text-5xl leading-[1.05] font-semibold text-white sm:text-6xl lg:text-7xl">
            Plan your monthly payment
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory-2 sm:text-lg">
            See what your home loan could cost before you start viewing
            properties.
          </p>
        </section>

        {/* Calculator card */}
        <div className="relative z-10 mt-8 self-start lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-55">
          <CalculatorCard light innerPage />
        </div>

        {/* Payment information */}
        <section className="py-16 lg:col-start-1 lg:row-start-2 lg:pt-20 lg:pb-28">
          <h2 className="mb-8 font-heading text-4xl font-semibold text-ink lg:text-[42px]">
            What shapes your payment
          </h2>

          <div>
            {paymentFactors.map((factor) => (
              <div
                key={factor.title}
                className="border-t border-gold-dark/50 py-5"
              >
                <h3 className="font-heading text-3xl font-semibold text-ink">
                  {factor.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default CalculatorPage;
