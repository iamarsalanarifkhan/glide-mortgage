"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatedNumber } from "@/lib/AnimatedNumber";
import { goldButton } from "@/lib/button-styles";

type CalculatorCardProps = {
  light?: boolean;
  innerPage?: boolean;
};

export const CalculatorCard = ({
  light = false,
  innerPage = false,
}: CalculatorCardProps) => {
  const [loan, setLoan] = useState(1220000);
  const [rate, setRate] = useState(4.25);
  const [years, setYears] = useState(25);

  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  const isValid = loan > 0 && rate >= 0 && years > 0;

  let monthlyPayment = 0;

  if (isValid) {
    monthlyPayment =
      rate === 0
        ? loan / months
        : (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
  }

  const inputClass = innerPage
    ? "w-full border-b border-gold bg-transparent pb-2 text-2xl text-ink focus:border-gold-dark focus:outline-none"
    : `w-full rounded-xl border px-4 py-3.5 focus:border-gold-dark focus:outline-none ${
        light
          ? "border-gold-light bg-ivory text-ink"
          : "border-brand-700 bg-brand-950 text-white"
      }`;

  const labelClass = light || innerPage ? "text-ink-soft" : "text-muted-text";

  return (
    <div
      className={`rounded-3xl p-6 sm:p-8.5 ${
        innerPage
          ? "bg-white shadow-2xl"
          : light
            ? "border border-gold-light bg-white shadow-xl"
            : "border border-gold/35 bg-brand-900 shadow-2xl"
      }`}
    >
      <div className="mb-5">
        <label htmlFor="loan" className={`mb-2 block text-sm ${labelClass}`}>
          Loan amount (AED)
        </label>

        <input
          id="loan"
          type="number"
          min={1}
          value={loan}
          onChange={(e) => setLoan(Number(e.target.value))}
          className={inputClass}
        />
      </div>

      <div className="mb-5">
        <label htmlFor="rate" className={`mb-2 block text-sm ${labelClass}`}>
          Annual interest rate (%)
        </label>

        <input
          id="rate"
          type="number"
          min={0}
          step="0.05"
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
          className={inputClass}
        />
      </div>

      <div className="mb-6">
        <div className="mb-2 flex justify-between text-sm">
          <label htmlFor="years" className={labelClass}>
            Term length
          </label>

          <span
            className={`font-semibold ${
              light || innerPage ? "text-ink" : "text-white"
            }`}
          >
            {years} years
          </span>
        </div>

        <input
          id="years"
          type="range"
          min={3}
          max={25}
          step={1}
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
          className="w-full accent-gold"
        />
      </div>

      <div
        className={
          innerPage
            ? "mb-6 rounded-2xl bg-brand-950 p-6"
            : `border-t pt-5.5 ${
                light ? "border-gold-light" : "border-brand-700"
              }`
        }
      >
        <p className={`text-sm ${innerPage ? "text-ivory-2" : labelClass}`}>
          Estimated monthly repayment
        </p>

        <p
          aria-live="polite"
          className={`my-1 text-4xl leading-[1.1] font-semibold sm:text-[52px] ${
            innerPage
              ? "text-gold-light"
              : light
                ? "text-brand-900"
                : "text-gold-light"
          }`}
        >
          AED {isValid ? <AnimatedNumber value={monthlyPayment} /> : "-"}
        </p>

        <p
          className={`text-xs ${
            innerPage ? "text-ivory-2" : `mb-5 ${labelClass}`
          }`}
        >
          Estimates only. Fees and rate changes may affect costs.
        </p>

        {innerPage && (
          <p className="mt-2 text-xs text-ivory-2">
            Default interest rate is illustrative only.
          </p>
        )}

        {!innerPage && (
          <Link href="/contact-us" className={`${goldButton} w-full`}>
            Talk to an Advisor
          </Link>
        )}
      </div>

      {innerPage && (
        <Link href="/contact-us" className={`${goldButton} w-full`}>
          Talk to an Advisor
        </Link>
      )}
    </div>
  );
};
