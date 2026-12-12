import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ToolRibbon } from "@/components/ToolRibbon";
import { Journey } from "@/components/Journey";
import { Programs } from "@/components/Programs";
import { Approach } from "@/components/Approach";
import { Careers } from "@/components/Careers";
import { Film } from "@/components/Film";
import { Team } from "@/components/Team";
import { Testimonials } from "@/components/Testimonials";
import { Enquire } from "@/components/Enquire";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ToolRibbon />
        <Journey />
        <Programs />
        <Approach />
        <Careers />
        <Film />
        <Testimonials />
        <Team />
        <Enquire />
      </main>
      <Footer />
    </>
  );
}
