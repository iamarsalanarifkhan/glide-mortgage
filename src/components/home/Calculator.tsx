import Image from "next/image";
import { SectionHeader } from "../shared/SectionHeader";
import { Reveal } from "../shared/Reveal";
import { CalculatorCard } from "../shared/CalculatorCard";

export const Calculator = ({ light = false }: { light?: boolean }) => {
  return (
    <section
      id="calculator"
      className={`relative overflow-hidden py-26 ${
        light ? "bg-ivory-2" : "bg-brand-950"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,#C9AE7726,transparent_65%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal type="left">
          <div>
            <SectionHeader
              dark={!light}
              label="Mortgage Calculator"
              title="Know What Your Home Could Cost Each Month"
              description="Estimate your monthly mortgage repayment before you start house hunting. Enter your loan amount, interest rate and loan term to explore your budget."
            />

            <div className="relative mt-8 h-52 overflow-hidden rounded-[26px] bg-brand-900">
              <Image
                src="/images/calculator.jpg"
                alt=""
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-brand-950/50 to-transparent"
              />
            </div>
          </div>
        </Reveal>

        <Reveal type="right" delay={0.15}>
          <CalculatorCard light={light} />
        </Reveal>
      </div>
    </section>
  );
};
