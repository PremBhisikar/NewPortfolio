import { Metadata } from "next";
import GreetingMarquee from "@/components/pages/contact/GreetingMarquee";
import FadeInUp from "@/components/ui/FadeInUp";
import ContactInfo from "@/components/pages/contact/Info";
import ContactForm from "@/components/pages/contact/Form";

export const metadata: Metadata = {
  title: "Contact - Prem's Portfolio",
  description:
    "Get in touch with Prem for collaborations, inquiries, or project discussions. Let's create something amazing together!",
};

export default function Contact() {
  return (
    <>
      <section className="min-h-screen flex flex-col pt-[6rem] bg-white">
        <FadeInUp>
          <GreetingMarquee />
        </FadeInUp>

        <div className="relative pt-16 pb-[6rem] flex-1 flex items-center">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,_#f3f4f6_0px,_#f3f4f6_1px,_transparent_1px,_transparent_20px),repeating-linear-gradient(90deg,_#f3f4f6_0px,_#f3f4f6_1px,_transparent_1px,_transparent_20px)] opacity-50 pointer-events-none" />
          <div className="relative container max-w-7xl mx-auto w-[90%] max-md:space-y-8 grid md:grid-cols-2 md:gap-[max(2rem,5vw)]">
            <ContactInfo />
            <FadeInUp delay={0.2} amount={0.1}>
              <ContactForm />
            </FadeInUp>
          </div>
        </div>
      </section>
    </>
  );
}
