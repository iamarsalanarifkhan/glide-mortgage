import { Hero } from "@/components/home/Hero";
import { Products } from "@/components/home/Products";
import { Steps } from "@/components/home/Steps";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Testimonials } from "@/components/home/Testimonials";
import { Faqs } from "@/components/home/Faqs";
import { Contact } from "@/components/home/Contact";
import { Calculator } from "@/components/home/Calculator";
export default function Home() {
  return (
    <main className="overflow-x-clip">
      
      <main>
        <Hero />
        <Products />
        <Steps />
        <WhyChoose />
        <Calculator />
        <Testimonials />
        <Faqs />
        <Contact />
      </main>
   
    </main>
  );
}
