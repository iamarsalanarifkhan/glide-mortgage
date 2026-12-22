import { SectionHeader } from "../shared/SectionHeader";
import { Reveal } from "../shared/Reveal";
import { FaqAccordion } from "../shared/FaqAccordion";

export const Faqs = () => {
  return (
    <section id="faqs" className="bg-ivory-2 py-26 text-ink">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal type="blur">
          <SectionHeader
            centered
            title="Your Mortgage Questions, Answered"
            description="Get clear answers to common questions about buying and financing property in the UAE."
          />
        </Reveal>

        <FaqAccordion className="mx-auto mt-13 max-w-[860px]" />
      </div>
    </section>
  );
};
