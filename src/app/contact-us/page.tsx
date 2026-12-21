import { Contact } from "@/components/home/Contact";

const ContactPage = () => {
  return (
    <main>
      <section className="bg-brand-950 px-6 pt-36 pb-12 text-center">
        <h1 className="font-heading text-4xl font-semibold text-white">
          Contact Our Mortgage Advisors
        </h1>
        <p className="mt-3 text-muted-text">
          Share your property plans with us and we&apos;ll help you understand
          your mortgage options and next steps.
        </p>
      </section>
      <Contact light />
    </main>
  );
};

export default ContactPage;
